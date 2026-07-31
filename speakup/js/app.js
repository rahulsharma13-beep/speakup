// ============================================================
// SpeakUp — app logic
// Real-time (while-you-speak) correction: recognition runs
// continuously and every interim result re-renders word/keyword
// highlighting immediately, instead of waiting until you stop.
// ============================================================

// ---------- Progress store (localStorage) ----------
const Progress = (() => {
  const KEY = "speakup_progress_v1";
  const defaults = { sessions: 0, wordsPracticed: 0, scenariosDone: 0, lastDate: null, streak: 0 };

  function load() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch { return { ...defaults }; }
  }
  function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }

  function touchSession() {
    const data = load();
    const today = new Date().toDateString();
    if (data.lastDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      data.streak = data.lastDate === yesterday ? data.streak + 1 : 1;
      data.lastDate = today;
    }
    data.sessions += 1;
    save(data);
  }
  function addWord() { const d = load(); d.wordsPracticed += 1; save(d); }
  function addScenario() { const d = load(); d.scenariosDone += 1; save(d); }

  return { load, touchSession, addWord, addScenario };
})();

// ---------- Navigation ----------
function goTo(screenName) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById("screen-" + screenName);
  if (target) target.classList.add("active");
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.nav === screenName);
  });
}

document.querySelectorAll("[data-nav]").forEach((el) => {
  el.addEventListener("click", () => goTo(el.dataset.nav));
});

// ---------- Mode pill ----------
function updateModePill() {
  const pill = document.getElementById("modePill");
  const label = document.getElementById("modeLabel");
  const mode = SpeechEngine.currentMode();
  pill.classList.toggle("online", mode === "online");
  pill.classList.toggle("offline", mode === "offline");
  label.textContent = mode === "online" ? "Online · real-time correction" : "Offline · self-check";
}
window.addEventListener("online", updateModePill);
window.addEventListener("offline", updateModePill);
updateModePill();

// ---------- Shared: render a live word-highlight strip ----------
function renderWordStrip(container, matchResults) {
  container.innerHTML = "";
  matchResults.forEach(({ word, matched }) => {
    const span = document.createElement("span");
    span.className = "word-chip" + (matched ? " matched" : "");
    span.textContent = word;
    container.appendChild(span);
  });
}

// ---------- Shared: render keyword chips, highlighting ones heard so far ----------
function renderKeywordChips(container, keywords, spokenSoFar) {
  container.innerHTML = "";
  const spokenLower = (spokenSoFar || "").toLowerCase();
  keywords.forEach((kw) => {
    const span = document.createElement("span");
    const heard = spokenLower.includes(kw.toLowerCase());
    span.className = "word-chip" + (heard ? " matched" : "");
    span.textContent = kw;
    container.appendChild(span);
  });
}

// ---------- Shared offline record/playback fallback ----------
// toggleBtn: the record button (already wired to call this on click while offline)
// Returns a promise that resolves once recording has been stopped and played back.
function recordOfflineToggle({ toggleBtn, playbackEl, offlineNoteEl, listeningLabelEl }) {
  return new Promise(async (resolve) => {
    try {
      await SpeechEngine.startRecording();
    } catch (err) {
      offlineNoteEl.style.display = "block";
      offlineNoteEl.textContent = "Microphone access is needed for recording. Please allow mic permission in your browser settings.";
      resolve();
      return;
    }
    if (listeningLabelEl) listeningLabelEl.style.display = "flex";
    offlineNoteEl.style.display = "block";
    offlineNoteEl.textContent = "Recording… tap Stop when you're done.";
    toggleBtn.textContent = "⏹ Stop";

    const handler = async () => {
      toggleBtn.removeEventListener("click", handler);
      toggleBtn.textContent = "…";
      const url = await SpeechEngine.stopRecording();
      if (listeningLabelEl) listeningLabelEl.style.display = "none";
      if (url) { playbackEl.src = url; playbackEl.style.display = "block"; }
      offlineNoteEl.textContent = "Offline mode: no automatic scoring. Play it back and compare with the reference audio yourself.";
      resolve();
    };
    toggleBtn.addEventListener("click", handler, { once: true });
  });
}

