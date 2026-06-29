// ============================================================
// QUIZARENA — APP LOGIC
// Pure frontend, persisted via localStorage. No backend.
// ============================================================

const STORAGE_KEYS = {
  USERS: "quizarena_users",          // { username: { passHash, createdAt } }
  SESSION: "quizarena_session",      // username of logged-in user
  RESULTS: "quizarena_results",      // { username: [ resultObj, ... ] }
};

// ---------- tiny "hash" so we don't store plaintext passwords ----------
// Not real security — this is a local-only demo app — but avoids storing raw text.
function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return "h" + hash.toString(36);
}

// ---------- storage helpers ----------
function loadUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "{}");
}
function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}
function loadAllResults() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.RESULTS) || "{}");
}
function saveAllResults(all) {
  localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(all));
}
function getCurrentUser() {
  return localStorage.getItem(STORAGE_KEYS.SESSION);
}
function setCurrentUser(username) {
  localStorage.setItem(STORAGE_KEYS.SESSION, username);
}
function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
}
function getUserResults(username) {
  const all = loadAllResults();
  return all[username] || [];
}
function addUserResult(username, result) {
  const all = loadAllResults();
  if (!all[username]) all[username] = [];
  all[username].unshift(result); // most recent first
  saveAllResults(all);
}

// ---------- app state (in-memory, per session) ----------
const state = {
  currentQuiz: null,
  answers: [],       // index per question, or null
  currentQIndex: 0,
  timeLimitSec: 0,
  timeRemainingSec: 0,
  timerInterval: null,
  startedAt: null,
};

// ============================================================
// VIEW SWITCHING
// ============================================================

function showView(name) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + name).classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function setTopbarVisible(visible) {
  document.getElementById("topbar").classList.toggle("hidden", !visible);
}

// ============================================================
// AUTH
// ============================================================

function initAuthUI() {
  const tabs = document.querySelectorAll(".login-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      document.querySelectorAll(".login-form").forEach(f => f.classList.remove("active"));
      const target = tab.dataset.tab === "signin" ? "signinForm" : "signupForm";
      document.getElementById(target).classList.add("active");
    });
  });

  document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("signupName").value.trim();
    const pass = document.getElementById("signupPass").value;
    const errorEl = document.getElementById("signupError");
    errorEl.textContent = "";

    if (username.length < 2) {
      errorEl.textContent = "Username must be at least 2 characters.";
      return;
    }
    if (pass.length < 4) {
      errorEl.textContent = "Password must be at least 4 characters.";
      return;
    }
    const users = loadUsers();
    if (users[username]) {
      errorEl.textContent = "That username is already taken. Try logging in instead.";
      return;
    }
    users[username] = { passHash: simpleHash(pass), createdAt: Date.now() };
    saveUsers(users);
    setCurrentUser(username);
    enterApp();
  });

  document.getElementById("signinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("signinName").value.trim();
    const pass = document.getElementById("signinPass").value;
    const errorEl = document.getElementById("signinError");
    errorEl.textContent = "";

    const users = loadUsers();
    const record = users[username];
    if (!record || record.passHash !== simpleHash(pass)) {
      errorEl.textContent = "Username or password is incorrect.";
      return;
    }
    setCurrentUser(username);
    enterApp();
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    clearCurrentUser();
    setTopbarVisible(false);
    showView("login");
    document.getElementById("signinForm").reset();
    document.getElementById("signupForm").reset();
  });
}

function enterApp() {
  const username = getCurrentUser();
  document.getElementById("userPill").textContent = username;
  document.getElementById("dashGreeting").textContent = `Pick your next quiz, ${username}`;
  setTopbarVisible(true);
  renderDashboard();
  showView("dashboard");
}

// ============================================================
// DASHBOARD
// ============================================================

