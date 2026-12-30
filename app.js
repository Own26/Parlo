const STORAGE_KEY = "linguaflow_state_v1";

let state = loadState();
let currentLang = "ko";
let currentIndex = 0;
let isListening = false;
let recognition = null;

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return {
    customWords: { ko: [], zh: [], en: [] },
    progress: {}, // { [wordId]: "mastered" | "review" }
    streak: { count: 1, lastDate: todayISO() }
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak() {
  const today = todayISO();
  if (state.streak.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.streak.count = state.streak.lastDate === yesterday ? state.streak.count + 1 : 1;
  state.streak.lastDate = today;
  saveState();
}

function getWords(lang) {
  return [...DEFAULT_WORDS[lang], ...(state.customWords[lang] || [])];
}

// --- Synthèse vocale (SpeechSynthesis) ---
function speak(text, langCode, rate = 1) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = LANG_META[langCode].bcp47;
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

// --- Calcul de ressemblance simple ---
function normalizeText(str) {
  return str
    .toLowerCase()
    .replace(/[.,?!？，。'’\s]/g, "")
    .trim();
}

function similarity(a, b) {
  const s1 = normalizeText(a);
  const s2 = normalizeText(b);
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 100;
  const dp = Array.from({ length: s1.length + 1 }, () =>
    Array(s2.length + 1).fill(0)
  );
  for (let i = 0; i <= s1.length; i++) dp[i][0] = i;
  for (let j = 0; j <= s2.length; j++) dp[0][j] = j;
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  const maxLen = Math.max(s1.length, s2.length);
  return Math.round(((maxLen - dp[s1.length][s2.length]) / maxLen) * 100);
}

// --- Rendu UI ---
function renderAll() {
  document.getElementById("streakBadge").textContent = `🔥 ${state.streak.count} j`;
  renderCard();
  renderSpeak();
  renderStats();
}

function renderCard() {
  const words = getWords(currentLang);
  if (currentIndex >= words.length) currentIndex = 0;
  const item = words[currentIndex];
  const status = state.progress[item.id];

  document.getElementById("cardCategory").textContent =
    status === "mastered" ? `✅ ${item.category}` : item.category;
  document.getElementById("cardCounter").textContent = `${currentIndex + 1} / ${words.length}`;
  document.getElementById("cardWord").textContent = item.word;
  document.getElementById("cardRoman").textContent = item.roman || "";
  document.getElementById("cardTranslation").textContent = item.translation;
  document.getElementById("cardNote").textContent = item.note || "";
  document.getElementById("cardMeaning").classList.add("hidden");
  document.getElementById("btnReveal").textContent = "Afficher la traduction";
}

function renderSpeak() {
  const words = getWords(currentLang);
  const item = words[currentIndex];
  document.getElementById("speakWord").textContent = item.word;
  document.getElementById("speakRoman").textContent = item.roman || "";
  document.getElementById("speakTranslation").textContent = item.translation;
  document.getElementById("speakResult").classList.add("hidden");
  document.getElementById("micStatus").textContent = "Appuie pour parler";
}

function renderStats() {
  const grid = document.getElementById("statsGrid");
  grid.innerHTML = "";
  Object.keys(LANG_META).forEach((lang) => {
    const words = getWords(lang);
    const mastered = words.filter((w) => state.progress[w.id] === "mastered").length;
    const pct = words.length ? Math.round((mastered / words.length) * 100) : 0;
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = `
      <div class="stat-header">
        <span>${LANG_META[lang].flag} ${LANG_META[lang].label}</span>
        <span>${mastered} / ${words.length} (${pct}%)</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// --- Reconnaissance vocale (SpeechRecognition) ---
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

function startSpeaking() {
  if (!SpeechRec) {
    document.getElementById("speechWarning").classList.remove("hidden");
    return;
  }
  const btnMic = document.getElementById("btnMic");
  if (isListening && recognition) {
    recognition.stop();
    return;
  }
  recognition = new SpeechRec();
  recognition.lang = LANG_META[currentLang].bcp47;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    btnMic.classList.add("listening");
    btnMic.textContent = "🛑 Stop";
    document.getElementById("micStatus").textContent = "Écoute en cours...";
  };

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const expected = getWords(currentLang)[currentIndex].word;
    const score = similarity(transcript, expected);

    document.getElementById("speakResult").classList.remove("hidden");
    document.getElementById("heardText").textContent = transcript;
    document.getElementById("scoreText").textContent = `${score}%`;
    const bar = document.getElementById("scoreBar");
    bar.style.width = `${score}%`;
    bar.style.background = score >= 80 ? "var(--success)" : score >= 50 ? "var(--warning)" : "var(--danger)";

    const feedback = document.getElementById("feedbackText");
    feedback.textContent =
      score >= 80 ? "Bravo ! Très bonne prononciation." :
      score >= 50 ? "Pas mal ! Réécoute le modèle et réessaie." :
      "Continue, essaie de parler plus lentement.";
    updateStreak();
  };

  recognition.onerror = () => {
    document.getElementById("micStatus").textContent = "Erreur micro. Vérifie les permissions.";
  };

  recognition.onend = () => {
    isListening = false;
    btnMic.classList.remove("listening");
    btnMic.textContent = "🎤 Parler";
    document.getElementById("micStatus").textContent = "Appuie pour réessayer";
  };

  recognition.start();
}

// --- Événements ---
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    currentIndex = 0;
    renderAll();
  });
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.view).classList.add("active");
    if (btn.dataset.view === "view-stats") renderStats();
  });
});

document.getElementById("btnReveal").addEventListener("click", () => {
  const meaning = document.getElementById("cardMeaning");
  const isHidden = meaning.classList.toggle("hidden");
  document.getElementById("btnReveal").textContent = isHidden
    ? "Afficher la traduction"
    : "Masquer la traduction";
});

document.getElementById("btnSpeakNormal").addEventListener("click", () => {
  speak(getWords(currentLang)[currentIndex].word, currentLang, 1);
});
document.getElementById("btnSpeakSlow").addEventListener("click", () => {
  speak(getWords(currentLang)[currentIndex].word, currentLang, 0.7);
});
document.getElementById("btnSpeakRef").addEventListener("click", () => {
  speak(getWords(currentLang)[currentIndex].word, currentLang, 0.9);
});

function nextWord() {
  const len = getWords(currentLang).length;
  currentIndex = (currentIndex + 1) % len;
  renderAll();
}
function prevWord() {
  const len = getWords(currentLang).length;
  currentIndex = (currentIndex - 1 + len) % len;
  renderAll();
}

document.getElementById("btnNext").addEventListener("click", nextWord);
document.getElementById("btnPrev").addEventListener("click", prevWord);
document.getElementById("btnSpeakNext").addEventListener("click", nextWord);
document.getElementById("btnSpeakPrev").addEventListener("click", prevWord);

document.getElementById("btnMastered").addEventListener("click", () => {
  const item = getWords(currentLang)[currentIndex];
  state.progress[item.id] = "mastered";
  updateStreak();
  saveState();
  nextWord();
});

document.getElementById("btnReview").addEventListener("click", () => {
  const item = getWords(currentLang)[currentIndex];
  state.progress[item.id] = "review";
  saveState();
  nextWord();
});

document.getElementById("btnMic").addEventListener("click", startSpeaking);

document.getElementById("addForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const lang = document.getElementById("inputLang").value;
  const newWord = {
    id: `${lang}-custom-${Date.now()}`,
    word: document.getElementById("inputWord").value.trim(),
    roman: document.getElementById("inputRoman").value.trim(),
    translation: document.getElementById("inputTranslation").value.trim(),
    category: document.getElementById("inputCategory").value.trim() || "Perso",
    note: document.getElementById("inputNote").value.trim()
  };
  state.customWords[lang].push(newWord);
  saveState();
  e.target.reset();
  const msg = document.getElementById("addFeedback");
  msg.classList.remove("hidden");
  setTimeout(() => msg.classList.add("hidden"), 2500);
  renderStats();
});

document.getElementById("btnReset").addEventListener("click", () => {
  if (!confirm("Effacer toute ta progression et tes mots personnalisés ?")) return;
  localStorage.removeItem(STORAGE_KEY);
  state = loadState();
  renderAll();
});

// --- Enregistrement du Service Worker ---
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

updateStreak();
renderAll();