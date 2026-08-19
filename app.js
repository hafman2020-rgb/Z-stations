/* ============ STUDY OS ENGINE ============ */

const LEVELS = [
  { min: 0,    name: "Beginner" },
  { min: 100,  name: "Focused Learner" },
  { min: 250,  name: "Discipline Builder" },
  { min: 500,  name: "Study Master" },
  { min: 1000, name: "Elite Mind" }
];

const BADGES = [
  { id: "first_session", icon: "🎯", label: "First Session", desc: "Complete your very first focus session." },
  { id: "streak_3",      icon: "🔥", label: "3-Day Streak",   desc: "Show up and study 3 days in a row." },
  { id: "level_3",       icon: "🧠", label: "Discipline Builder", desc: "Reach Level 3 by earning 250 XP." },
  { id: "mission_master",icon: "🏅", label: "Mission Master", desc: "Complete every mission in a single day." },
  { id: "ai_friend",     icon: "🤖", label: "AI Regular",     desc: "Chat with the AI tutor 3 times in one day." },
  { id: "elite",         icon: "👑", label: "Elite Mind",     desc: "Reach the max level — 1000 XP." },
  { id: "deep_focus",    icon: "🌊", label: "Deep Focus",     desc: "Complete 10 focus sessions." },
  { id: "quiz_starter",  icon: "📝", label: "First Quiz",     desc: "Complete your very first practice quiz." },
  { id: "quiz_master",   icon: "🏆", label: "Quiz Master",    desc: "Complete 10 practice quizzes." },
  { id: "perfect_score", icon: "💯", label: "Perfect Score",  desc: "Score 100% on a quiz with 5+ questions." },
  { id: "subject_explorer", icon: "🧭", label: "Subject Explorer", desc: "Practice quizzes in 3 different subjects." },
  { id: "subject_master", icon: "⭐", label: "Subject Master", desc: "Reach 85%+ mastery in any subject (10+ questions)." }
];

/* ---------- Subjects & Practice Quiz Engine (fully local — no external AI calls) ---------- */
const SUBJECTS = [
  { id: "math",     name: "Mathematics",       icon: "➗" },
  { id: "science",  name: "Science",           icon: "🔬" },
  { id: "english",  name: "English",           icon: "📗" },
  { id: "bm",       name: "Bahasa Melayu",     icon: "📘" },
  { id: "sejarah",  name: "Sejarah",           icon: "🏛️" },
  { id: "geo",      name: "Geography",         icon: "🌍" }
];

// Static curated question banks (non-math subjects). Small but real —
// every question has a genuine correct answer and explanation, no placeholders.
const QUESTION_BANK = {
  science: [
    { topic:"Cells", difficulty:"easy", q:"What is the basic unit of life?", options:["Atom","Cell","Tissue","Organ"], answer:1, exp:"The cell is the smallest structural and functional unit of all living organisms." },
    { topic:"Cells", difficulty:"medium", q:"Which organelle is known as the 'powerhouse of the cell'?", options:["Nucleus","Ribosome","Mitochondria","Golgi body"], answer:2, exp:"Mitochondria generate most of the cell's ATP (energy) through respiration." },
    { topic:"Forces", difficulty:"easy", q:"What force pulls objects toward the Earth?", options:["Friction","Gravity","Magnetism","Tension"], answer:1, exp:"Gravity is the force of attraction between the Earth and objects with mass." },
    { topic:"Forces", difficulty:"medium", q:"What is the SI unit of force?", options:["Joule","Watt","Newton","Pascal"], answer:2, exp:"Force is measured in Newtons (N), named after Sir Isaac Newton." },
    { topic:"Matter", difficulty:"easy", q:"Which state of matter has a fixed volume but no fixed shape?", options:["Solid","Liquid","Gas","Plasma"], answer:1, exp:"Liquids take the shape of their container but keep a constant volume." },
    { topic:"Matter", difficulty:"hard", q:"What process is it when a gas changes directly to a solid?", options:["Condensation","Sublimation","Deposition","Evaporation"], answer:2, exp:"Deposition is the direct gas-to-solid phase change (the reverse of sublimation)." },
    { topic:"Ecosystems", difficulty:"medium", q:"In a food chain, what do we call organisms that make their own food?", options:["Consumers","Decomposers","Producers","Predators"], answer:2, exp:"Producers (like plants) make their own food via photosynthesis, starting the food chain." },
    { topic:"Ecosystems", difficulty:"hard", q:"What is the main greenhouse gas released by burning fossil fuels?", options:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], answer:1, exp:"Burning fossil fuels releases carbon dioxide (CO₂), a major greenhouse gas." }
  ],
  english: [
    { topic:"Grammar", difficulty:"easy", q:"Choose the correct sentence.", options:["She go to school.","She goes to school.","She going to school.","She gone to school."], answer:1, exp:"'Goes' is the correct third-person singular present-tense verb form." },
    { topic:"Grammar", difficulty:"medium", q:"Identify the adjective: 'The tall boy ran quickly.'", options:["boy","tall","ran","quickly"], answer:1, exp:"'Tall' describes the noun 'boy', making it an adjective." },
    { topic:"Vocabulary", difficulty:"easy", q:"What is a synonym for 'happy'?", options:["Sad","Joyful","Angry","Tired"], answer:1, exp:"'Joyful' shares a similar meaning to 'happy'." },
    { topic:"Vocabulary", difficulty:"medium", q:"What is an antonym for 'ancient'?", options:["Old","Modern","Historic","Vintage"], answer:1, exp:"'Modern' means the opposite of 'ancient' (very old)." },
    { topic:"Comprehension", difficulty:"medium", q:"'She was over the moon about her results.' This means she was:", options:["Confused","Extremely happy","Scared","Bored"], answer:1, exp:"'Over the moon' is an idiom meaning extremely happy or delighted." },
    { topic:"Grammar", difficulty:"hard", q:"Which sentence uses the passive voice correctly?", options:["The cake was eaten by the dog.","The dog eaten the cake.","The dog eating the cake.","Eat the cake dog."], answer:0, exp:"Passive voice follows the pattern: subject + be-verb + past participle + by + agent." }
  ],
  bm: [
    { topic:"Tatabahasa", difficulty:"easy", q:"Apakah kata ganti nama diri pertama?", options:["Kamu","Saya","Dia","Mereka"], answer:1, exp:"'Saya' merujuk kepada diri sendiri, iaitu kata ganti nama diri pertama." },
    { topic:"Tatabahasa", difficulty:"medium", q:"Pilih ayat yang menggunakan kata hubung dengan betul.", options:["Dia makan dan tidur.","Dia makan tidur.","Dia dan makan tidur.","Makan dia dan tidur."], answer:0, exp:"'Dan' digunakan untuk menghubungkan dua perbuatan dengan betul dalam ayat pertama." },
    { topic:"Peribahasa", difficulty:"medium", q:"Apakah maksud peribahasa 'bagai aur dengan tebing'?", options:["Bermusuhan","Saling bantu-membantu","Berjauhan","Tidak bertegur sapa"], answer:1, exp:"Peribahasa ini bermaksud hubungan yang saling bantu-membantu dan bergantungan." },
    { topic:"Kosa Kata", difficulty:"easy", q:"Apakah sinonim bagi 'gembira'?", options:["Sedih","Riang","Marah","Letih"], answer:1, exp:"'Riang' membawa maksud yang sama dengan 'gembira'." },
    { topic:"Tatabahasa", difficulty:"hard", q:"Kenal pasti kata adjektif dalam ayat: 'Baju merah itu cantik.'", options:["Baju","Merah","Itu","Cantik"], answer:3, exp:"'Cantik' menerangkan sifat baju tersebut, maka ia ialah kata adjektif." }
  ],
  sejarah: [
    { topic:"Kemerdekaan", difficulty:"easy", q:"Pada tahun berapakah Malaysia mencapai kemerdekaan?", options:["1955","1957","1963","1969"], answer:1, exp:"Persekutuan Tanah Melayu mencapai kemerdekaan pada 31 Ogos 1957." },
    { topic:"Kemerdekaan", difficulty:"medium", q:"Siapakah Perdana Menteri pertama Malaysia?", options:["Tun Abdul Razak","Tunku Abdul Rahman","Tun Hussein Onn","Tun Dr. Mahathir"], answer:1, exp:"Tunku Abdul Rahman ialah Perdana Menteri pertama Persekutuan Tanah Melayu/Malaysia." },
    { topic:"Pembentukan Malaysia", difficulty:"medium", q:"Pada tahun berapakah Malaysia dibentuk (penggabungan Sabah, Sarawak, Singapura)?", options:["1957","1961","1963","1965"], answer:2, exp:"Malaysia dibentuk pada 16 September 1963." },
    { topic:"Zaman Penjajahan", difficulty:"hard", q:"Kuasa manakah yang menjajah Tanah Melayu paling lama sebelum merdeka?", options:["Portugis","Belanda","British","Jepun"], answer:2, exp:"British menjajah Tanah Melayu paling lama, bermula dari Perjanjian Pangkor 1874." }
  ],
  geo: [
    { topic:"Peta & Arah", difficulty:"easy", q:"Which direction is directly opposite North?", options:["East","West","South","North-East"], answer:2, exp:"South is the direct opposite of North on a compass." },
    { topic:"Iklim", difficulty:"medium", q:"Malaysia has what type of climate?", options:["Desert","Equatorial (hot & humid)","Polar","Mediterranean"], answer:1, exp:"Malaysia sits near the equator, giving it a hot and humid equatorial climate year-round." },
    { topic:"Landform", difficulty:"medium", q:"What landform is formed by a river depositing sediment at its mouth?", options:["Delta","Plateau","Valley","Canyon"], answer:0, exp:"A delta forms when a river deposits sediment as it meets a larger body of water." },
    { topic:"Sumber Alam", difficulty:"hard", q:"Which of these is a non-renewable natural resource?", options:["Solar energy","Wind","Petroleum","Timber (sustainably grown)"], answer:2, exp:"Petroleum takes millions of years to form, making it a non-renewable resource." }
  ]
};

