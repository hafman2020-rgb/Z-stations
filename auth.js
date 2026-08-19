/* ============ StudyHub OS — Auth Layer (Supabase) ============
   Handles: register, login, logout, session persistence, and
   route guarding. Keeps this logic separate from app.js so the
   game-engine code stays untouched.
================================================================ */

function showAuthError(msg){
  const el = document.getElementById("auth-error");
  if(!el) return;
  el.textContent = msg;
  el.style.display = "block";
}
function clearAuthError(){
  const el = document.getElementById("auth-error");
  if(el){ el.style.display = "none"; el.textContent = ""; }
}

/* ---------- Register ---------- */
async function handleRegister(e){
  e.preventDefault();
  clearAuthError();

  const username = document.getElementById("register-username").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value;

  if(!username || !email || !password){
    showAuthError("Please fill in every field.");
    return;
  }

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: { data: { username } } // used by the handle_new_user() trigger in Supabase
  });

  if(error){
    showAuthError(error.message);
    return;
  }

  // If email confirmation is ON in your Supabase project, there's no session yet.
  if(!data.session){
    showAuthError("Account created! Check your email to confirm, then log in.");
    return;
  }

  await enterDashboard();
}

/* ---------- Login ---------- */
async function handleLogin(e){
  e.preventDefault();
  clearAuthError();

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

  if(error){
    showAuthError(error.message);
    return;
  }

  // Banned-account check
  const { data: profile } = await supabaseClient
    .from("profiles")
    .select("banned")
    .eq("id", data.user.id)
    .single();

  if(profile?.banned){
    await supabaseClient.auth.signOut();
    showAuthError("This account has been suspended.");
    return;
  }

  // Log this login for admin analytics (fire-and-forget)
  supabaseClient.from("login_activity").insert({ user_id: data.user.id });
  supabaseClient.from("profiles").update({ last_active: new Date().toISOString() }).eq("id", data.user.id);

  await enterDashboard();
}

/* ---------- Forgot password ---------- */
async function handleForgotPassword(){
  const email = prompt("Enter your account email:");
  if(!email) return;
  const { error } = await supabaseClient.auth.resetPasswordForEmail(email);
  if(error) showAuthError(error.message);
  else alert("Password reset email sent — check your inbox.");
}

/* ---------- Transition into dashboard ---------- */
async function enterDashboard(){
  const boot = document.getElementById("boot-screen");
  const loginWrap = document.getElementById("login-wrap");
  loginWrap.classList.remove("visible");
  boot.style.display = "flex";
  boot.style.opacity = "1";
  boot.innerHTML = `<div class="boot-terminal"><div class="boot-line" style="opacity:1;"><span class="dot"></span>Entering Dashboard<span class="boot-cursor"></span></div></div>`;
  setTimeout(()=>{ window.location.href = "dashboard.html"; }, 700);
}

/* ---------- Logout (used by dashboard) ---------- */
async function handleLogout(){
  await supabaseClient.auth.signOut();
  window.location.href = "login.html";
}

/* ---------- Route guard: redirect to login if no session ---------- */
async function requireSession(){
  const { data } = await supabaseClient.auth.getSession();
  if(!data.session){
    window.location.href = "login.html";
    return null;
  }
  return data.session;
}

/* ---------- Wire up the login page ---------- */
function initAuthPage(){
  const boot = document.getElementById("boot-screen");
  const loginWrap = document.getElementById("login-wrap");
  const lines = document.querySelectorAll(".boot-line");
  lines.forEach((l,i)=>{ l.style.animationDelay = (i*0.5)+"s"; });

  setTimeout(async ()=>{
    // If already logged in, skip straight to dashboard
    const { data } = await supabaseClient.auth.getSession();
    if(data.session){ window.location.href = "dashboard.html"; return; }

    boot.style.transition = "opacity 0.5s";
    boot.style.opacity = "0";
    setTimeout(()=>{ boot.style.display="none"; loginWrap.classList.add("visible"); }, 500);
  }, lines.length*500 + 400);

  document.getElementById("login-form")?.addEventListener("submit", handleLogin);
  document.getElementById("register-form")?.addEventListener("submit", handleRegister);
  document.getElementById("forgot-password")?.addEventListener("click", (e)=>{ e.preventDefault(); handleForgotPassword(); });

  document.getElementById("show-register")?.addEventListener("click", (e)=>{
    e.preventDefault(); clearAuthError();
    document.getElementById("login-form").style.display = "none";
    document.getElementById("register-form").style.display = "flex";
    document.getElementById("toggle-to-register").style.display = "none";
    document.getElementById("toggle-to-login").style.display = "inline";
    document.getElementById("auth-subtitle").textContent = "Create your account and start leveling up.";
  });
  document.getElementById("show-login")?.addEventListener("click", (e)=>{
    e.preventDefault(); clearAuthError();
    document.getElementById("register-form").style.display = "none";
    document.getElementById("login-form").style.display = "flex";
    document.getElementById("toggle-to-login").style.display = "none";
    document.getElementById("toggle-to-register").style.display = "inline";
    document.getElementById("auth-subtitle").textContent = "Turn study time into a game you actually want to play.";
  });
}

if(document.getElementById("login-form") && document.getElementById("boot-screen")){
  document.addEventListener("DOMContentLoaded", initAuthPage);
}