function renderDashboard() {
  const username = getCurrentUser();
  const results = getUserResults(username);

  // stats row
  const totalTaken = results.length;
  const avgPct = totalTaken
    ? Math.round(results.reduce((sum, r) => sum + (r.correct / r.total) * 100, 0) / totalTaken)
    : 0;
  const bestPct = totalTaken
    ? Math.max(...results.map(r => Math.round((r.correct / r.total) * 100)))
    : 0;

  document.getElementById("statRow").innerHTML = `
    <div class="stat-box"><span class="stat-num">${totalTaken}</span><span class="stat-label">Quizzes taken</span></div>
    <div class="stat-box"><span class="stat-num">${avgPct}%</span><span class="stat-label">Average score</span></div>
    <div class="stat-box"><span class="stat-num">${bestPct}%</span><span class="stat-label">Best score</span></div>
  `;

  // best score per quiz id, for card badges
  const bestByQuiz = {};
  results.forEach(r => {
    const pct = Math.round((r.correct / r.total) * 100);
    if (!bestByQuiz[r.quizId] || pct > bestByQuiz[r.quizId]) bestByQuiz[r.quizId] = pct;
  });

  const grid = document.getElementById("quizGrid");
  grid.innerHTML = "";
  QUIZZES.forEach(quiz => {
    const diffClass = "diff-" + quiz.difficulty.toLowerCase();
    const best = bestByQuiz[quiz.id];
    const card = document.createElement("div");
    card.className = "quiz-card";
    card.innerHTML = `
      <div class="quiz-card-top">
        <span class="quiz-card-cat">${quiz.category}</span>
        <span class="quiz-card-diff ${diffClass}">${quiz.difficulty}</span>
      </div>
      <h3 class="quiz-card-title">${quiz.title}</h3>
      <div class="quiz-card-meta">
        <span>${quiz.questions.length} questions</span>
        <span>${quiz.minutes} min</span>
      </div>
      ${best !== undefined ? `<span class="quiz-card-best">Best score: ${best}%</span>` : ""}
    `;
    card.addEventListener("click", () => openEnroll(quiz.id));
    grid.appendChild(card);
  });
}

// ============================================================
// ENROLL VIEW
// ============================================================

let pendingQuizId = null;

function openEnroll(quizId) {
  pendingQuizId = quizId;
  const quiz = QUIZZES.find(q => q.id === quizId);
  document.getElementById("enrollCategory").textContent = quiz.category;
  document.getElementById("enrollTitle").textContent = quiz.title;
  document.getElementById("enrollDesc").textContent =
    `A ${quiz.difficulty.toLowerCase()}-difficulty quiz on ${quiz.category.toLowerCase()}. Enroll below to begin.`;
  document.getElementById("enrollQCount").textContent = quiz.questions.length;
  document.getElementById("enrollMinutes").textContent = quiz.minutes;
  document.getElementById("enrollDifficulty").textContent = quiz.difficulty;
  showView("enroll");
}

document.getElementById("enrollBack").addEventListener("click", () => {
  renderDashboard();
  showView("dashboard");
});

document.getElementById("enrollStartBtn").addEventListener("click", () => {
  startQuiz(pendingQuizId);
});

// ============================================================
// QUIZ RUNNER
// ============================================================

function startQuiz(quizId) {
  const quiz = QUIZZES.find(q => q.id === quizId);
  state.currentQuiz = quiz;
  state.answers = new Array(quiz.questions.length).fill(null);
  state.currentQIndex = 0;
  state.timeLimitSec = quiz.minutes * 60;
  state.timeRemainingSec = state.timeLimitSec;
  state.startedAt = Date.now();

  document.getElementById("quizRunnerTitle").textContent = quiz.title;
  buildJumpDots();
  renderQuestion();
  startTimer();
  showView("quiz");
}

function buildJumpDots() {
  const wrap = document.getElementById("quizJump");
  wrap.innerHTML = "";
  state.currentQuiz.questions.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "jump-dot";
    dot.textContent = i + 1;
    dot.addEventListener("click", () => {
      state.currentQIndex = i;
      renderQuestion();
    });
    wrap.appendChild(dot);
  });
}