// Math questions are generated procedurally so practice never runs out.
function generateMathQuestion(difficulty){
  function randInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }
  function makeOptions(correct, spread){
    const opts = new Set([correct]);
    while(opts.size < 4){
      const delta = randInt(-spread, spread) || 1;
      const candidate = correct + delta;
      if(candidate !== correct) opts.add(candidate);
    }
    const arr = shuffleArray([...opts]);
    return { options: arr.map(String), answer: arr.indexOf(correct) };
  }

  if(difficulty === "easy"){
    const a = randInt(2,20), b = randInt(2,20);
    const op = Math.random() < 0.5 ? "+" : "-";
    const correct = op === "+" ? a+b : a-b;
    const { options, answer } = makeOptions(correct, 5);
    return { topic:"Arithmetic", q:`What is ${a} ${op} ${b}?`, options, answer, exp:`${a} ${op} ${b} = ${correct}.` };
  }
  if(difficulty === "medium"){
    const a = randInt(2,12), b = randInt(2,12);
    const correct = a*b;
    const { options, answer } = makeOptions(correct, 8);
    return { topic:"Multiplication", q:`What is ${a} × ${b}?`, options, answer, exp:`${a} × ${b} = ${correct}.` };
  }
  if(difficulty === "hard"){
    const x = randInt(2,10);
    const a = randInt(2,9), b = randInt(1,15);
    const result = a*x + b;
    const { options, answer } = makeOptions(x, 4);
    return { topic:"Algebra", q:`Solve for x: ${a}x + ${b} = ${result}`, options, answer, exp:`${a}x = ${result-b}, so x = ${x}.` };
  }
  // exam
  const a = randInt(3,15), b = randInt(3,15), c = randInt(2,10);
  const correct = a*b - c;
  const { options, answer } = makeOptions(correct, 10);
  return { topic:"Mixed Operations", q:`What is (${a} × ${b}) − ${c}?`, options, answer, exp:`(${a} × ${b}) − ${c} = ${a*b} − ${c} = ${correct}.` };
}

function getQuizPool(subjectId, topic, difficulty, count){
  const questions = [];
  if(subjectId === "math"){
    for(let i=0;i<count;i++) questions.push(generateMathQuestion(difficulty));
    return questions;
  }
  const bank = QUESTION_BANK[subjectId] || [];
  let pool = bank.filter(q => difficulty === "exam" ? true : q.difficulty === difficulty);
  if(topic && topic !== "all") pool = pool.filter(q => q.topic === topic);
  if(pool.length === 0) pool = bank.filter(q => !topic || topic==="all" || q.topic === topic); // fall back across difficulties
  const shuffled = shuffleArray(pool);
  // Repeat the bank if the user asked for more questions than exist (small curated banks)
  while(shuffled.length < count && pool.length){
    shuffled.push(...shuffleArray(pool));
  }
  return shuffled.slice(0, count).map(q=>({ ...q }));
}

function subjectTopics(subjectId){
  if(subjectId === "math") return ["Arithmetic","Multiplication","Algebra","Mixed Operations"];
  return [...new Set((QUESTION_BANK[subjectId]||[]).map(q=>q.topic))];
}

const MISSION_POOL = [
  // Easy — quick wins, 10-15 XP
  { text: "Study for 10 minutes",                    reward: 10, difficulty: "easy" },
  { text: "Review one page of notes",                reward: 10, difficulty: "easy" },
  { text: "Write down 3 things you learned today",   reward: 15, difficulty: "easy" },
  { text: "Organize your study desk or files",       reward: 10, difficulty: "easy" },
  { text: "Read one article related to your subject",reward: 15, difficulty: "easy" },

  // Medium — real effort, 20-30 XP
  { text: "Study for 25 minutes",                    reward: 25, difficulty: "medium" },
  { text: "Review yesterday's notes",                reward: 25, difficulty: "medium" },
  { text: "Summarize a chapter in your own words",   reward: 30, difficulty: "medium" },
  { text: "Create 10 flashcards on a topic",          reward: 30, difficulty: "medium" },
  { text: "Explain a concept out loud from memory",  reward: 25, difficulty: "medium" },

  // Hard — big push, 40-60 XP
  { text: "Complete a full practice quiz or past paper", reward: 50, difficulty: "hard" },
  { text: "Do a full 60-minute deep focus block",        reward: 60, difficulty: "hard" },
  { text: "Finish an entire chapter or unit",            reward: 55, difficulty: "hard" },
  { text: "Teach a full topic from scratch, no notes",   reward: 60, difficulty: "hard" },
  { text: "Complete 3 focus sessions in one day",        reward: 50, difficulty: "hard" }
];