// ============================================================
// PRONUNCIATION SCREEN
// ============================================================
let pronIndex = 0;
let pronListening = false;
let pronController = null;

function loadPronDrill() {
  const drill = PRONUNCIATION_DRILLS[pronIndex];
  document.getElementById("pronCategory").textContent = drill.category;
  document.getElementById("pronPhrase").textContent = drill.phrase;
  document.getElementById("pronNote").textContent = drill.note;
  document.getElementById("pronTranscript").textContent = "Your attempt will appear here.";
  document.getElementById("pronTranscript").classList.remove("filled");
  document.getElementById("pronResult").innerHTML = "";
  document.getElementById("pronPlayback").style.display = "none";
  document.getElementById("pronOfflineNote").style.display = "none";
  document.getElementById("pronWordStrip").style.display = "none";
  document.getElementById("pronRecord").textContent = "🎙 Say it";
  document.getElementById("pronProgress").style.width =
    Math.round((pronIndex / PRONUNCIATION_DRILLS.length) * 100) + "%";
}

document.getElementById("pronListen").addEventListener("click", () => {
  SpeechEngine.speak(PRONUNCIATION_DRILLS[pronIndex].phrase);
});

let pronSessionHandled = false;

document.getElementById("pronRecord").addEventListener("click", async () => {
  const btn = document.getElementById("pronRecord");
  const liveBars = document.getElementById("pronLiveBars");
  const listeningLabel = document.getElementById("pronListeningLabel");
  const transcriptBox = document.getElementById("pronTranscript");
  const resultBox = document.getElementById("pronResult");
  const offlineNote = document.getElementById("pronOfflineNote");
  const wordStrip = document.getElementById("pronWordStrip");
  const playback = document.getElementById("pronPlayback");
  const target = PRONUNCIATION_DRILLS[pronIndex].phrase;

  if (SpeechEngine.currentMode() === "offline") {
    if (!pronListening) {
      pronListening = true;
      resultBox.innerHTML = "";
      offlineNote.style.display = "none";
      await recordOfflineToggle({ toggleBtn: btn, playbackEl: playback, offlineNoteEl: offlineNote, listeningLabelEl: listeningLabel });
      btn.textContent = "🎙 Say it";
      pronListening = false;
      Progress.addWord();
    }
    return;
  }

  // ---- Online: continuous, real-time recognition ----
  if (!pronListening) {
    pronListening = true;
    pronSessionHandled = false;
    btn.textContent = "⏹ Stop";
    btn.classList.add("recording");
    liveBars.style.display = "flex";
    listeningLabel.style.display = "flex";
    resultBox.innerHTML = "";
    offlineNote.style.display = "none";
    wordStrip.style.display = "flex";
    renderWordStrip(wordStrip, liveWordMatch(target, ""));
    transcriptBox.textContent = "…";
    transcriptBox.classList.add("filled");

    pronController = SpeechEngine.startContinuousRecognition({
      onUpdate: (textSoFar) => {
        transcriptBox.textContent = textSoFar || "…";
        renderWordStrip(wordStrip, liveWordMatch(target, textSoFar));
      },
    });

    // Handles the browser auto-stopping recognition on its own (e.g. after
    // a long silence), which can happen even with continuous=true.
    pronController.promise.then((finalText) => {
      if (pronListening) { pronListening = false; finishPronListening(finalText); }
    });
  } else {
    // User tapped Stop deliberately.
    pronListening = false;
    pronController.stop();
    const finalText = await pronController.promise;
    finishPronListening(finalText);
  }
});

