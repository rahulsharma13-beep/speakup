// ============================================================
// SpeakUp — content data
// Vocabulary, pronunciation drills, and roleplay scenarios
// aimed at working professionals.
// ============================================================

const VOCAB_SETS = [
  {
    id: "meetings",
    title: "Meetings",
    words: [
      { word: "agenda", meaning: "a list of topics to discuss", example: "Let's stick to the agenda for today's call." },
      { word: "action item", meaning: "a task assigned after a discussion", example: "The action item is to send the report by Friday." },
      { word: "circle back", meaning: "to return to a topic later", example: "Let's circle back to this after lunch." },
      { word: "touch base", meaning: "to make brief contact or check in", example: "Can we touch base tomorrow morning?" },
      { word: "bandwidth", meaning: "capacity or available time", example: "I don't have the bandwidth to take this on right now." },
      { word: "take the lead", meaning: "to be responsible for driving something", example: "She'll take the lead on the client presentation." },
      { word: "table this", meaning: "to postpone discussion of a topic", example: "Let's table this until next week's meeting." },
      { word: "get the ball rolling", meaning: "to start something moving", example: "Let's get the ball rolling on the new project." },
      { word: "on the agenda", meaning: "planned to be discussed", example: "Budget review is next on the agenda." },
      { word: "align on", meaning: "to reach shared understanding", example: "We need to align on the launch date first." },
    ],
  },
  {
    id: "negotiation",
    title: "Negotiation",
    words: [
      { word: "leverage", meaning: "advantage used to gain something", example: "Our early delivery record gives us leverage in this deal." },
      { word: "concession", meaning: "something given up to reach agreement", example: "We can offer a small concession on the price." },
      { word: "counteroffer", meaning: "an alternative offer made in response", example: "They came back with a counteroffer." },
      { word: "walk away", meaning: "to end talks without agreeing", example: "We're prepared to walk away if the terms aren't fair." },
      { word: "middle ground", meaning: "a compromise position", example: "Let's find some middle ground on the timeline." },
      { word: "non-negotiable", meaning: "something that cannot be changed", example: "The delivery date is non-negotiable." },
      { word: "sweeten the deal", meaning: "to make an offer more attractive", example: "We can sweeten the deal with free shipping." },
      { word: "deal-breaker", meaning: "a condition that would end negotiations", example: "A delay past March is a deal-breaker for us." },
      { word: "hold firm", meaning: "to not change your position", example: "Let's hold firm on the payment terms." },
      { word: "meet halfway", meaning: "to compromise equally", example: "Can we meet halfway on the price?" },
    ],
  },
  {
    id: "presentations",
    title: "Presentations",
    words: [
      { word: "to sum up", meaning: "used to introduce a conclusion", example: "To sum up, our revenue grew 12% this quarter." },
      { word: "key takeaway", meaning: "the most important point", example: "The key takeaway is that costs are down." },
      { word: "walk you through", meaning: "to explain step by step", example: "Let me walk you through the numbers." },
      { word: "on track", meaning: "progressing as planned", example: "The project is on track for a March launch." },
      { word: "in a nutshell", meaning: "briefly stated", example: "In a nutshell, we need more time and budget." },
      { word: "moving forward", meaning: "from now on", example: "Moving forward, we'll report weekly instead of monthly." },
      { word: "drill down into", meaning: "to examine in more detail", example: "Let's drill down into the regional numbers." },
      { word: "at a high level", meaning: "in general terms, without detail", example: "At a high level, the plan has three phases." },
      { word: "bring to the table", meaning: "to contribute something valuable", example: "Our team brings strong data skills to the table." },
      { word: "the bottom line", meaning: "the essential conclusion", example: "The bottom line is we need two more weeks." },
    ],
  },
  {
    id: "everyday-office",
    title: "Everyday Office Talk",
    words: [
      { word: "swamped", meaning: "very busy", example: "I'm swamped this week, can we push the call?" },
      { word: "loop in", meaning: "to include someone in communication", example: "Please loop in the finance team on this email." },
      { word: "heads up", meaning: "advance notice", example: "Just a heads up, the client call moved to 4pm." },
      { word: "on the same page", meaning: "in agreement or aligned understanding", example: "Let's make sure we're on the same page before the call." },
      { word: "run it by", meaning: "to check something with someone", example: "I'll run it by my manager and get back to you." },
      { word: "wrap up", meaning: "to finish something", example: "Let's wrap up the meeting in five minutes." },
      { word: "keep me posted", meaning: "please keep giving me updates", example: "Keep me posted on how the client responds." },
      { word: "drop the ball", meaning: "to fail to do something expected", example: "We dropped the ball on the follow-up email." },
      { word: "cut corners", meaning: "to do something poorly to save time/money", example: "We can't cut corners on quality testing." },
      { word: "pull an all-nighter", meaning: "to work through the whole night", example: "The team pulled an all-nighter before the launch." },
    ],
  },
  {
    id: "remote-calls",
    title: "Remote & Video Calls",
    words: [
      { word: "can you hear me okay", meaning: "checking audio at the start of a call", example: "Can you hear me okay? Your audio was cutting out earlier." },
      { word: "you're on mute", meaning: "telling someone their mic isn't working", example: "Sorry, you're on mute — could you unmute?" },
      { word: "share my screen", meaning: "to display your screen to others", example: "Let me share my screen and walk you through the deck." },
      { word: "drop off", meaning: "to lose connection or leave a call", example: "Sorry, I dropped off for a second — can you repeat that?" },
      { word: "async", meaning: "not happening in real time", example: "Let's take this discussion async over email." },
      { word: "put a pin in it", meaning: "to pause a topic for later", example: "Let's put a pin in it and discuss after the call." },
      { word: "send a calendar invite", meaning: "to schedule a meeting formally", example: "I'll send a calendar invite for Thursday at 10." },
      { word: "join a few minutes late", meaning: "polite way to say you'll be late", example: "I might join a few minutes late, starting without me is fine." },
    ],
  },
  {
    id: "difficult-conversations",
    title: "Difficult Conversations",
    words: [
      { word: "I hear what you're saying", meaning: "acknowledging someone before disagreeing", example: "I hear what you're saying, but I see it a bit differently." },
      { word: "with all due respect", meaning: "a polite way to introduce disagreement", example: "With all due respect, I think the timeline is too tight." },
      { word: "let's take a step back", meaning: "to pause and reconsider the bigger picture", example: "Let's take a step back and look at the whole plan." },
      { word: "I want to be direct", meaning: "signalling honest, straightforward feedback", example: "I want to be direct — this report needs more work." },
      { word: "that's fair", meaning: "acknowledging a valid point", example: "That's fair, I hadn't thought about it that way." },
      { word: "where I'm coming from", meaning: "explaining your reasoning or perspective", example: "Let me explain where I'm coming from on this." },
      { word: "manage expectations", meaning: "to make sure someone's expectations are realistic", example: "We should manage expectations about the delivery date." },
      { word: "constructive feedback", meaning: "criticism meant to help improve", example: "I'd like to give you some constructive feedback on the draft." },
    ],
  },
  {
    id: "networking",
    title: "Networking & Small Talk",
    words: [
      { word: "what brings you here", meaning: "asking why someone is at an event", example: "So, what brings you to this conference?" },
      { word: "keep in touch", meaning: "to stay in contact after meeting", example: "Great talking to you — let's keep in touch." },
      { word: "pick your brain", meaning: "to ask someone for their expert opinion", example: "Could I pick your brain about the industry trends?" },
      { word: "small world", meaning: "expressing surprise at a coincidence", example: "You worked at the same company? Small world!" },
      { word: "exchange contacts", meaning: "to share phone numbers or emails", example: "Let's exchange contacts before you head out." },
      { word: "catch up", meaning: "to talk after not seeing someone for a while", example: "We should catch up properly over coffee sometime." },
      { word: "elevator pitch", meaning: "a short summary of what you do", example: "Give me your elevator pitch — what does your company do?" },
      { word: "break the ice", meaning: "to start a conversation comfortably", example: "He told a joke to break the ice at the meeting." },
    ],
  },
  {
    id: "idioms",
    title: "Idioms & Expressions",
    words: [
      { word: "hit the ground running", meaning: "to start something with full energy immediately", example: "The new hire hit the ground running on day one." },
      { word: "the elephant in the room", meaning: "an obvious issue nobody wants to mention", example: "Let's address the elephant in the room: the budget cut." },
      { word: "back to square one", meaning: "starting over from the beginning", example: "The client rejected the design, so we're back to square one." },
      { word: "on the same wavelength", meaning: "thinking similarly or understanding each other well", example: "We're on the same wavelength about the project scope." },
      { word: "raise the bar", meaning: "to set a higher standard", example: "Their new product really raises the bar for the industry." },
      { word: "read between the lines", meaning: "to understand an implied meaning", example: "Reading between the lines, I think they want a discount." },
      { word: "in the loop", meaning: "informed and included in updates", example: "Please keep me in the loop on this account." },
      { word: "think outside the box", meaning: "to think creatively, beyond usual methods", example: "We need to think outside the box for this campaign." },
    ],
  },
];