function updateJumpDots() {
  const dots = document.querySelectorAll(".jump-dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("is-current", i === state.currentQIndex);
    dot.classList.toggle("is-answered", state.answers[i] !== null);
  });
}

function renderQuestion() {
  const quiz = state.currentQuiz;
  const idx = state.currentQIndex;
  const q = quiz.questions[idx];

  document.getElementById("quizProgressText").textContent = `Question ${idx + 1} of ${quiz.questions.length}`;
  document.getElementById("questionText").textContent = q.prompt;

  const pct = ((idx + 1) / quiz.questions.length) * 100;
  document.getElementById("progressFill").style.width = pct + "%";

  const optionsList = document.getElementById("optionsList");
  optionsList.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option-btn" + (state.answers[idx] === i ? " selected" : "");
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener("click", () => {
      state.answers[idx] = i;
      renderQuestion();
      updateJumpDots();
    });
    optionsList.appendChild(btn);
  });

  document.getElementById("prevBtn").disabled = idx === 0;
  document.getElementById("prevBtn").style.visibility = idx === 0 ? "hidden" : "visible";

  const isLast = idx === quiz.questions.length - 1;
  document.getElementById("nextBtn").classList.toggle("hidden", isLast);
  document.getElementById("submitBtn").classList.toggle("hidden", !isLast);

  updateJumpDots();
}

document.getElementById("prevBtn").addEventListener("click", () => {
  if (state.currentQIndex > 0) {
    state.currentQIndex--;
    renderQuestion();
  }
});
document.getElementById("nextBtn").addEventListener("click", () => {
  if (state.currentQIndex < state.currentQuiz.questions.length - 1) {
    state.currentQIndex++;
    renderQuestion();
  }
});
document.getElementById("submitBtn").addEventListener("click", () => {
  finishQuiz(false);
});

// ---------- timer ----------

const RING_CIRCUMFERENCE = 2 * Math.PI * 28; // r=28