function finishPronListening(finalText) {
  if (pronSessionHandled) return;
  pronSessionHandled = true;
  const btn = document.getElementById("pronRecord");
  const liveBars = document.getElementById("pronLiveBars");
  const listeningLabel = document.getElementById("pronListeningLabel");
  const transcriptBox = document.getElementById("pronTranscript");
  const resultBox = document.getElementById("pronResult");
  const target = PRONUNCIATION_DRILLS[pronIndex].phrase;

  btn.textContent = "🎙 Say it";
  btn.classList.remove("recording");
  liveBars.style.display = "none";
  listeningLabel.style.display = "none";

  const text = finalText || "(nothing heard)";
  transcriptBox.textContent = text;
  const score = textSimilarity(text, target);
  const pct = Math.round(score * 100);
  const badge = document.createElement("span");
  badge.className = "score-badge " + (pct >= 60 ? "good" : "needs-work");
  badge.textContent = pct >= 60 ? `Match ${pct}%  ·  nice` : `Match ${pct}%  ·  try again`;
  resultBox.innerHTML = "";
  resultBox.appendChild(badge);
  Progress.addWord();
}

document.getElementById("pronNext").addEventListener("click", () => {
  pronIndex = (pronIndex + 1) % PRONUNCIATION_DRILLS.length;
  loadPronDrill();
  Progress.touchSession();
});

// ============================================================
// ROLEPLAY
// ============================================================
let currentScenario = null;
let rpLineIndex = 0;
let rpListening = false;
let rpController = null;

function renderScenarioList() {
  const list = document.getElementById("scenarioList");
  list.innerHTML = "";
  SCENARIOS.forEach((sc) => {
    const btn = document.createElement("button");
    btn.className = "practice-card";
    btn.innerHTML = `<span class="tag">${sc.lines.length} lines</span><h3>${sc.title}</h3><p>${sc.description}</p>`;
    btn.addEventListener("click", () => startScenario(sc));
    list.appendChild(btn);
  });
}

function startScenario(sc) {
  currentScenario = sc;
  rpLineIndex = 0;
  document.getElementById("scenarioTitle").textContent = sc.title;
  document.getElementById("dialogueLog").innerHTML = "";
  document.getElementById("rpTranscript").style.display = "none";
  document.getElementById("rpPlayback").style.display = "none";
  document.getElementById("rpOfflineNote").style.display = "none";
  document.getElementById("rpKeywordChips").style.display = "none";
  goTo("roleplay-session");
  advanceRoleplay();
}

