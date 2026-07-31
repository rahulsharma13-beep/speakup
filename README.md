# SpeakUp — English Speaking Practice (for professionals)

A self-contained HTML/PWA app, same pattern as Little World: no build step,
open `index.html` directly or convert to APK with PWABuilder.

## What it does

- **Pronunciation drills** — 40 phrases grouped by category (TH sounds, V/W,
  word stress, linking & rhythm, intonation, workplace sentences, numbers).
  Hear a phrase (TTS), tap Say it, and get **live word-by-word highlighting
  while you're still talking** — each word in the target phrase lights up
  the instant it's recognized, not after you finish. A final match score
  appears when you stop.
- **Roleplay** — 9 turn-based workplace conversations (job interview, client
  call, team meeting, negotiation, performance review, remote standup,
  networking event, handling a complaint, asking for a raise). The app
  speaks a line, you respond, and expected keywords light up live as you
  say them.
- **Vocabulary** — 8 sets, ~70 business words/phrases total (meetings,
  negotiation, presentations, everyday office talk, remote/video calls,
  difficult conversations, networking & small talk, idioms). Learn a word,
  then speak your own sentence — the target word chip highlights the moment
  you say it.
- **Progress** — sessions, streak, words practiced, roleplays completed —
  stored in `localStorage` on the device.

### How the real-time correction works

Recognition runs in **continuous mode** (`recognizer.continuous = true`)
instead of stopping after your first pause. Every time the browser reports
new interim words, the UI immediately re-checks them against the target
phrase or keyword list and repaints the highlight — so feedback appears
while you're mid-sentence, not only at the end. Tap the record button again
(or it auto-stops after a long silence) to lock in the final score.

## Online vs. offline — please read this before demoing it

This is the one important trade-off to know about, and it's a real
constraint of the Web Speech API, not a bug:

- **Text-to-speech (the app "speaking")** works fully offline once the
  device has English voices installed (Android ships with these by default).
- **Speech-to-text (grading what *you* said)** uses the browser's
  `SpeechRecognition` API, which on Chrome/Android sends audio to Google's
  servers for transcription. **It needs an internet connection.** There is
  no reliable fully-offline speech-recognition option inside a plain
  WebView/PWA without shipping a large on-device model (tens of MB, and a
  native build step) — that's a bigger project than this scaffold.

So the app runs in two modes, switched automatically based on
`navigator.onLine`:

| | Online | Offline |
|---|---|---|
| Reference audio | ✅ TTS | ✅ TTS (still works) |
| Your speech | Transcribed + auto-scored | Recorded + played back for **self-check** only |

The top-right pill always shows which mode you're in. This is an honest
fallback, not a fake "offline mode" — in offline mode there's no scoring,
just record → listen back → judge for yourself.

If real offline auto-scoring becomes a must-have later, the upgrade path is
a native Android build using Android's on-device `SpeechRecognizer` /
offline recognition service — worth doing only if you outgrow this.

## File structure

```
speakup/
├── index.html          # all screens, single page
├── css/style.css        # design system (dark "studio" theme)
├── js/
│   ├── data.js           # vocab sets, pronunciation drills, roleplay scenarios
│   ├── speech-engine.js  # TTS + recognition + offline record/playback wrapper
│   └── app.js            # navigation, progress tracking, screen logic
├── manifest.json         # PWA manifest
├── service-worker.js      # caches the app shell for offline UI
└── icons/                # generated app icons
```

## Adding your own content

- Roleplay scenarios: edit the `SCENARIOS` array in `js/data.js`.
- Vocabulary sets: edit `VOCAB_SETS`.
- Pronunciation phrases: edit `PRONUNCIATION_DRILLS`.
No other file needs to change to add more content.

## Converting to APK (same flow as Little World)

1. Host these files somewhere with HTTPS (GitHub Pages works well, or any
   static host) — PWABuilder needs a live URL, and `SpeechRecognition` /
   mic access require a secure context (HTTPS or localhost) anyway.
2. Go to [pwabuilder.com](https://www.pwabuilder.com), paste the URL.
3. PWABuilder will read `manifest.json` and detect the icons automatically.
4. Generate the Android package, download, sign, and install — same steps
   you already used for Little World.
5. **Important permission**: the generated app needs **microphone
   permission**. If PWABuilder's Android wrapper doesn't prompt for it
   automatically, add `RECORD_AUDIO` to the manifest permissions in the
   generated Android project before building the final APK.

## Known limitations to set expectations on

- Word-match "scoring" is a simple word-overlap check, not real pronunciation
  phoneme analysis — it tells you *what the recognizer heard*, not how
  correct your accent/sounds were. Good enough for confidence-building
  practice; not a certified pronunciation assessment tool.
- Recognition accuracy depends on the device's Chrome/WebView build and
  network quality.
- All progress is local to the device (no accounts, no server).