const PRONUNCIATION_DRILLS = [
  { phrase: "Thursday", note: "th sound — tongue lightly between teeth, not a hard 't'.", category: "TH sounds" },
  { phrase: "I think this is worth it.", note: "two different 'th' sounds — think (soft) vs this (voiced).", category: "TH sounds" },
  { phrase: "authentic feedback", note: "'th' in authentic, not 'ath-en-tic'.", category: "TH sounds" },
  { phrase: "Let's think this through together.", note: "three 'th' words in a row — slow down, don't skip any.", category: "TH sounds" },

  { phrase: "world-wide collaboration", note: "watch the 'w' vs 'v' — lips rounded for w, teeth-on-lip for v.", category: "V and W" },
  { phrase: "vulnerable", note: "top teeth touch bottom lip for 'v', not 'w'.", category: "V and W" },
  { phrase: "We value your input.", note: "we (w) vs value (v) — don't let them blend.", category: "V and W" },
  { phrase: "very well received", note: "'v' twice, 'w' once — keep them distinct.", category: "V and W" },

  { phrase: "specifically", note: "stress on the second syllable: spe-CI-fi-cally.", category: "Word stress" },
  { phrase: "comfortable", note: "often shortened in speech to 'comf-ter-ble'.", category: "Word stress" },
  { phrase: "entrepreneur", note: "French-origin stress: on-tre-pre-NUR.", category: "Word stress" },
  { phrase: "particularly", note: "four syllables: par-TIC-u-lar-ly, easy to blur.", category: "Word stress" },
  { phrase: "opportunity", note: "five syllables, stress on -TUN-.", category: "Word stress" },
  { phrase: "necessary", note: "stress on the first syllable: NE-cess-ary, not ne-CESS-ary.", category: "Word stress" },
  { phrase: "considerable", note: "stress on -SID-, four syllables total.", category: "Word stress" },
  { phrase: "photographer", note: "stress moves from 'photograph' — pho-TOG-ra-pher.", category: "Word stress" },

  { phrase: "I would really appreciate that.", note: "link 'would' and 'really' smoothly, no hard stop.", category: "Linking and rhythm" },
  { phrase: "Could you clarify the deadline?", note: "soft 'd' sounds, don't over-pronounce each word.", category: "Linking and rhythm" },
  { phrase: "Let's schedule a follow-up.", note: "smooth linking between 'schedule' and 'a'.", category: "Linking and rhythm" },
  { phrase: "I'll get back to you by tomorrow.", note: "contractions should sound natural, not word-by-word.", category: "Linking and rhythm" },
  { phrase: "As soon as possible", note: "often said quickly as 'uh-soon-uz-possible' — practice the fast version too.", category: "Linking and rhythm" },
  { phrase: "What do you think about it?", note: "'do you' often blends to 'd'ya' in fast natural speech.", category: "Linking and rhythm" },
  { phrase: "Thanks a lot for your help.", note: "'thanks a' links together, no pause.", category: "Linking and rhythm" },

  { phrase: "Could you repeat that, please?", note: "rising intonation at the end, polite tone.", category: "Intonation" },
  { phrase: "Would that work for you?", note: "gentle rise at the end signals a genuine question, not a demand.", category: "Intonation" },
  { phrase: "Do you have a moment to talk?", note: "keep it light and rising, not flat or abrupt.", category: "Intonation" },
  { phrase: "Is there anything else I should know?", note: "rising pitch on 'know' at the end.", category: "Intonation" },

  { phrase: "I'll circle back to you by end of day.", note: "practice at natural speed, then slow down for clarity.", category: "Workplace sentences" },
  { phrase: "Let's align on next steps before we close the call.", note: "watch stress on 'align' and 'next steps'.", category: "Workplace sentences" },
  { phrase: "I want to make sure we're on the same page.", note: "'on the same page' should flow as one phrase.", category: "Workplace sentences" },
  { phrase: "Can we push the deadline by a couple of days?", note: "'couple of' often reduces to 'cup-pluh'.", category: "Workplace sentences" },
  { phrase: "That's a fair point, let me think about it.", note: "pause naturally after 'fair point', not mid-word.", category: "Workplace sentences" },
  { phrase: "I appreciate your patience while we sort this out.", note: "four-syllable 'appreciate' — a-PRE-shi-ate.", category: "Workplace sentences" },
  { phrase: "Let's touch base again next week.", note: "'touch base' as one smooth chunk.", category: "Workplace sentences" },
  { phrase: "I'd like to walk you through the proposal.", note: "'walk you through' links closely together.", category: "Workplace sentences" },

  { phrase: "a thirteen percent increase", note: "thirteen vs thirty — stress the second syllable for '-teen'.", category: "Numbers" },
  { phrase: "roughly two hundred and fifty units", note: "'and' is often reduced to 'n' in fast speech.", category: "Numbers" },
  { phrase: "by the third quarter of this year", note: "'third quarter' — don't drop the 'r' sounds.", category: "Numbers" },
  { phrase: "somewhere around eighty percent", note: "eighty vs eighteen — same stress trap as thirteen/thirty.", category: "Numbers" },
];

