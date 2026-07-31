// ============================================================
// SpeakUp — speech engine
// TTS (works offline on-device) + continuous, real-time speech
// recognition (needs network on most Android/Chrome builds) with
// live interim callbacks for word-by-word correction while
// speaking. Falls back to record + playback + self-rating when
// offline or when recognition isn't available.
// ============================================================

const SpeechEngine = (() => {
  let recognizer = null;
  let recognitionSupported = "webkitSpeechRecognition" in window || "SpeechRecognition" in window;
  let mediaRecorder = null;
  let recordedChunks = [];
  let currentStream = null;

  function isOnline() {
    return navigator.onLine;
  }

  // ---------- Text to speech (works offline once voices are loaded) ----------
  function speak(text, { rate = 0.95 } = {}) {
    return new Promise((resolve) => {
      if (!("speechSynthesis" in window)) { resolve(false); return; }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = rate;
      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      window.speechSynthesis.speak(utter);
    });
  }

  // ---------- Online: continuous, real-time transcription ----------
  // Keeps listening (doesn't auto-stop after one pause) and calls
  // onUpdate(textSoFar) every time new words are heard, so the UI can
  // highlight matched words live, while you're still speaking.
  // Returns { stop() } — call stop() to end listening; the returned
  // promise resolves with the final accumulated transcript.
  function startContinuousRecognition({ onUpdate } = {}) {
    if (!recognitionSupported) {
      return { promise: Promise.reject(new Error("no-recognition")), stop: () => {} };
    }
    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognizer = new Ctor();
    recognizer.lang = "en-US";
    recognizer.continuous = true;
    recognizer.interimResults = true;
    recognizer.maxAlternatives = 1;

    let finalText = "";
    let settled = false;
    let resolvePromise;
    const promise = new Promise((resolve) => { resolvePromise = resolve; });

    const finish = () => {
      if (settled) return;
      settled = true;
      resolvePromise(finalText.trim());
    };

    recognizer.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += transcript + " ";
        else interim += transcript;
      }
      if (onUpdate) onUpdate((finalText + " " + interim).trim());
    };

    recognizer.onerror = (event) => {
      // "no-speech" fires often during natural pauses — ignore it and
      // keep listening rather than treating it as fatal.
      if (event.error === "no-speech" || event.error === "aborted") return;
      finish();
    };
    recognizer.onend = () => {
      // Some browsers stop recognition after a silence even with
      // continuous=true. If we haven't been told to stop deliberately,
      // just resolve with whatever we have — the UI can restart a new
      // attempt if needed.
      finish();
    };

    try {
      recognizer.start();
    } catch (err) {
      finish();
    }

    return {
      promise,
      stop: () => {
        try { recognizer.stop(); } catch (err) { /* already stopped */ }
      },
    };
  }

  function stopRecognition() {
    if (recognizer) {
      try { recognizer.stop(); } catch (err) { /* no-op */ }
    }
  }

  // ---------- Offline: record mic audio, play it back, self-rate ----------
  async function startRecording() {
    currentStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(currentStream);
    mediaRecorder.ondataavailable = (e) => { if (e.data.size > 0) recordedChunks.push(e.data); };
    mediaRecorder.start();
  }

  function stopRecording() {
    return new Promise((resolve) => {
      if (!mediaRecorder) { resolve(null); return; }
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        if (currentStream) currentStream.getTracks().forEach((t) => t.stop());
        resolve(url);
      };
      mediaRecorder.stop();
    });
  }

  function currentMode() {
    return isOnline() && recognitionSupported ? "online" : "offline";
  }

  return {
    isOnline,
    currentMode,
    speak,
    startContinuousRecognition,
    stopRecognition,
    startRecording,
    stopRecording,
    get recognitionSupported() { return recognitionSupported; },
  };
})();