function addBubble(who, text) {
  const log = document.getElementById("dialogueLog");
  const div = document.createElement("div");
  div.className = "bubble " + who;
  div.innerHTML = `<span class="who">${who === "app" ? "Them" : "You"}</span>${text}`;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function advanceRoleplay() {
  const listenBtn = document.getElementById("rpListen");
  const recordBtn = document.getElementById("rpRecord");
  const nextBtn = document.getElementById("rpNext");
  const transcriptBox = document.getElementById("rpTranscript");
  const chips = document.getElementById("rpKeywordChips");
  transcriptBox.style.display = "none";
  document.getElementById("rpPlayback").style.display = "none";
  document.getElementById("rpOfflineNote").style.display = "none";
  chips.style.display = "none";
  recordBtn.textContent = "🎙 Respond";

  if (rpLineIndex >= currentScenario.lines.length) {
    listenBtn.style.display = "none";
    recordBtn.style.display = "none";
    nextBtn.style.display = "inline-flex";
    nextBtn.textContent = "Finish roleplay ✓";
    nextBtn.onclick = () => {
      Progress.addScenario();
      Progress.touchSession();
      goTo("roleplay");
    };
    return;
  }

  const line = currentScenario.lines[rpLineIndex];
  if (line.speaker === "app") {
    addBubble("app", line.text);
    listenBtn.style.display = "inline-flex";
    recordBtn.style.display = "none";
    nextBtn.style.display = "inline-flex";
    nextBtn.textContent = "Continue →";
    listenBtn.onclick = () => SpeechEngine.speak(line.text);
    SpeechEngine.speak(line.text);
    nextBtn.onclick = () => { rpLineIndex++; advanceRoleplay(); };
  } else {
    addBubble("user", `<em>${line.prompt}</em>`);
    if (line.keywords && line.keywords.length) {
      chips.style.display = "flex";
      renderKeywordChips(chips, line.keywords, "");
    }
    listenBtn.style.display = "none";
    nextBtn.style.display = "none";
    recordBtn.style.display = "inline-flex";
    recordBtn.onclick = () => handleRoleplayRecord(line);
  }
}

async function handleRoleplayRecord(line) {
  const recordBtn = document.getElementById("rpRecord");
  const transcriptBox = document.getElementById("rpTranscript");
  const nextBtn = document.getElementById("rpNext");
  const chips = document.getElementById("rpKeywordChips");
  const listeningLabel = document.getElementById("rpListeningLabel");
  const offlineNote = document.getElementById("rpOfflineNote");
  const playback = document.getElementById("rpPlayback");

  if (SpeechEngine.currentMode() === "offline") {
    if (rpListening) return;
    rpListening = true;
    recordBtn.classList.add("recording");
    await recordOfflineToggle({ toggleBtn: recordBtn, playbackEl: playback, offlineNoteEl: offlineNote, listeningLabelEl: listeningLabel });
    addBubble("user", "(recorded — offline mode)");
    recordBtn.classList.remove("recording");
    recordBtn.style.display = "none";
    nextBtn.style.display = "inline-flex";
    nextBtn.textContent = "Continue →";
    nextBtn.onclick = () => { rpLineIndex++; advanceRoleplay(); };
    rpListening = false;
    return;
  }

  if (!rpListening) {
    rpListening = true;
    recordBtn.textContent = "⏹ Stop";
    recordBtn.classList.add("recording");
    listeningLabel.style.display = "flex";
    transcriptBox.style.display = "block";
    transcriptBox.textContent = "…";

    rpController = SpeechEngine.startContinuousRecognition({
      onUpdate: (textSoFar) => {
        transcriptBox.textContent = textSoFar || "…";
        if (line.keywords) renderKeywordChips(chips, line.keywords, textSoFar);
      },
    });

    rpController.promise.then((finalText) => {
      if (rpListening) finishRoleplayListening(line, finalText);
    });
  } else {
    rpListening = false;
    rpController.stop();
    const finalText = await rpController.promise;
    finishRoleplayListening(line, finalText);
  }
}

function finishRoleplayListening(line, finalText) {
  rpListening = false;
  const recordBtn = document.getElementById("rpRecord");
  const nextBtn = document.getElementById("rpNext");
  const listeningLabel = document.getElementById("rpListeningLabel");
  recordBtn.classList.remove("recording");
  listeningLabel.style.display = "none";

  const text = finalText || "(nothing heard)";
  addBubble("user", text);
  recordBtn.style.display = "none";
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = "Continue →";
  nextBtn.onclick = () => { rpLineIndex++; advanceRoleplay(); };
}

// ============================================================
// VOCABULARY
// ============================================================
let currentVocabSet = null;
let vocabIndex = 0;
let vocabListening = false;
let vocabController = null;

function renderVocabSetList() {
  const list = document.getElementById("vocabSetList");
  list.innerHTML = "";
  VOCAB_SETS.forEach((set) => {
    const btn = document.createElement("button");
    btn.className = "vocab-set-btn";
    btn.innerHTML = `${set.title} <span class="count">${set.words.length} words</span>`;
    btn.addEventListener("click", () => startVocabSet(set));
    list.appendChild(btn);
  });
}

function startVocabSet(set) {
  currentVocabSet = set;
  vocabIndex = 0;
  document.getElementById("vocabSetTitle").textContent = set.title;
  goTo("vocabulary-practice");
  loadVocabWord();
}

function loadVocabWord() {
  const w = currentVocabSet.words[vocabIndex];
  document.getElementById("vocabWord").textContent = w.word;
  document.getElementById("vocabMeaning").textContent = w.meaning;
  document.getElementById("vocabExample").textContent = `"${w.example}"`;
  document.getElementById("vocabTranscript").textContent = "Speak a sentence using this word.";
  document.getElementById("vocabTranscript").classList.remove("filled");
  document.getElementById("vocabResult").innerHTML = "";
  document.getElementById("vocabPlayback").style.display = "none";
  document.getElementById("vocabOfflineNote").style.display = "none";
  document.getElementById("vocabRecord").textContent = "🎙 Speak your sentence";
  const chips = document.getElementById("vocabKeywordChips");
  chips.style.display = "flex";
  renderKeywordChips(chips, [w.word.split(" ")[0]], "");
  document.getElementById("vocabProgress").style.width =
    Math.round((vocabIndex / currentVocabSet.words.length) * 100) + "%";
}

document.getElementById("vocabListen").addEventListener("click", () => {
  const w = currentVocabSet.words[vocabIndex];
  SpeechEngine.speak(w.example);
});

document.getElementById("vocabRecord").addEventListener("click", async () => {
  const btn = document.getElementById("vocabRecord");
  const transcriptBox = document.getElementById("vocabTranscript");
  const resultBox = document.getElementById("vocabResult");
  const chips = document.getElementById("vocabKeywordChips");
  const listeningLabel = document.getElementById("vocabListeningLabel");
  const offlineNote = document.getElementById("vocabOfflineNote");
  const playback = document.getElementById("vocabPlayback");
  const w = currentVocabSet.words[vocabIndex];
  const keyTerm = w.word.split(" ")[0];

  if (SpeechEngine.currentMode() === "offline") {
    if (vocabListening) return;
    vocabListening = true;
    btn.classList.add("recording");
    resultBox.innerHTML = "";
    await recordOfflineToggle({ toggleBtn: btn, playbackEl: playback, offlineNoteEl: offlineNote, listeningLabelEl: listeningLabel });
    btn.classList.remove("recording");
    Progress.addWord();
    vocabListening = false;
    return;
  }

  if (!vocabListening) {
    vocabListening = true;
    btn.textContent = "⏹ Stop";
    btn.classList.add("recording");
    listeningLabel.style.display = "flex";
    resultBox.innerHTML = "";
    transcriptBox.textContent = "…";
    transcriptBox.classList.add("filled");

    vocabController = SpeechEngine.startContinuousRecognition({
      onUpdate: (textSoFar) => {
        transcriptBox.textContent = textSoFar || "…";
        renderKeywordChips(chips, [keyTerm], textSoFar);
      },
    });

    vocabController.promise.then((finalText) => {
      if (vocabListening) finishVocabListening(finalText, keyTerm);
    });
  } else {
    vocabListening = false;
    vocabController.stop();
    const finalText = await vocabController.promise;
    finishVocabListening(finalText, keyTerm);
  }
});

function finishVocabListening(finalText, keyTerm) {
  vocabListening = false;
  const btn = document.getElementById("vocabRecord");
  const transcriptBox = document.getElementById("vocabTranscript");
  const resultBox = document.getElementById("vocabResult");
  const listeningLabel = document.getElementById("vocabListeningLabel");
  btn.textContent = "🎙 Speak your sentence";
  btn.classList.remove("recording");
  listeningLabel.style.display = "none";

  const text = finalText || "(nothing heard)";
  transcriptBox.textContent = text;
  const usedWord = text.toLowerCase().includes(keyTerm.toLowerCase());
  const badge = document.createElement("span");
  badge.className = "score-badge " + (usedWord ? "good" : "needs-work");
  badge.textContent = usedWord ? `Used "${keyTerm}" ✓` : `Didn't catch "${keyTerm}" — try again`;
  resultBox.innerHTML = "";
  resultBox.appendChild(badge);
  Progress.addWord();
}

document.getElementById("vocabNext").addEventListener("click", () => {
  vocabIndex = (vocabIndex + 1) % currentVocabSet.words.length;
  loadVocabWord();
  Progress.touchSession();
});

// ============================================================
// PROGRESS SCREEN
// ============================================================
function renderProgress() {
  const d = Progress.load();
  document.getElementById("statSessions").textContent = d.sessions;
  document.getElementById("statWords").textContent = d.wordsPracticed;
  document.getElementById("statStreak").textContent = d.streak;
  document.getElementById("statScenarios").textContent = d.scenariosDone;
}

document.querySelectorAll('[data-nav="progress"]').forEach((el) => {
  el.addEventListener("click", renderProgress);
});

// ============================================================
// INIT
// ============================================================
loadPronDrill();
renderScenarioList();
renderVocabSetList();
renderProgress();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