const SCENARIOS = [
  {
    id: "job-interview",
    title: "Job Interview",
    description: "Practice answering common interview questions with confidence.",
    lines: [
      { speaker: "app", text: "Good morning. Thanks for coming in. Can you tell me a little about yourself?" },
      { speaker: "user", prompt: "Introduce yourself and your professional background.", keywords: ["experience", "years", "work", "background"] },
      { speaker: "app", text: "That's great. What would you say is your biggest strength?" },
      { speaker: "user", prompt: "Describe one strength with a short example.", keywords: ["strength", "good at", "skilled"] },
      { speaker: "app", text: "And where do you see yourself in five years?" },
      { speaker: "user", prompt: "Talk about your career goals.", keywords: ["five years", "goal", "grow", "future"] },
      { speaker: "app", text: "Do you have any questions for me?" },
      { speaker: "user", prompt: "Ask a thoughtful question about the role or team.", keywords: ["question", "team", "role"] },
    ],
  },
  {
    id: "client-call",
    title: "Client Call",
    description: "Handle a client update call, including a mild concern.",
    lines: [
      { speaker: "app", text: "Hi, thanks for joining. Can you give me a quick status update on the project?" },
      { speaker: "user", prompt: "Summarize progress in 2-3 sentences.", keywords: ["progress", "on track", "completed", "status"] },
      { speaker: "app", text: "I noticed the delivery is a few days behind schedule. Can you explain why?" },
      { speaker: "user", prompt: "Explain the delay calmly and professionally.", keywords: ["delay", "reason", "because", "resource"] },
      { speaker: "app", text: "Okay. What's your plan to get us back on track?" },
      { speaker: "user", prompt: "Propose a concrete plan or new timeline.", keywords: ["plan", "by", "will", "timeline"] },
      { speaker: "app", text: "Sounds reasonable. Let's follow up next week." },
    ],
  },
  {
    id: "team-meeting",
    title: "Team Meeting",
    description: "Contribute an update and respond to a disagreement.",
    lines: [
      { speaker: "app", text: "Let's go around the room. What's your update this week?" },
      { speaker: "user", prompt: "Give a short update on your work this week.", keywords: ["this week", "finished", "working on"] },
      { speaker: "app", text: "I actually think we should prioritize the other feature first. What do you think?" },
      { speaker: "user", prompt: "Respectfully share your own opinion, even if it differs.", keywords: ["think", "agree", "disagree", "however"] },
      { speaker: "app", text: "Fair point. Let's put it to a vote in the next meeting." },
    ],
  },
  {
    id: "negotiation-call",
    title: "Price Negotiation",
    description: "Practice holding your position while staying polite.",
    lines: [
      { speaker: "app", text: "We'd like a 20% discount given the volume of this order." },
      { speaker: "user", prompt: "Respond without immediately agreeing to the full discount.", keywords: ["understand", "however", "unfortunately", "can offer"] },
      { speaker: "app", text: "What can you offer instead?" },
      { speaker: "user", prompt: "Propose a smaller concession or alternative.", keywords: ["offer", "instead", "10%", "alternative"] },
      { speaker: "app", text: "That could work. Let's confirm it in writing." },
    ],
  },
  {
    id: "performance-review",
    title: "Performance Review",
    description: "Talk through your achievements and take feedback well.",
    lines: [
      { speaker: "app", text: "Let's start with your own reflection — how do you think this quarter went?" },
      { speaker: "user", prompt: "Give an honest self-assessment with one concrete example.", keywords: ["achieved", "completed", "improved", "this quarter"] },
      { speaker: "app", text: "One area I'd like you to work on is communicating blockers earlier." },
      { speaker: "user", prompt: "Respond openly to the feedback without getting defensive.", keywords: ["understand", "agree", "will work on", "thank you"] },
      { speaker: "app", text: "What support do you need from me to grow in that area?" },
      { speaker: "user", prompt: "Ask for something specific and useful.", keywords: ["support", "help", "would like", "training"] },
      { speaker: "app", text: "Sounds good, let's check in on this next month." },
    ],
  },
  {
    id: "remote-standup",
    title: "Remote Standup",
    description: "A quick daily video-call update with a connectivity hiccup.",
    lines: [
      { speaker: "app", text: "Morning! Can you hear me okay? Let's start — what did you work on yesterday?" },
      { speaker: "user", prompt: "Give a short update on yesterday's work.", keywords: ["yesterday", "finished", "worked on"] },
      { speaker: "app", text: "Sorry, you cut out for a second — could you repeat the last part?" },
      { speaker: "user", prompt: "Politely repeat what you just said.", keywords: ["sorry", "said", "again", "repeat"] },
      { speaker: "app", text: "Got it. And what's blocking you today, if anything?" },
      { speaker: "user", prompt: "Mention a blocker or say there isn't one.", keywords: ["blocker", "waiting on", "no blockers", "need"] },
      { speaker: "app", text: "Okay, noted. Let's move to the next person." },
    ],
  },
  {
    id: "networking-event",
    title: "Networking Event",
    description: "Small talk and a natural elevator pitch at an industry event.",
    lines: [
      { speaker: "app", text: "Hi, I don't think we've met — what brings you to this event?" },
      { speaker: "user", prompt: "Introduce yourself briefly and say why you're there.", keywords: ["I'm", "here for", "work in", "hoping to"] },
      { speaker: "app", text: "Interesting — what does your company actually do?" },
      { speaker: "user", prompt: "Give a short, clear elevator pitch.", keywords: ["we help", "our company", "we build", "we work with"] },
      { speaker: "app", text: "That sounds useful. Would you like to exchange contacts?" },
      { speaker: "user", prompt: "Agree and suggest a way to follow up.", keywords: ["sure", "let's", "email", "connect"] },
    ],
  },
  {
    id: "handling-complaint",
    title: "Handling a Complaint",
    description: "Stay calm and professional when a customer is frustrated.",
    lines: [
      { speaker: "app", text: "This is the second time my order has arrived late. I'm really frustrated." },
      { speaker: "user", prompt: "Acknowledge the frustration sincerely before explaining anything.", keywords: ["sorry", "understand", "apologize", "frustrating"] },
      { speaker: "app", text: "So what are you going to do about it?" },
      { speaker: "user", prompt: "Offer a concrete resolution or next step.", keywords: ["will", "refund", "replace", "resolve"] },
      { speaker: "app", text: "Alright, I'll give it one more chance." },
      { speaker: "user", prompt: "Thank them and confirm what happens next.", keywords: ["thank you", "confirm", "will make sure", "follow up"] },
    ],
  },
  {
    id: "asking-for-raise",
    title: "Asking for a Raise",
    description: "Make your case for a raise clearly and confidently.",
    lines: [
      { speaker: "app", text: "You wanted to talk — what's on your mind?" },
      { speaker: "user", prompt: "State clearly that you'd like to discuss your compensation.", keywords: ["salary", "raise", "compensation", "discuss"] },
      { speaker: "app", text: "Okay, tell me why you think that's deserved right now." },
      { speaker: "user", prompt: "Back it up with specific achievements or impact.", keywords: ["delivered", "led", "increased", "impact"] },
      { speaker: "app", text: "Let me think about it and get back to you next week." },
      { speaker: "user", prompt: "Respond graciously and confirm a follow-up.", keywords: ["thank you", "appreciate", "follow up", "next week"] },
    ],
  },
];

function normalizeWords(s) {
  return s.toLowerCase().replace(/[^a-z0-9\s']/g, "").split(/\s+/).filter(Boolean);
}

function textSimilarity(a, b) {
  const wa = normalizeWords(a);
  const wb = normalizeWords(b);
  if (wa.length === 0 || wb.length === 0) return 0;
  const setB = new Set(wb);
  let hits = 0;
  wa.forEach((w) => { if (setB.has(w)) hits++; });
  return hits / Math.max(wa.length, wb.length);
}

// Live word-by-word match: given a target phrase and whatever has been
// heard so far, mark each target word as matched or still pending.
// Used for real-time (while-you-speak) highlighting.
function liveWordMatch(target, spokenSoFar) {
  const targetWords = normalizeWords(target);
  const spokenWords = new Set(normalizeWords(spokenSoFar || ""));
  return targetWords.map((w) => ({ word: w, matched: spokenWords.has(w) }));
}