function shuffleArray(arr){
  const a = [...arr];
  for(let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const AI_RESPONSES = {
  tired: [
    "Rest improves memory retention. Try a 10–15 min break, then come back sharper.",
    "Fatigue is data, not failure. A short walk resets focus better than pushing through.",
    "Your brain consolidates memory during rest — a nap isn't wasted time, it's part of studying.",
    "Try the 2-minute rule: commit to just 2 minutes. Often that's enough to get moving again.",
    "Hydrate and stand up for 60 seconds. Dehydration mimics fatigue more often than people realize.",
    "If this is a pattern most days, it might be worth checking your sleep schedule, not just today's session.",
    "A 10-minute walk outside resets attention better than scrolling on a break.",
    "Low-energy sessions still count — don't let 'not 100%' become 'not at all.'"
  ],
  motivation: [
    "Discipline is just remembering what you want. One more session, that's all.",
    "You don't need motivation, you need momentum. Start a 5-minute timer — that's it.",
    "Motivation follows action more often than it precedes it. Start messy, momentum builds after.",
    "Lower the bar: commit to opening the book, not finishing the chapter.",
    "Future-you will thank present-you for the next 25 minutes, not for the next scroll.",
    "Procrastination is usually about the task feeling too big. Shrink it to one page, one problem.",
    "Put your phone in another room for one session. Environment beats willpower most days.",
    "You've already come this far — don't let one slow day undo your streak."
  ],
  focus: [
    "Try single-tasking: one subject, one timer, phone in another room.",
    "The Pomodoro method works because it borrows urgency. Start the timer now.",
    "Close every tab except the one you need — tab-switching is where focus quietly dies.",
    "Notifications off, do-not-disturb on. Treat focus time like a meeting you can't be late for.",
    "If your mind wanders, don't fight it — just gently note it and return, no self-criticism.",
    "Instrumental music with no lyrics can mask distracting noise without stealing attention.",
    "Try body doubling: studying 'with' someone, even silently on a call, boosts focus for a lot of people.",
    "Write down whatever's distracting you, then get back to the task — it'll still be there later."
  ],
  exam: [
    "Active recall beats re-reading. Close the notes and try to explain the topic out loud.",
    "Space it out: short review sessions across days beat one long cram.",
    "Practice under real exam conditions — timed, no notes — a few days before the real thing.",
    "Teach the topic to an imaginary student. If you can't explain it simply, you don't know it yet.",
    "Past papers are the highest-value practice you can do. Prioritize them over rereading notes.",
    "Interleave subjects rather than blocking one at a time — it feels harder but retention is better.",
    "The night before, review a summary sheet, not new material. Sleep matters more than one more topic.",
    "Write down what you don't know, then spend your remaining time only on that list."
  ],
  stressed: [
    "A few slow breaths before starting can lower the pressure enough to actually begin.",
    "Overwhelm usually means the task isn't broken down small enough yet. What's the very next step?",
    "It's normal to feel this way before something that matters. The feeling often passes once you start.",
    "Try writing down everything on your mind for 2 minutes, then pick just one thing to act on.",
    "You don't have to solve everything today — just the next 25 minutes.",
    "Stress narrows focus onto worst-case scenarios. Ask: what's actually true right now?",
    "A short walk or stretch can lower stress faster than sitting and worrying about it.",
    "If this feeling sticks around a lot, it's worth talking to someone you trust, not just pushing through alone."
  ],
  planning: [
    "Start by listing every task, then pick the one with the nearest deadline first.",
    "Block your calendar like appointments — study time you'd 'show up' for, not just hope for.",
    "Break big goals into weekly targets, then daily ones. Vague goals rarely get done.",
    "Prioritize by urgency and difficulty — do the hard, urgent thing first while your energy is highest.",
    "A messy plan you follow beats a perfect plan you don't.",
    "Review your plan each evening for 2 minutes — adjust tomorrow based on what actually happened today.",
    "If you don't know where to start, start with whatever's due soonest.",
    "Batch similar tasks together — switching between very different subjects wastes mental energy."
  ],
  greeting: [
    "Hey! What are you working on today?",
    "Hi there — ready to lock in a session, or need a study strategy first?",
    "Hello! Tell me what's on your plate and I'll help you think it through.",
    "Hey — what subject are we tackling today?"
  ],
  gratitude: [
    "Anytime. Go make that XP count.",
    "You've got this — go put it to use.",
    "Happy to help. Now go start that timer.",
    "Of course. Consistency is what actually pays off from here."
  ],
  default: [
    "Keep going — consistency compounds faster than intensity.",
    "Good question. Break it into the smallest next action and just do that part.",
    "Progress over perfection. What's the next 25-minute block look like?",
    "Tell me more specifically what you're stuck on and I can give more targeted advice.",
    "Small, consistent sessions beat rare, long ones almost every time.",
    "What does 'done' look like for today? Start there and work backward.",
    "If you're not sure what to study, review your weakest topic first — that's where progress is highest.",
    "Whatever it is, the next 10 minutes matter more than the last 10."
  ]
};

// Keyword patterns per topic — used for weighted, multi-topic detection instead of first-match-wins.
const CATEGORY_PATTERNS = {
  tired:      [/\btired\b/, /\bexhaust/, /\bsleepy\b/, /\bno energy\b/, /\bdrained\b/, /\bburn(t| ?)out\b/, /\bfatigue/],
  motivation: [/\bmotivat/, /\blazy\b/, /\bprocrastinat/, /\bgive up\b/, /\bgiving up\b/, /can'?t focus/, /don'?t want to/, /\bunmotivated\b/],
  focus:      [/\bfocus/, /\bdistract/, /\bconcentrat/, /\bphone\b/, /\bsocial media\b/, /\bnotification/],
  exam:       [/\bexam/, /\btest\b/, /\bquiz/, /\bmemoriz/, /\bfinals?\b/, /\bmidterm/],
  stressed:   [/\bstress/, /\banxious\b/, /\banxiety\b/, /\boverwhelm/, /\bpanic\b/, /\bworried\b/, /\bnervous\b/],
  planning:   [/\bplan\b/, /\bschedule\b/, /\borgani[sz]e/, /\bpriorit/, /where do i start/, /what should i study/, /how do i start/],
  greeting:   [/^\s*(hi|hey|hello|yo)\b/, /good (morning|evening|afternoon)/],
  gratitude:  [/\bthank(s| you)?\b/, /\bthx\b/, /\bappreciate\b/]
};

// Session-only memory (not persisted) — lets the tutor notice repeated themes and avoid repeating itself.
const chatMemory = { lastCategory: null, recentReplyIndex: {} };

function classify(text){
  const t = text.toLowerCase();
  const scores = Object.entries(CATEGORY_PATTERNS).map(([cat, patterns])=>{
    const score = patterns.reduce((acc, re)=> acc + (re.test(t) ? 1 : 0), 0);
    return { cat, score };
  }).filter(s => s.score > 0).sort((a,b)=> b.score - a.score);

  if(scores.length === 0) return { primary: "default", secondary: null };
  return { primary: scores[0].cat, secondary: scores[1] ? scores[1].cat : null };
}

function pickReply(category){
  const pool = AI_RESPONSES[category] || AI_RESPONSES.default;
  if(pool.length === 1) return pool[0];
  let idx = Math.floor(Math.random() * pool.length);
  // avoid repeating the exact same line back-to-back for this category
  const lastIdx = chatMemory.recentReplyIndex[category];
  if(lastIdx !== undefined && pool.length > 1){
    while(idx === lastIdx) idx = Math.floor(Math.random() * pool.length);
  }
  chatMemory.recentReplyIndex[category] = idx;
  return pool[idx];
}

function computeBestBucket(){
  if(state.sessionLog.length === 0) return null;
  const hours = state.sessionLog.map(ts => new Date(ts).getHours());
  const buckets = { "morning": 0, "afternoon": 0, "evening": 0, "night": 0 };
  hours.forEach(h=>{
    if(h >= 5 && h < 12) buckets.morning++;
    else if(h >= 12 && h < 17) buckets.afternoon++;
    else if(h >= 17 && h < 22) buckets.evening++;
    else buckets.night++;
  });
  return Object.entries(buckets).sort((a,b)=>b[1]-a[1])[0][0];
}

function personalizedNote(category){
  // Adds a short, real-data-driven line so the tutor feels aware of the user's actual progress,
  // rather than only returning generic canned text. Not every message, so it doesn't feel repetitive.
  if(Math.random() > 0.55) return "";

  if(category === "motivation" && state.streak >= 2){
    return ` You're already on a ${state.streak}-day streak — that's real proof you can keep going.`;
  }
  if(category === "tired" && state.totalSessions >= 3){
    return ` You've already completed ${state.totalSessions} sessions — a short break won't undo that progress.`;
  }
  if(category === "exam"){
    const bucket = computeBestBucket();
    if(bucket) return ` You tend to focus best in the ${bucket} — plan your heaviest review for then if you can.`;
  }
  if(category === "planning"){
    const total = state.missions.list.length;
    const done = state.missions.list.filter(m=>m.done).length;
    if(total) return ` You've completed ${done}/${total} of today's missions — maybe start with what's left there.`;
  }
  if(state.xp > 0){
    return ` At ${state.xp} XP, you're closer to your next level than you think.`;
  }
  return "";
}

/* ---------- State (local device storage — no account/login required) ---------- */

const LOCAL_STATE_KEY = "zstation_profile_v1";

function todayStr(){ return new Date().toISOString().slice(0,10); }

function defaultState(username){
  return {
    username: username || "",
    userId: null,
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    missions: { date: null, list: [] },
    badges: [],
    aiUsage: { date: null, count: 0 },
    totalSessions: 0,
    settings: { timerMinutes: 25, accent: "cyan" },
    sessionLog: [],
    subjects: {},   // { [subjectId]: { correct, total, topics: { [topic]: {correct,total} } } }
    quizLog: []      // [{ date, subject, topic, difficulty, score, total, xp }] — capped at 50
  };
}

// Loads saved progress straight from this device's localStorage.
// Returns defaultState("") if this is a first-time visitor.
async function loadState(){
  try{
    const raw = localStorage.getItem(LOCAL_STATE_KEY);
    if(!raw) return defaultState("");
    const saved = JSON.parse(raw);
    return Object.assign(defaultState(saved.username), saved);
  }catch(e){
    console.error("loadState failed:", e);
    return defaultState("");
  }
}

// Saves progress straight to this device's localStorage. Synchronous,
// so every existing call site (fire-and-forget) keeps working unchanged.
function saveState(){
  try{
    localStorage.setItem(LOCAL_STATE_KEY, JSON.stringify(state));
  }catch(e){
    console.error("saveState failed:", e);
  }
}

// Placeholder until loadState() resolves inside initDashboard()
let state = defaultState("");

/* ---------- Level math ---------- */
function levelForXP(xp){
  let lvl = 1;
  for(let i=0;i<LEVELS.length;i++){ if(xp >= LEVELS[i].min) lvl = i+1; }
  return lvl;
}
function levelInfo(lvl){ return LEVELS[lvl-1]; }
function xpRangeForLevel(lvl){
  const min = LEVELS[lvl-1].min;
  const max = lvl < LEVELS.length ? LEVELS[lvl].min : min + 500;
  return { min, max };
}

/* ---------- Theming ---------- */
const THEMES = {
  cyan:   { accent: "#00e5ff", accent2: "#8b6bff" },
  violet: { accent: "#8b6bff", accent2: "#ff6bcb" },
  gold:   { accent: "#ffc857", accent2: "#ff6b6b" },
  green:  { accent: "#4ade80", accent2: "#00e5ff" }
};

function applyTheme(key){
  const theme = THEMES[key] || THEMES.cyan;
  document.documentElement.style.setProperty("--accent", theme.accent);
  document.documentElement.style.setProperty("--accent-2", theme.accent2);
  const s1 = document.getElementById("coreGradientStop1");
  const s2 = document.getElementById("coreGradientStop2");
  if(s1) s1.setAttribute("stop-color", theme.accent);
  if(s2) s2.setAttribute("stop-color", theme.accent2);
}

/* ---------- Sound ---------- */
let audioCtx;
function playSound(type){
  // Real click/reward sound for xp, mission, tick
  if(type === "xp" || type === "mission" || type === "tick"){
    const sfx = document.getElementById("sfx-xp");
    if(sfx){
      const clone = sfx.cloneNode(true); // allows overlapping rapid plays
      clone.volume = 0.55;
      clone.play().catch(()=>{});
      return;
    }
  }
  // Level up gets a bigger synth fanfare + the reward sound layered in
  if(type === "levelup"){
    const sfx = document.getElementById("sfx-xp");
    if(sfx){
      const clone = sfx.cloneNode(true);
      clone.volume = 0.6;
      clone.play().catch(()=>{});
    }
    try{
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      o.frequency.value = 1200;
      o.type = "triangle";
      g.gain.setValueAtTime(0.001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      o.start();
      o.stop(audioCtx.currentTime + 0.5);
    }catch(e){ /* ignore */ }
  }
}

/* ---------- Background music ---------- */
const ICON_MUSIC_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a9 9 0 0 1 0 12"/></svg>';
const ICON_MUSIC_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';

function initMusicControl(){
  const btn = document.getElementById("btn-music");
  const icon = document.getElementById("music-icon");
  const music = document.getElementById("bg-music");
  if(!btn || !music) return;

  music.volume = 0.35;

  // restore preference from previous visit
  const wasOn = localStorage.getItem("studyOS_musicOn") === "true";
  if(wasOn){
    music.play().then(()=>{
      btn.dataset.playing = "true";
      icon.innerHTML = ICON_MUSIC_ON;
    }).catch(()=>{
      // autoplay blocked until the user interacts — stays off until they tap
      btn.dataset.playing = "false";
      icon.innerHTML = ICON_MUSIC_OFF;
    });
  }

  btn.addEventListener("click", ()=>{
    const playing = btn.dataset.playing === "true";
    if(playing){
      music.pause();
      btn.dataset.playing = "false";
      icon.innerHTML = ICON_MUSIC_OFF;
      localStorage.setItem("studyOS_musicOn", "false");
    }else{
      music.play().catch(()=>{});
      btn.dataset.playing = "true";
      icon.innerHTML = ICON_MUSIC_ON;
      localStorage.setItem("studyOS_musicOn", "true");
    }
  });
}

/* ---------- Toasts ---------- */
function showToast(text, icon="⚡"){
  const stack = document.getElementById("toast-stack");
  if(!stack) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<span>${icon}</span><span>${text}</span>`;
  stack.appendChild(el);
  setTimeout(()=> el.remove(), 3000);
}

/* ---------- Confetti (lightweight canvas) ---------- */
function fireConfetti(){
  const canvas = document.getElementById("confetti-canvas");
  if(!canvas) return;
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const ctx = canvas.getContext("2d");
  const colors = ["#00e5ff","#8b6bff","#ffc857","#4ade80"];
  const pieces = Array.from({length: 120}, () => ({
    x: Math.random()*canvas.width,
    y: -20 - Math.random()*canvas.height*0.3,
    w: 6+Math.random()*6, h: 8+Math.random()*8,
    vy: 2+Math.random()*3, vx: -1.5+Math.random()*3,
    rot: Math.random()*360, vr: -6+Math.random()*12,
    color: colors[Math.floor(Math.random()*colors.length)]
  }));
  let frame = 0;
  function draw(){
    frame++;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p=>{
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
    });
    if(frame < 140) requestAnimationFrame(draw);
    else ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  draw();
}

/* ---------- Core XP / Level actions ---------- */
function addXP(amount, reason){
  const prevLevel = state.level;
  state.xp += amount;
  state.level = levelForXP(state.xp);
  saveState();
  showToast(`+${amount} XP · ${reason}`, "✨");
  playSound("xp");
  renderCore();
  renderStats();
  if(state.level > prevLevel){
    onLevelUp(state.level);
  }
}

function onLevelUp(newLevel){
  saveState();
  playSound("levelup");
  fireConfetti();
  document.body.classList.add("shake");
  setTimeout(()=> document.body.classList.remove("shake"), 500);
  const info = levelInfo(newLevel);
  const overlay = document.getElementById("levelup-overlay");
  if(overlay){
    document.getElementById("levelup-name").textContent = info.name;
    document.getElementById("levelup-num").textContent = "LEVEL " + newLevel;
    overlay.classList.add("active");
    setTimeout(()=> overlay.classList.remove("active"), 2600);
  }
  if(newLevel >= 3) unlockBadge("level_3");
  if(newLevel >= 5) unlockBadge("elite");
  renderCoreParticles();
}

function unlockBadge(id){
  if(!state.badges.includes(id)){
    state.badges.push(id);
    saveState();
    const b = BADGES.find(b=>b.id===id);
    if(b) showToast(`Badge unlocked: ${b.label}`, b.icon);
    renderBadges();
    // pop-in animation for the newly unlocked badge
    const idx = BADGES.findIndex(b=>b.id===id);
    const grid = document.getElementById("badges-grid");
    if(grid && grid.children[idx]){
      const el = grid.children[idx];
      el.classList.add("badge-pop-in");
      setTimeout(()=> el.classList.remove("badge-pop-in"), 650);
    }
  }
}

/* ---------- Streak & daily login ---------- */
function checkDailyLogin(){
  const today = todayStr();
  if(state.lastActiveDate === today) return;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
  if(state.lastActiveDate === yesterday){
    state.streak += 1;
  } else if(state.lastActiveDate !== today){
    state.streak = 1;
  }
  state.lastActiveDate = today;
  saveState();
  if(state.streak >= 3) unlockBadge("streak_3");
  addXP(20, "Daily login");
  generateDailyMissions();
}

function generateDailyMissions(){
  const today = todayStr();
  if(state.missions.date === today && state.missions.list.length) return;

  const easy = shuffleArray(MISSION_POOL.filter(m => m.difficulty === "easy")).slice(0, 2);
  const medium = shuffleArray(MISSION_POOL.filter(m => m.difficulty === "medium")).slice(0, 2);
  const hard = shuffleArray(MISSION_POOL.filter(m => m.difficulty === "hard")).slice(0, 1);
  const todaysMix = [...easy, ...medium, ...hard];

  state.missions = {
    date: today,
    list: todaysMix.map((m, i)=>({ id: "m"+i, text: m.text, reward: m.reward, difficulty: m.difficulty, done: false }))
  };
  saveState();
}

function completeMission(id){
  const m = state.missions.list.find(m=>m.id===id);
  if(!m || m.done) return;
  m.done = true;
  saveState();
  if(state.missions.list.every(m=>m.done)) unlockBadge("mission_master");
  addXP(m.reward, "Mission complete");
  renderMissions();
}

/* ---------- AI Tutor usage ---------- */
function registerAIUse(){
  const today = todayStr();
  if(state.aiUsage.date !== today){ state.aiUsage = { date: today, count: 0 }; }
  if(state.aiUsage.count < 5){
    state.aiUsage.count += 1;
    saveState();
    // Check the AI badge BEFORE granting XP, so its toast always shows cleanly —
    // otherwise, if this XP happens to also trigger a level-up, the big level-up
    // overlay fires first and buries the "AI Regular" toast underneath it.
    if(state.aiUsage.count >= 3) unlockBadge("ai_friend");
    addXP(10, "AI tutor session");
  }
}

/* ---------- Timer ---------- */
let timerInterval = null;
let timerSeconds = 25*60;
let timerTotal = 25*60;
let timerRunning = false;

function formatTime(s){
  const m = Math.floor(s/60).toString().padStart(2,"0");
  const sec = (s%60).toString().padStart(2,"0");
  return `${m}:${sec}`;
}

function updateTimerDisplay(){
  const timeEl = document.getElementById("timer-time");
  const ring = document.getElementById("timer-progress-ring");
  if(timeEl) timeEl.textContent = formatTime(timerSeconds);
  if(ring){
    const circumference = 2*Math.PI*115;
    const fraction = timerSeconds/timerTotal;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference*(1-fraction);
  }
}

function startTimer(){
  if(timerRunning) return;
  timerRunning = true;
  if(timerSeconds === timerTotal){
    state.totalSessions += 1;
    saveState();
    if(state.totalSessions === 1) unlockBadge("first_session");
    if(state.totalSessions >= 10) unlockBadge("deep_focus");
    addXP(5, "Session started");
  }
  document.getElementById("focus-overlay").classList.add("active");
  document.getElementById("focus-time").textContent = formatTime(timerSeconds);
  timerInterval = setInterval(()=>{
    timerSeconds--;
    updateTimerDisplay();
    const fo = document.getElementById("focus-time");
    if(fo) fo.textContent = formatTime(timerSeconds);
    if(timerSeconds <= 0){
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById("focus-overlay").classList.remove("active");
      addXP(25, "Session complete");
      checkDailyLogin();
      state.sessionLog.push(new Date().toISOString());
      if(state.sessionLog.length > 100) state.sessionLog = state.sessionLog.slice(-100);
      saveState();
      renderInsight();
      timerSeconds = timerTotal;
      updateTimerDisplay();
    }
  },1000);
}

function pauseTimer(){
  timerRunning = false;
  clearInterval(timerInterval);
  document.getElementById("focus-overlay").classList.remove("active");
}

function resetTimer(){
  pauseTimer();
  timerSeconds = timerTotal;
  updateTimerDisplay();
}

/* ---------- AI Chat ---------- */
function sendAIMessage(){
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if(!text) return;
  const messages = document.getElementById("chat-messages");

  const userMsg = document.createElement("div");
  userMsg.className = "msg user";
  userMsg.textContent = text;
  messages.appendChild(userMsg);
  input.value = "";
  messages.scrollTop = messages.scrollHeight;

  const thinking = document.createElement("div");
  thinking.className = "msg bot thinking";
  thinking.textContent = "thinking…";
  messages.appendChild(thinking);
  messages.scrollTop = messages.scrollHeight;

  const { primary, secondary } = classify(text);
  let reply = pickReply(primary);

  // Recurring theme: if the same topic comes up two messages in a row, acknowledge it explicitly
  // instead of just repeating advice — this is what makes it feel like an actual conversation.
  if(chatMemory.lastCategory === primary && primary !== "default" && primary !== "greeting" && primary !== "gratitude"){
    reply = `Since this keeps coming up — ${reply.charAt(0).toLowerCase() + reply.slice(1)}`;
  }
  // Occasionally blend in a second detected topic if the message touched on two things at once
  else if(secondary && Math.random() > 0.5){
    reply += ` Also, on the ${secondary} side: ${pickReply(secondary).charAt(0).toLowerCase() + pickReply(secondary).slice(1)}`;
  }

  reply += personalizedNote(primary);
  chatMemory.lastCategory = primary;
  const category = primary;

  setTimeout(()=>{
    thinking.remove();
    const botMsg = document.createElement("div");
    botMsg.className = "msg bot";
    botMsg.innerHTML = `<span class="chat-tag">${category}</span><br>`;
    messages.appendChild(botMsg);
    typeText(botMsg, reply);
    registerAIUse();
  }, 900);
}

function typeText(el, text){
  let i = 0;
  const speed = 16;
  function step(){
    if(i <= text.length){
      el.innerHTML = el.innerHTML.split("<br>")[0] + "<br>" + text.slice(0,i);
      i++;
      document.getElementById("chat-messages").scrollTop = 999999;
      setTimeout(step, speed);
    }
  }
  step();
}

/* ---------- Renderers ---------- */
function renderCore(){
  const numEl = document.getElementById("core-level-num");
  const labelEl = document.getElementById("core-level-label");
  const ring = document.getElementById("core-progress-ring");
  const barFill = document.getElementById("xp-bar-fill");
  const barText = document.getElementById("xp-bar-text");
  if(!numEl) return;

  const { min, max } = xpRangeForLevel(state.level);
  const fraction = Math.min(1, (state.xp - min) / (max - min));

  numEl.textContent = state.level;
  labelEl.textContent = levelInfo(state.level).name;

  const circumference = 2*Math.PI*88;
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference * (1 - fraction);

  if(barFill) barFill.style.width = (fraction*100) + "%";
  if(barText) barText.textContent = `${state.xp} XP · ${max - state.xp > 0 ? (max-state.xp) : 0} to next level`;
}

function renderCoreParticles(){
  const wrap = document.getElementById("core-particles");
  if(!wrap) return;
  wrap.innerHTML = "";
  const count = Math.min(2 + state.level * 2, 12); // more particles as you level up
  for(let i=0; i<count; i++){
    const p = document.createElement("div");
    p.className = "core-particle";
    const radius = 82 + (i % 3) * 10;
    const duration = 5 + (i % 4) * 1.5;
    const delay = -(Math.random() * duration);
    p.style.setProperty("--orbit-r", radius + "px");
    p.style.animationDuration = duration + "s";
    p.style.animationDelay = delay + "s";
    wrap.appendChild(p);
  }
}

/* ---------- Adaptive Insight Engine (real local-data personalization) ---------- */
function renderInsight(){
  const el = document.getElementById("insight-text");
  if(!el) return;

  if(state.sessionLog.length === 0){
    el.textContent = "Complete your first session to unlock a personalized insight.";
    return;
  }

  const bestBucket = computeBestBucket();

  const allMissionsToday = state.missions.list.length;
  const completedToday = state.missions.list.filter(m=>m.done).length;
  const completionRate = allMissionsToday ? Math.round((completedToday/allMissionsToday)*100) : 0;

  const parts = [];
  parts.push(`You've logged <strong>${state.sessionLog.length}</strong> focus session${state.sessionLog.length===1?"":"s"} so far, most often in the <strong>${bestBucket}</strong>.`);
  if(state.streak >= 2) parts.push(`Your current streak is <strong>${state.streak} days</strong> — consistency is compounding.`);
  if(completionRate >= 66) parts.push(`You're completing <strong>${completionRate}%</strong> of today's missions — strong follow-through.`);
  else if(completionRate > 0) parts.push(`You've completed <strong>${completionRate}%</strong> of today's missions so far.`);

  el.innerHTML = parts.join(" ");
}

function renderStats(){
  const xpEl = document.getElementById("stat-xp");
  const streakEl = document.getElementById("stat-streak");
  const sessionsEl = document.getElementById("stat-sessions");
  if(xpEl) xpEl.textContent = state.xp;
  if(streakEl) streakEl.textContent = state.streak + "🔥";
  if(sessionsEl) sessionsEl.textContent = state.totalSessions;
  renderAchievements();
  renderStatsPanel();
}

function renderBadges(){
  const grid = document.getElementById("badges-grid");
  if(!grid) return;
  grid.innerHTML = "";
  BADGES.forEach(b=>{
    const unlocked = state.badges.includes(b.id);
    const el = document.createElement("div");
    el.className = "badge" + (unlocked ? " unlocked" : "");
    el.title = b.label;
    el.textContent = b.icon;
    grid.appendChild(el);
  });
}

/* ---------- Achievement System panel ---------- */
function renderAchievements(){
  const list = document.getElementById("achievements-list");
  if(!list) return;
  list.innerHTML = "";
  BADGES.forEach(b=>{
    const unlocked = state.badges.includes(b.id);
    const row = document.createElement("div");
    row.className = "achievement-row" + (unlocked ? "" : " locked");
    row.innerHTML = `
      <div class="achievement-icon${unlocked ? " unlocked" : ""}">${b.icon}</div>
      <div class="achievement-text">
        <div class="achievement-title">${b.label}</div>
        <div class="achievement-desc">${b.desc}</div>
      </div>
      <div class="achievement-status${unlocked ? "" : " locked"}">${unlocked ? "Unlocked" : "Locked"}</div>
    `;
    list.appendChild(row);
  });
}

/* ---------- Statistics Dashboard panel ---------- */
function renderStatsPanel(){
  const summaryGrid = document.getElementById("stats-summary-grid");
  if(!summaryGrid) return; // not on this page load

  const badgeCount = state.badges.length;
  summaryGrid.innerHTML = `
    <div class="stats-summary-card"><div class="val">${state.xp}</div><div class="lbl">Total XP</div></div>
    <div class="stats-summary-card"><div class="val">${state.level}</div><div class="lbl">Level</div></div>
    <div class="stats-summary-card"><div class="val">${state.streak}🔥</div><div class="lbl">Streak</div></div>
    <div class="stats-summary-card"><div class="val">${badgeCount}/${BADGES.length}</div><div class="lbl">Badges</div></div>
  `;

  const chartEl = document.getElementById("chart-bars");
  if(chartEl){
    const days = [];
    for(let i=6; i>=0; i--){
      const d = new Date(Date.now() - i*86400000);
      days.push(d.toISOString().slice(0,10));
    }
    const counts = days.map(day => state.sessionLog.filter(ts => ts.slice(0,10) === day).length);
    const max = Math.max(1, ...counts);
    chartEl.innerHTML = days.map((day, i)=>{
      const label = new Date(day + "T00:00:00").toLocaleDateString(undefined, { weekday: "narrow" });
      const heightPct = Math.round((counts[i]/max) * 100);
      return `
        <div class="chart-bar-col">
          <div class="chart-bar-count">${counts[i]}</div>
          <div class="chart-bar" style="height:${Math.max(heightPct,4)}%;"></div>
          <div class="chart-bar-label">${label}</div>
        </div>
      `;
    }).join("");
  }

  const missionFill = document.getElementById("mission-progress-fill");
  const missionText = document.getElementById("mission-progress-text");
  if(missionFill && missionText){
    const total = state.missions.list.length;
    const done = state.missions.list.filter(m=>m.done).length;
    const pct = total ? Math.round((done/total)*100) : 0;
    missionFill.style.width = pct + "%";
    missionText.textContent = `${done} / ${total} missions complete`;
  }

  const bestTimeEl = document.getElementById("best-time-text");
  if(bestTimeEl){
    const bucket = computeBestBucket();
    bestTimeEl.textContent = bucket
      ? `Based on ${state.sessionLog.length} logged session${state.sessionLog.length===1?"":"s"}, you tend to focus best in the ${bucket}.`
      : "Complete a session to see your pattern.";
  }

  renderAccuracyTrend();
  renderSubjectMastery();
  renderWeaknessDetection();
}

/* ---------- Accuracy over time (last 10 quiz attempts) ---------- */
function renderAccuracyTrend(){
  const el = document.getElementById("accuracy-trend");
  if(!el) return;
  if(!state.quizLog.length){
    el.innerHTML = `<div class="subject-meta-sub">Complete a quiz to start tracking accuracy over time.</div>`;
    return;
  }
  const recent = state.quizLog.slice(-10);
  el.innerHTML = `<div class="chart-bars">` + recent.map(entry=>{
    const pct = Math.round((entry.score/entry.total)*100);
    return `
      <div class="chart-bar-col">
        <div class="chart-bar-count">${pct}%</div>
        <div class="chart-bar" style="height:${Math.max(pct,4)}%;"></div>
        <div class="chart-bar-label">${entry.subject.slice(0,3).toUpperCase()}</div>
      </div>`;
  }).join("") + `</div>`;
}

/* ---------- Subject mastery comparison ---------- */
function renderSubjectMastery(){
  const el = document.getElementById("subject-mastery-list");
  if(!el) return;
  const attempted = SUBJECTS.map(s=>({ subj:s, stat: subjectStat(s.id) })).filter(x=>x.stat.attempted);
  if(!attempted.length){
    el.innerHTML = `<div class="subject-meta-sub">No subject data yet — practice a quiz to populate this.</div>`;
    return;
  }
  attempted.sort((a,b)=> b.stat.accuracy - a.stat.accuracy);
  el.innerHTML = attempted.map(({subj,stat})=>`
    <div class="mastery-row-full">
      <div class="mastery-row-label">${subj.icon} ${subj.name}</div>
      <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${stat.accuracy}%;"></div></div>
      <div class="mastery-pct">${stat.accuracy}%</div>
    </div>
  `).join("");
}

/* ---------- Weakness detection ---------- */
function renderWeaknessDetection(){
  const el = document.getElementById("weakness-detection");
  if(!el) return;
  let weakest = null;
  SUBJECTS.forEach(s=>{
    const stat = subjectStat(s.id);
    if(stat.attempted && stat.weakest && stat.weakest.total >= 2){
      if(!weakest || stat.weakest.accuracy < weakest.accuracy){
        weakest = { subject: s, topic: stat.weakest.topic, accuracy: stat.weakest.accuracy };
      }
    }
  });
  if(!weakest){
    el.innerHTML = `<div class="subject-meta-sub">Attempt a few more quiz questions per topic to unlock weakness detection.</div>`;
    return;
  }
  el.innerHTML = `
    <div class="weakness-callout">
      ⚠️ NEEDS ATTENTION<br>
      <strong>${weakest.subject.name} — ${weakest.topic}</strong><br>
      Accuracy: ${weakest.accuracy}%
      <button class="btn-secondary" id="analytics-practice-weak-btn" data-subject="${weakest.subject.id}" data-topic="${weakest.topic}" style="margin-top:10px;">Practice this topic</button>
    </div>
  `;
  document.getElementById("analytics-practice-weak-btn")?.addEventListener("click", (e)=>{
    switchPanel("quiz");
    quizState.subject = e.currentTarget.dataset.subject;
    quizState.topic = e.currentTarget.dataset.topic;
    renderQuizSetup();
  });
}

function renderMissions(){
  const list = document.getElementById("mission-list");
  if(!list) return;
  list.innerHTML = "";
  const diffLabel = { easy: "Easy", medium: "Medium", hard: "Hard" };
  state.missions.list.forEach(m=>{
    const el = document.createElement("div");
    el.className = "mission-item" + (m.done ? " done" : "");
    const diff = m.difficulty || "medium";
    el.innerHTML = `
      <div class="mission-check">${m.done ? "✓" : ""}</div>
      <div class="mission-text">
        <div class="mission-title">${m.text} <span class="mission-diff diff-${diff}">${diffLabel[diff]}</span></div>
        <div class="mission-reward">+${m.reward} XP</div>
      </div>
      ${m.done ? "" : `<button class="mission-btn" data-id="${m.id}">Complete</button>`}
    `;
    list.appendChild(el);
  });
  list.querySelectorAll(".mission-btn").forEach(btn=>{
    btn.addEventListener("click", ()=> completeMission(btn.dataset.id));
  });
}

/* =========================================================
   SUBJECTS PANEL
   ========================================================= */
function subjectStat(subjectId){
  const s = state.subjects[subjectId];
  if(!s || !s.total) return { attempted:false, accuracy:0, total:0, strongest:null, weakest:null };
  const accuracy = Math.round((s.correct/s.total)*100);
  const topicEntries = Object.entries(s.topics || {}).map(([topic, t])=>({
    topic, accuracy: t.total ? Math.round((t.correct/t.total)*100) : 0, total: t.total
  })).filter(t=>t.total > 0);
  topicEntries.sort((a,b)=> b.accuracy - a.accuracy);
  return {
    attempted: true,
    accuracy,
    total: s.total,
    strongest: topicEntries[0] || null,
    weakest: topicEntries[topicEntries.length-1] || null
  };
}

function renderSubjects(){
  const grid = document.getElementById("subjects-grid");
  if(!grid) return;
  grid.innerHTML = "";
  SUBJECTS.forEach(subj=>{
    const stat = subjectStat(subj.id);
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <div class="subject-card-top">
        <div class="subject-icon">${subj.icon}</div>
        <div class="subject-name">${subj.name}</div>
      </div>
      ${stat.attempted ? `
        <div class="mastery-row">
          <div class="xp-bar-track"><div class="xp-bar-fill" style="width:${stat.accuracy}%;"></div></div>
          <div class="mastery-pct">${stat.accuracy}%</div>
        </div>
        <div class="subject-meta">
          ${stat.strongest ? `<span class="tag-good">Strongest: ${stat.strongest.topic}</span>` : ""}
          ${stat.weakest && stat.weakest.topic !== (stat.strongest && stat.strongest.topic) ? `<span class="tag-weak">Needs work: ${stat.weakest.topic}</span>` : ""}
        </div>
        <div class="subject-meta-sub">${stat.total} question${stat.total===1?"":"s"} attempted</div>
      ` : `<div class="subject-meta-sub">No attempts yet — start a quiz to build mastery.</div>`}
      <button class="btn-secondary subject-practice-btn" data-subject="${subj.id}">Practice this subject</button>
    `;
    grid.appendChild(card);
  });
  grid.querySelectorAll(".subject-practice-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      switchPanel("quiz");
      quizSetupSelectSubject(btn.dataset.subject);
    });
  });
}

/* =========================================================
   PRACTICE QUIZ ENGINE (fully local — question banks + a
   procedural math generator, no external API calls)
   ========================================================= */
const quizState = { subject:null, topic:"all", difficulty:"easy", count:5, questions:[], index:0, correctCount:0, startedAt:0, answered:false };

function quizSetupSelectSubject(subjectId){
  quizState.subject = subjectId;
  renderQuizSetup();
}

function renderQuizSetup(){
  const wrap = document.getElementById("quiz-setup");
  if(!wrap) return;

  const subjBtns = document.getElementById("quiz-subject-options");
  subjBtns.innerHTML = SUBJECTS.map(s=>`<button class="option-btn quiz-subj-btn${quizState.subject===s.id?" selected":""}" data-subject="${s.id}"><span style="font-size:18px;">${s.icon}</span>${s.name}</button>`).join("");
  subjBtns.querySelectorAll(".quiz-subj-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      quizState.subject = btn.dataset.subject;
      quizState.topic = "all";
      renderQuizSetup();
    });
  });

  const topicBtns = document.getElementById("quiz-topic-options");
  if(quizState.subject === "math"){
    topicBtns.innerHTML = `<div class="subject-meta-sub">Math topics are automatic — Arithmetic (Easy), Multiplication (Medium), Algebra (Hard), Mixed Operations (Exam).</div>`;
    quizState.topic = "all";
  } else if(quizState.subject){
    const topics = ["all", ...subjectTopics(quizState.subject)];
    topicBtns.innerHTML = topics.map(t=>`<button class="option-btn quiz-topic-btn${quizState.topic===t?" selected":""}" data-topic="${t}">${t==="all"?"All Topics":t}</button>`).join("");
    topicBtns.querySelectorAll(".quiz-topic-btn").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        quizState.topic = btn.dataset.topic;
        renderQuizSetup();
      });
    });
  } else {
    topicBtns.innerHTML = `<div class="subject-meta-sub">Choose a subject first.</div>`;
  }

  document.querySelectorAll(".quiz-diff-btn").forEach(btn=>{
    btn.classList.toggle("selected", btn.dataset.diff === quizState.difficulty);
  });
  document.querySelectorAll(".quiz-count-btn").forEach(btn=>{
    btn.classList.toggle("selected", parseInt(btn.dataset.count,10) === quizState.count);
  });

  const startBtn = document.getElementById("quiz-start-btn");
  startBtn.disabled = !quizState.subject;
}

function initQuizPanel(){
  document.querySelectorAll(".quiz-diff-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{ quizState.difficulty = btn.dataset.diff; renderQuizSetup(); });
  });
  document.querySelectorAll(".quiz-count-btn").forEach(btn=>{
    btn.addEventListener("click", ()=>{ quizState.count = parseInt(btn.dataset.count,10); renderQuizSetup(); });
  });
  document.getElementById("quiz-start-btn")?.addEventListener("click", startQuiz);
  renderQuizSetup();
}

function startQuiz(){
  if(!quizState.subject) return;
  quizState.questions = getQuizPool(quizState.subject, quizState.topic, quizState.difficulty, quizState.count);
  quizState.index = 0;
  quizState.correctCount = 0;
  quizState.startedAt = Date.now();
  quizState.answered = false;

  document.getElementById("quiz-setup").style.display = "none";
  document.getElementById("quiz-results").style.display = "none";
  document.getElementById("quiz-play").style.display = "block";
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const q = quizState.questions[quizState.index];
  const playEl = document.getElementById("quiz-play");
  quizState.answered = false;

  document.getElementById("quiz-progress-text").textContent = `Question ${quizState.index+1} / ${quizState.questions.length}`;
  document.getElementById("quiz-progress-fill").style.width = `${(quizState.index/quizState.questions.length)*100}%`;
  document.getElementById("quiz-topic-chip").textContent = q.topic;
  document.getElementById("quiz-question-text").textContent = q.q;

  const optsWrap = document.getElementById("quiz-options");
  optsWrap.innerHTML = q.options.map((opt,i)=>`<button class="quiz-option" data-idx="${i}">${opt}</button>`).join("");
  document.getElementById("quiz-feedback").style.display = "none";
  document.getElementById("quiz-next-btn").style.display = "none";

  optsWrap.querySelectorAll(".quiz-option").forEach(btn=>{
    btn.addEventListener("click", ()=> submitQuizAnswer(parseInt(btn.dataset.idx,10)));
  });
}

function submitQuizAnswer(idx){
  if(quizState.answered) return;
  quizState.answered = true;
  const q = quizState.questions[quizState.index];
  const correct = idx === q.answer;
  if(correct) quizState.correctCount++;

  // record into subject/topic mastery immediately
  const subj = state.subjects[quizState.subject] || (state.subjects[quizState.subject] = { correct:0, total:0, topics:{} });
  subj.total++; if(correct) subj.correct++;
  const t = subj.topics[q.topic] || (subj.topics[q.topic] = { correct:0, total:0 });
  t.total++; if(correct) t.correct++;
  saveState();

  document.querySelectorAll(".quiz-option").forEach((btn,i)=>{
    btn.disabled = true;
    if(i === q.answer) btn.classList.add("correct");
    else if(i === idx) btn.classList.add("incorrect");
  });

  const fb = document.getElementById("quiz-feedback");
  fb.style.display = "block";
  fb.className = "quiz-feedback " + (correct ? "correct" : "incorrect");
  fb.innerHTML = `<strong>${correct ? "Correct! +8 XP" : "Not quite."}</strong><div class="quiz-explanation">${q.exp}</div>`;
  if(correct){ addXP(8, "Quiz — correct answer"); playSound("tick"); }

  const isLast = quizState.index === quizState.questions.length - 1;
  const nextBtn = document.getElementById("quiz-next-btn");
  nextBtn.style.display = "inline-block";
  nextBtn.textContent = isLast ? "See Results →" : "Next Question →";
  nextBtn.onclick = isLast ? finishQuiz : ()=>{ quizState.index++; renderQuizQuestion(); };
}

function finishQuiz(){
  const total = quizState.questions.length;
  const correctCount = quizState.correctCount;
  const accuracy = Math.round((correctCount/total)*100);
  const timeTakenSec = Math.round((Date.now() - quizState.startedAt)/1000);
  const bonusXP = accuracy === 100 ? 30 : (accuracy >= 80 ? 15 : 0);

  if(bonusXP > 0) addXP(bonusXP, accuracy === 100 ? "Perfect quiz bonus" : "Great quiz bonus");

  state.quizLog.push({ date: todayStr(), subject: quizState.subject, topic: quizState.topic, difficulty: quizState.difficulty, score: correctCount, total, xp: correctCount*8 + bonusXP });
  if(state.quizLog.length > 50) state.quizLog = state.quizLog.slice(-50);
  saveState();

  if(state.quizLog.length === 1) unlockBadge("quiz_starter");
  if(state.quizLog.length >= 10) unlockBadge("quiz_master");
  if(accuracy === 100 && total >= 5) unlockBadge("perfect_score");
  const distinctSubjects = new Set(state.quizLog.map(q=>q.subject));
  if(distinctSubjects.size >= 3) unlockBadge("subject_explorer");
  const stat = subjectStat(quizState.subject);
  if(stat.attempted && stat.accuracy >= 85 && stat.total >= 10) unlockBadge("subject_master");

  document.getElementById("quiz-play").style.display = "none";
  const resultsEl = document.getElementById("quiz-results");
  resultsEl.style.display = "block";

  const subjStatNow = subjectStat(quizState.subject);
  const weakTopic = subjStatNow.weakest;

  document.getElementById("quiz-results").innerHTML = `
    <div class="card">
      <div class="card-title">🎉 Quiz Complete</div>
      <div class="quiz-results-grid">
        <div class="stats-summary-card"><div class="val">${correctCount}/${total}</div><div class="lbl">Score</div></div>
        <div class="stats-summary-card"><div class="val">${accuracy}%</div><div class="lbl">Accuracy</div></div>
        <div class="stats-summary-card"><div class="val">+${correctCount*8 + bonusXP}</div><div class="lbl">XP Gained</div></div>
        <div class="stats-summary-card"><div class="val">${timeTakenSec}s</div><div class="lbl">Time Taken</div></div>
      </div>
      ${weakTopic ? `
        <div class="weakness-callout">
          ⚠️ Needs attention: <strong>${weakTopic.topic}</strong> (${weakTopic.accuracy}% accuracy so far).
          <button class="btn-secondary" id="quiz-practice-weak-btn" data-subject="${quizState.subject}" data-topic="${weakTopic.topic}" style="margin-top:10px;">Practice ${weakTopic.topic}</button>
        </div>
      ` : ""}
      <button class="btn-secondary" id="quiz-retry-btn" style="margin-top:14px;">Set Up Another Quiz</button>
    </div>
  `;
  document.getElementById("quiz-retry-btn")?.addEventListener("click", ()=>{
    resultsEl.style.display = "none";
    document.getElementById("quiz-setup").style.display = "block";
    renderQuizSetup();
  });
  document.getElementById("quiz-practice-weak-btn")?.addEventListener("click", (e)=>{
    quizState.subject = e.currentTarget.dataset.subject;
    quizState.topic = e.currentTarget.dataset.topic;
    resultsEl.style.display = "none";
    document.getElementById("quiz-setup").style.display = "block";
    renderQuizSetup();
  });

  renderSubjects();
  renderStats();
}

function renderGreeting(){
  const el = document.getElementById("greeting-name");
  if(el) el.textContent = state.username || "Learner";

  if(sessionStorage.getItem("studyOS_newUserWelcome") === "1"){
    sessionStorage.removeItem("studyOS_newUserWelcome");
    showToast(`Welcome to Study OS, ${state.username}! Let's start your first session.`, "🎉");
  }
}

/* ---------- Nav switching ---------- */
function switchPanel(name){
  playSound("tick");
  document.querySelectorAll(".panel").forEach(p=> p.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b=> b.classList.remove("active"));
  const panel = document.getElementById("panel-"+name);
  const btn = document.querySelector(`.nav-btn[data-panel="${name}"]`);
  if(panel) panel.classList.add("active");
  if(btn) btn.classList.add("active");
}

/* ---------- Settings panel ---------- */
function initSettingsPanel(){
  const timerBtns = document.querySelectorAll("#timer-length-options .option-btn");
  timerBtns.forEach(btn=>{
    const mins = parseInt(btn.dataset.mins, 10);
    if(mins === state.settings.timerMinutes) btn.classList.add("selected");
    btn.addEventListener("click", ()=>{
      playSound("tick");
      state.settings.timerMinutes = mins;
      saveState();
      timerTotal = mins*60;
      if(!timerRunning) timerSeconds = timerTotal;
      updateTimerDisplay();
      timerBtns.forEach(b=>b.classList.remove("selected"));
      btn.classList.add("selected");
      showToast(`Timer set to ${mins} min`, "⏱");
    });
  });

  const themeBtns = document.querySelectorAll("#theme-options .theme-swatch");
  themeBtns.forEach(btn=>{
    const key = btn.dataset.theme;
    if(key === state.settings.accent) btn.classList.add("selected");
    btn.addEventListener("click", ()=>{
      playSound("tick");
      state.settings.accent = key;
      saveState();
      applyTheme(key);
      themeBtns.forEach(b=>b.classList.remove("selected"));
      btn.classList.add("selected");
      showToast(`Theme: ${key}`, "🎨");
    });
  });

  const usernameLabel = document.getElementById("reset-username-label");
  if(usernameLabel) usernameLabel.textContent = `"${state.username}"`;

  const resetBtn = document.getElementById("btn-reset-progress");
  resetBtn?.addEventListener("click", ()=>{
    const confirmed = window.confirm(
      `Reset all progress for "${state.username}"?\n\nThis clears XP, level, streak, badges, and mission history. This cannot be undone.`
    );
    if(!confirmed) return;

    const name = state.username;
    const userId = state.userId;
    state = defaultState(name);
    state.userId = userId;
    saveState();

    showToast(`Progress reset for ${name}`, "♻️");
    setTimeout(()=> window.location.reload(), 700);
  });
}

/* ---------- Click feedback on interactive elements ---------- */
function wireClickFeedback(){
  const selectors = ["#btn-start-timer", "#btn-pause-timer", "#btn-reset-timer", "#btn-music", "#btn-logout", ".quick-action"];
  document.querySelectorAll(selectors.join(",")).forEach(el=>{
    el.addEventListener("click", ()=> playSound("tick"));
  });
}

/* ---------- Keyboard shortcuts ---------- */
function initKeyboardShortcuts(){
  document.addEventListener("keydown", (e)=>{
    const tag = (e.target.tagName || "").toLowerCase();
    if(tag === "input" || tag === "textarea") return; // don't hijack typing

    const map = { "1":"overview", "2":"timer", "3":"missions", "4":"subjects", "5":"quiz", "6":"ai", "7":"achievements", "8":"stats", "9":"settings" };
    if(map[e.key]){ switchPanel(map[e.key]); return; }
    if(e.key.toLowerCase() === "t"){
      timerRunning ? pauseTimer() : startTimer();
    }
  });
}

/* ---------- First-run name capture (replaces the old login/register flow) ---------- */
function promptForName(){
  return new Promise((resolve)=>{
    const overlay = document.getElementById("name-capture-overlay");
    const input = document.getElementById("name-capture-input");
    const btn = document.getElementById("name-capture-btn");
    if(!overlay || !input || !btn){ resolve("Learner"); return; }

    overlay.classList.add("active");
    setTimeout(()=> input.focus(), 300);

    function submit(){
      const val = input.value.trim().slice(0, 24);
      if(!val) { input.focus(); return; }
      overlay.classList.remove("active");
      btn.removeEventListener("click", submit);
      input.removeEventListener("keydown", onKey);
      resolve(val);
    }
    function onKey(e){ if(e.key === "Enter") submit(); }

    btn.addEventListener("click", submit);
    input.addEventListener("keydown", onKey);
  });
}

/* ---------- Init dashboard ---------- */
async function initDashboard(){
  state = await loadState();

  if(!state.username){
    state.username = await promptForName();
    saveState();
    sessionStorage.setItem("studyOS_newUserWelcome", "1");
  }

  applyTheme(state.settings.accent);
  timerTotal = (state.settings.timerMinutes || 25) * 60;
  timerSeconds = timerTotal;

  renderGreeting();
  checkDailyLogin();
  generateDailyMissions();
  renderCore();
  renderCoreParticles();
  renderStats();
  renderBadges();
  renderMissions();
  renderInsight();
  renderSubjects();
  initQuizPanel();
  updateTimerDisplay();
  initMusicControl();
  initSettingsPanel();
  wireClickFeedback();
  initKeyboardShortcuts();

  document.querySelectorAll(".nav-btn").forEach(btn=>{
    if(btn.id === "btn-music" || btn.id === "btn-logout") return;
    btn.addEventListener("click", ()=> switchPanel(btn.dataset.panel));
  });

  document.getElementById("btn-start-timer")?.addEventListener("click", startTimer);
  document.getElementById("btn-pause-timer")?.addEventListener("click", pauseTimer);
  document.getElementById("btn-reset-timer")?.addEventListener("click", resetTimer);
  document.getElementById("btn-exit-focus")?.addEventListener("click", pauseTimer);

  document.getElementById("chat-send")?.addEventListener("click", sendAIMessage);
  document.getElementById("chat-input")?.addEventListener("keydown", (e)=>{
    if(e.key === "Enter") sendAIMessage();
  });

  document.querySelectorAll(".quick-action").forEach(qa=>{
    qa.addEventListener("click", ()=> switchPanel(qa.dataset.panel));
  });

  document.getElementById("btn-logout")?.addEventListener("click", ()=>{
    saveState(); // make sure latest progress is saved before leaving
    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  if(document.getElementById("panel-overview")) initDashboard();
});
