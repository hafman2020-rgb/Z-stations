-- ============================================================
-- StudyHub OS — Phase 1 Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- Supabase already gives you `auth.users` for real email/password
-- accounts. We extend it with a `profiles` table for everything
-- app-specific (XP, level, streak, role, etc).

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  role text not null default 'student' check (role in ('student', 'admin')),
  xp integer not null default 0,
  level_name text not null default 'Beginner',
  streak_count integer not null default 0,
  last_active timestamptz default now(),
  created_at timestamptz default now(),
  banned boolean not null default false,
  -- Full game-state blob (XP, missions, badges, settings, session log) —
  -- keeps the existing app.js engine working almost unchanged while still
  -- persisting to a real database instead of localStorage. The relational
  -- tables below are for admin-facing analytics/aggregates, not the live game state.
  profile_data jsonb default '{}'::jsonb
);

-- One row per completed study/pomodoro session
create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  subject text,
  duration_minutes integer not null,
  xp_earned integer default 0,
  created_at timestamptz default now()
);

-- Quiz attempts + results, feeds the "weak topics" analytics later
create table public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  subject text,
  topic text,
  score integer not null,
  total_questions integer not null,
  mistakes jsonb, -- store which questions/topics were missed
  created_at timestamptz default now()
);

-- Per-topic mastery tracking, powers the learning path
create table public.subject_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  subject text not null,
  topic text not null,
  mastery_percent integer not null default 0,
  updated_at timestamptz default now(),
  unique (user_id, subject, topic)
);

-- Audit trail of every XP change (useful for admin analytics + anti-cheat)
create table public.xp_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  amount integer not null,
  reason text,
  created_at timestamptz default now()
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz default now(),
  unique (user_id, badge_id)
);

-- Login activity, for admin "last active" / engagement analytics
create table public.login_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  logged_in_at timestamptz default now()
);

-- ============================================================
-- Row Level Security — students see only their own data,
-- admins (role = 'admin' in profiles) see everything.
-- ============================================================

alter table public.profiles enable row level security;
alter table public.study_sessions enable row level security;
alter table public.quiz_results enable row level security;
alter table public.subject_progress enable row level security;
alter table public.xp_history enable row level security;
alter table public.achievements enable row level security;
alter table public.login_activity enable row level security;

-- helper: is the current user an admin?
create or replace function public.is_admin()
returns boolean as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer;

-- profiles: users can read/update their own row, admins can read/update all
create policy "own profile read" on public.profiles
  for select using (auth.uid() = id or public.is_admin());
create policy "own profile update" on public.profiles
  for update using (auth.uid() = id or public.is_admin());
create policy "profile insert on signup" on public.profiles
  for insert with check (auth.uid() = id);

-- generic pattern for the rest: own rows + admin override
create policy "own sessions" on public.study_sessions
  for all using (auth.uid() = user_id or public.is_admin());
create policy "own quiz results" on public.quiz_results
  for all using (auth.uid() = user_id or public.is_admin());
create policy "own subject progress" on public.subject_progress
  for all using (auth.uid() = user_id or public.is_admin());
create policy "own xp history" on public.xp_history
  for all using (auth.uid() = user_id or public.is_admin());
create policy "own achievements" on public.achievements
  for all using (auth.uid() = user_id or public.is_admin());
create policy "own login activity" on public.login_activity
  for all using (auth.uid() = user_id or public.is_admin());

-- Auto-create a profile row whenever someone signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================
-- To make yourself admin after you sign up once through the app:
-- update public.profiles set role = 'admin' where username = 'YOUR_USERNAME';
-- ============================================================