function startTimer() {
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.timeRemainingSec--;
    if (state.timeRemainingSec <= 0) {
      state.timeRemainingSec = 0;
      updateTimerDisplay();
      finishQuiz(true);
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const mins = Math.floor(state.timeRemainingSec / 60);
  const secs = state.timeRemainingSec % 60;
  document.getElementById("timerText").textContent =
    `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const fraction = state.timeRemainingSec / state.timeLimitSec;
  const offset = RING_CIRCUMFERENCE * (1 - fraction);
  const ringFg = document.getElementById("timerRingFg");
  ringFg.style.strokeDashoffset = offset;
  ringFg.classList.toggle("timer-low", fraction < 0.15);
}

// ============================================================
// FINISH + SCORING
// ============================================================

function finishQuiz(autoSubmitted) {
  stopTimer();
  const quiz = state.currentQuiz;
  const timeTakenSec = state.timeLimitSec - state.timeRemainingSec;

  let correct = 0;
  const detail = quiz.questions.map((q, i) => {
    const userAnswer = state.answers[i];
    const isCorrect = userAnswer === q.correctIndex;
    if (isCorrect) correct++;
    return {
      prompt: q.prompt,
      options: q.options,
      userAnswer,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
      isCorrect,
    };
  });

  const result = {
    quizId: quiz.id,
    quizTitle: quiz.title,
    category: quiz.category,
    total: quiz.questions.length,
    correct,
    timeTakenSec,
    autoSubmitted,
    completedAt: Date.now(),
    detail,
  };

  addUserResult(getCurrentUser(), result);
  renderResults(result);
  showView("results");
}

// ============================================================
// RESULTS VIEW
// ============================================================

function verdictForPct(pct) {
  if (pct === 100) return "Flawless. Nothing missed.";
  if (pct >= 80) return "Strong performance.";
  if (pct >= 60) return "Solid — a few gaps to close.";
  if (pct >= 40) return "Middling. Worth a second attempt.";
  return "Rough round. Review the answers below.";
}

function renderResults(result) {
  const pct = Math.round((result.correct / result.total) * 100);

  document.getElementById("resultsCategory").textContent = result.category;
  document.getElementById("resultsTitle").textContent = result.quizTitle;
  document.getElementById("scoreNumber").textContent = result.correct;
  document.getElementById("scoreDenom").textContent = "/ " + result.total;
  document.getElementById("scorePercent").textContent = pct + "%";
  document.getElementById("scoreVerdict").textContent =
    (result.autoSubmitted ? "Time ran out. " : "") + verdictForPct(pct);
  document.getElementById("statCorrect").textContent = result.correct;
  document.getElementById("statWrong").textContent = result.total - result.correct;
  const mins = Math.floor(result.timeTakenSec / 60);
  const secs = result.timeTakenSec % 60;
  document.getElementById("statTime").textContent = `${mins}:${String(secs).padStart(2, "0")}`;

  const letters = ["A", "B", "C", "D"];
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";
  result.detail.forEach((d, i) => {
    const item = document.createElement("div");
    item.className = "review-item" + (d.isCorrect ? "" : " is-wrong");
    const yourAnswerText = d.userAnswer === null
      ? "No answer given"
      : `${letters[d.userAnswer]}. ${d.options[d.userAnswer]}`;
    const correctAnswerText = `${letters[d.correctIndex]}. ${d.options[d.correctIndex]}`;

    item.innerHTML = `
      <div class="review-item-top">
        <span class="review-mark">${d.isCorrect ? "✓" : "✗"}</span>
        <p class="review-q">${i + 1}. ${d.prompt}</p>
      </div>
      <div class="review-answers">
        <span class="review-your-answer${d.isCorrect ? "" : " wrong-text"}">Your answer: ${yourAnswerText}</span>
        ${!d.isCorrect ? `<span class="review-correct-answer">Correct answer: ${correctAnswerText}</span>` : ""}
      </div>
      <p class="review-explanation">${d.explanation}</p>
    `;
    reviewList.appendChild(item);
  });
}

document.getElementById("retakeBtn").addEventListener("click", () => {
  startQuiz(state.currentQuiz.id);
});
document.getElementById("moreQuizzesBtn").addEventListener("click", () => {
  renderDashboard();
  showView("dashboard");
});

// ============================================================
// HISTORY VIEW
// ============================================================

function renderHistory() {
  const results = getUserResults(getCurrentUser());
  const list = document.getElementById("historyList");

  if (results.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <p>You haven't completed any quizzes yet.</p>
        <button class="btn btn-primary" id="historyEmptyCta">Browse quizzes</button>
      </div>`;
    document.getElementById("historyEmptyCta").addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });
    return;
  }

  list.innerHTML = "";
  results.forEach(r => {
    const pct = Math.round((r.correct / r.total) * 100);
    const scoreClass = pct >= 70 ? "good" : pct >= 40 ? "mid" : "bad";
    const date = new Date(r.completedAt);
    const dateStr = date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) +
      " · " + date.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

    const item = document.createElement("div");
    item.className = "history-item";
    item.innerHTML = `
      <div class="history-left">
        <span class="history-quiz-title">${r.quizTitle}</span>
        <span class="history-date">${dateStr}${r.autoSubmitted ? " · auto-submitted" : ""}</span>
      </div>
      <span class="history-score ${scoreClass}">${r.correct}/${r.total} · ${pct}%</span>
    `;
    list.appendChild(item);
  });
}

document.getElementById("navHistory").addEventListener("click", () => {
  renderHistory();
  showView("history");
});
document.getElementById("navDashboard").addEventListener("click", () => {
  renderDashboard();
  showView("dashboard");
});

// ============================================================
// INIT
// ============================================================

function init() {
  initAuthUI();
  const username = getCurrentUser();
  if (username) {
    enterApp();
  } else {
    showView("login");
  }
}

init();
