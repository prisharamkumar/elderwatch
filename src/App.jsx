import { useEffect, useRef, useState } from "react";
import { createReply } from "./logic.js";
import {
  Bell, CalendarDays, Check, ChevronRight, CircleHelp, Clock3, Heart,
  HeartHandshake, Home, Languages, Leaf, Menu, Mic, MicOff, Send,
  Settings2, ShieldCheck, Sparkles, Sun, Volume2, X
} from "lucide-react";

const starterReminders = [
  { id: 1, time: "8:30 AM", title: "Morning medicine", detail: "After breakfast", done: true },
  { id: 2, time: "12:30 PM", title: "A glass of water", detail: "A little hydration break", done: false },
  { id: 3, time: "6:00 PM", title: "Evening walk", detail: "A gentle 10-minute stroll", done: false }
];

const translations = {
  English: {
    greeting: "Good morning,", subtitle: "A little care, one day at a time.",
    talk: "Tap to talk", talkHint: "I'm here to listen",
    checkin: "How are you feeling today?", checkinHint: "There's no right answer. I'm listening.",
    good: "Doing well", okay: "I'm okay", low: "A little low", lonely: "Feeling lonely",
    reminders: "Today's reminders", family: "Your circle of care", help: "A little help?",
    placeholder: "You can type here too…", support: "You are not alone in this."
  },
  தமிழ்: {
    greeting: "காலை வணக்கம்,", subtitle: "ஒவ்வொரு நாளும் சிறிது அக்கறை.",
    talk: "பேச தொடங்கவும்", talkHint: "நான் கேட்க தயாராக இருக்கிறேன்",
    checkin: "இன்று எப்படி உணர்கிறீர்கள்?", checkinHint: "மெதுவாக சொல்லுங்கள். நான் கேட்கிறேன்.",
    good: "நன்றாக இருக்கிறேன்", okay: "பரவாயில்லை", low: "சற்று சோர்வாக", lonely: "தனிமையாக",
    reminders: "இன்றைய நினைவூட்டல்கள்", family: "உங்கள் அன்பானவர்கள்", help: "சிறிய உதவி வேண்டுமா?",
    placeholder: "இங்கே தட்டச்சு செய்யலாம்…", support: "நீங்கள் தனியாக இல்லை."
  },
  हिन्दी: {
    greeting: "सुप्रभात,", subtitle: "हर दिन, थोड़ी सी परवाह।",
    talk: "बात करने के लिए दबाएँ", talkHint: "मैं सुनने के लिए यहाँ हूँ",
    checkin: "आज आप कैसा महसूस कर रहे हैं?", checkinHint: "आराम से बताइए। मैं सुन रहा हूँ।",
    good: "अच्छा लग रहा है", okay: "ठीक हूँ", low: "थोड़ा उदास", lonely: "अकेलापन लग रहा है",
    reminders: "आज की याद दिलाने वाली बातें", family: "आपके अपने लोग", help: "क्या थोड़ी मदद चाहिए?",
    placeholder: "यहाँ लिख भी सकते हैं…", support: "आप अकेले नहीं हैं।"
  }
};

function Avatar({ initials, tone = "" }) {
  return <span className={"avatar " + tone}>{initials}</span>;
}

function SectionTitle({ eyebrow, title, action }) {
  return (
    <div className="section-heading">
      <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      {action}
    </div>
  );
}

export default function App() {
  const [language, setLanguage] = useState("English");
  const [reminders, setReminders] = useState(starterReminders);
  const [feeling, setFeeling] = useState("");
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("Hello! It’s lovely to spend a little time with you. How has your morning been?");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareCheckins, setShareCheckins] = useState(true);
  const [showSharing, setShowSharing] = useState(false);
  const recognitionRef = useRef(null);
  const t = translations[language];
  const completed = reminders.filter((item) => item.done).length;
  const progress = Math.round((completed / reminders.length) * 100);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => () => {
    if (recognitionRef.current) recognitionRef.current.stop();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      setToast("Spoken replies aren't available here. You can still read the message.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "தமிழ்" ? "ta-IN" : language === "हिन्दी" ? "hi-IN" : "en-IN";
      utterance.rate = 0.88;
      utterance.onerror = () => setToast("Spoken playback stopped or isn't available. You can still read the message.");
      window.speechSynthesis.speak(utterance);
    } catch {
      setToast("Spoken playback isn't available here. You can still read the message.");
    }
  }

  function respondTo(text) {
    const answer = createReply(text, language);
    setReply(answer);
    setTranscript(text);
    speak(answer);
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setToast("Voice input isn't supported in this browser. Please type below or try Chrome.");
      return;
    }
    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === "தமிழ்" ? "ta-IN" : language === "हिन्दी" ? "hi-IN" : "en-IN";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (event) => {
      const words = Array.from(event.results).map((result) => result[0].transcript).join(" ");
      setTranscript(words);
      if (event.results[event.results.length - 1].isFinal) respondTo(words);
    };
    recognition.onnomatch = () => {
      setListening(false);
      setToast("I couldn't make out those words. Please try again or type a message.");
    };
    recognition.onerror = (event) => {
      setListening(false);
      const messages = {
        "not-allowed": "Microphone permission is off. You can type instead.",
        "service-not-allowed": "Voice input is blocked by this browser. You can type instead.",
        "audio-capture": "No microphone was found. Check your device or type instead.",
        "network": "The browser voice service is unavailable. Check your connection or type instead.",
        "no-speech": "I didn't hear speech. Try again when you're ready.",
        "aborted": "Voice input was stopped."
      };
      setToast(messages[event.error] || "I couldn't hear that clearly. Please try again or type a message.");
    };
    recognition.onend = () => {
      setListening(false);
      if (recognitionRef.current === recognition) recognitionRef.current = null;
    };
    try { recognition.start(); }
    catch { setListening(false); setToast("The microphone could not start. Please try again."); }
  }

  function sendMessage(event) {
    event.preventDefault();
    const value = message.trim();
    if (!value) return;
    respondTo(value);
    setMessage("");
  }

  function toggleReminder(id) {
    setReminders((items) => items.map((item) => item.id === id ? { ...item, done: !item.done } : item));
  }

  function chooseFeeling(value) {
    setFeeling(value);
    const answer = value === "Feeling lonely"
      ? "Thank you for sharing that. Would you like to call someone you love, or talk here for a little while?"
      : "Thank you for checking in with me. Let's take today one small step at a time.";
    setReply(answer);
    if (value === "Feeling lonely") setToast("Your check-in stays on this device in this prototype. No alert has been sent.");
  }

  const feelings = [
    { label: t.good, value: "Doing well", icon: "☀", tone: "sunny" },
    { label: t.okay, value: "I'm okay", icon: "☁", tone: "cloudy" },
    { label: t.low, value: "A little low", icon: "🌧", tone: "rainy" },
    { label: t.lonely, value: "Feeling lonely", icon: "♡", tone: "heart" }
  ];

  return (
    <div className="app-shell">
      <aside className={"sidebar " + (menuOpen ? "sidebar-open" : "")}>
        <a className="brand" href="#home">
          <span className="brand-mark"><HeartHandshake size={23} /></span>
          <span><strong>elderwatch</strong><small>a caring voice, every day</small></span>
        </a>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-item active" href="#home" onClick={() => setMenuOpen(false)}><Home size={18} />Home</a>
          <a className="nav-item" href="#reminders" onClick={() => setMenuOpen(false)}><CalendarDays size={18} />My reminders<span className="nav-count">{reminders.filter((item) => !item.done).length}</span></a>
          <a className="nav-item" href="#care" onClick={() => setMenuOpen(false)}><Heart size={18} />My care circle</a>
          <a className="nav-item" href="#help" onClick={() => setMenuOpen(false)}><CircleHelp size={18} />Get a little help</a>
        </nav>
        <div className="sidebar-note"><span className="note-icon"><Leaf size={18} /></span><p><strong>No rush. No pressure.</strong><br />This is your space. Take things at your own pace.</p></div>
        <div className="sidebar-bottom">
          <div className="profile-row"><Avatar initials="AM" /><span><strong>Anandhi M.</strong><small>Demo profile</small></span><button className="icon-button" aria-label="Settings" onClick={() => setToast("Settings are part of this prototype preview.")}><Settings2 size={18} /></button></div>
          <div className="privacy-line"><ShieldCheck size={14} />Your privacy matters</div>
        </div>
      </aside>

      <main className="main-content" id="home">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button>
          <div className="breadcrumb">Your space <ChevronRight size={14} /> <span>Home</span></div>
          <div className="top-actions">
            <div className="language-select"><Languages size={16} /><select aria-label="Choose language" value={language} onChange={(event) => setLanguage(event.target.value)}><option>English</option><option>தமிழ்</option><option>हिन्दी</option></select></div>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast("This is a demo notification panel. No real alerts are connected.")}><Bell size={19} /><i /></button>
          </div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div><div className="date-line"><Sun size={15} />{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</div><h1>{t.greeting} <em>Anandhi</em></h1><p>{t.subtitle}</p></div>
            <div className="weather-chip"><span className="weather-sun"><Sun size={19} /></span><span><strong>A fresh start</strong><small>One thing at a time</small></span></div>
          </section>

          <section className="hero-card" aria-label="Voice companion">
            <div className="hero-copy">
              <span className="hero-kicker"><span className="live-dot" />YOUR COMPANION IS HERE</span>
              <h2>A familiar voice.<br /><em>A little more company.</em></h2>
              <p>Talk about your day, ask a question, or simply have a chat. I'm right here with you.</p>
              <button className={"talk-button " + (listening ? "talking" : "")} onClick={startListening} aria-pressed={listening} aria-label={listening ? "Stop voice input" : "Start voice input"}>
                <span className="talk-icon">{listening ? <MicOff size={21} /> : <Mic size={21} />}</span>
                <span>{listening ? "Listening… tap to stop" : t.talk}<small>{listening ? "I'm listening to you" : t.talkHint}</small></span>
                <span className="talk-arrow"><ChevronRight size={20} /></span>
              </button>
              <div className="voice-footnote"><ShieldCheck size={14} />The microphone starts only after you tap. Browser speech services may process audio.</div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" />
              <div className="art-plant plant-left">✿</div><div className="art-plant plant-right">❋</div>
              <div className="art-person"><div className="person-hair" /><div className="person-face"><span /><span /></div><div className="person-body" /></div>
              <div className="floating-heart"><Heart size={18} fill="currentColor" /></div><div className="art-caption">A moment just for you</div>
            </div>
          </section>

          <div className="content-grid">
            <div className="primary-column">
              <section className="checkin-card">
                <div className="checkin-top"><div><span className="eyebrow">A MOMENT FOR YOU</span><h2>{t.checkin}</h2><p>{t.checkinHint}</p></div><span className="checkin-flower">✿</span></div>
                <div className="feeling-options">{feelings.map((item) => <button key={item.value} className={"feeling-option " + (feeling === item.value ? "selected" : "")} onClick={() => chooseFeeling(item.value)} aria-pressed={feeling === item.value}><span className={"feeling-icon " + item.tone}>{item.icon}</span><span>{item.label}</span>{feeling === item.value && <Check size={15} />}</button>)}</div>
                <div className="gentle-note"><Heart size={15} />{t.support}</div>
              </section>

              <section className="reminders-section" id="reminders">
                <SectionTitle eyebrow="SMALL STEPS, WELL REMEMBERED" title={t.reminders} action={<span className="progress-label">{completed} of {reminders.length} done</span>} />
                <div className="progress-track"><span style={{ width: progress + "%" }} /></div>
                <div className="reminder-list">{reminders.map((item) => <div className={"reminder-item " + (item.done ? "reminder-done" : "")} key={item.id}>
                  <button className={"reminder-check " + (item.done ? "checked" : "")} aria-label={item.done ? "Mark reminder incomplete" : "Mark reminder complete"} onClick={() => toggleReminder(item.id)}>{item.done && <Check size={15} />}</button>
                  <div className="reminder-time"><Clock3 size={14} />{item.time}</div>
                  <div className="reminder-info"><strong>{item.title}</strong><small>{item.detail}</small></div>
                  <span className={"reminder-status " + (item.done ? "status-done" : "")}>{item.done ? "Done" : "Upcoming"}</span>
                </div>)}</div>
                <p className="fine-print">A reminder is a gentle nudge, not medical advice. Always follow your care professional's instructions.</p>
              </section>
            </div>

            <div className="secondary-column">
              <section className="family-card" id="care">
                <SectionTitle eyebrow="THE PEOPLE WHO CARE" title={t.family} />
                <div className="family-people">
                  <div className="family-person"><Avatar initials="RK" tone="coral" /><span><strong>Sample contact 1</strong><small>Demo contact · not connected</small></span><span className="online-status">Demo only</span></div>
                  <div className="family-person"><Avatar initials="SK" tone="blue" /><span><strong>Sample contact 2</strong><small>Demo contact · not connected</small></span><span className="online-status">Demo only</span></div>
                </div>
                <button className="outline-action" onClick={() => setShowSharing(!showSharing)}>{showSharing ? "Hide sharing settings" : "Manage what I share"}<ChevronRight size={16} /></button>
                {showSharing && <div className="sharing-settings"><div><strong>Preview sharing preference</strong><small>Local demo toggle only. Nothing is sent.</small></div><button className={"switch " + (shareCheckins ? "switch-on" : "")} role="switch" aria-label="Preview sharing preference" aria-checked={shareCheckins} onClick={() => setShareCheckins(!shareCheckins)}><span /></button></div>}
                <div className="privacy-card"><ShieldCheck size={17} /><span>No family account is connected. This prototype sends no updates.</span></div>
              </section>

              <section className="help-card" id="help">
                <div className="help-icon"><HeartHandshake size={21} /></div><span className="eyebrow">HERE WHEN YOU NEED IT</span><h3>{t.help}</h3>
                <p>Need groceries, a ride, or help reaching someone? Just tell me what would make today easier.</p>
                <div className="help-actions">
                  <button onClick={() => respondTo("I need help with groceries")}><span>🛍️</span>Groceries<ChevronRight size={15} /></button>
                  <button onClick={() => respondTo("I need help booking a cab")}><span>🚕</span>A ride<ChevronRight size={15} /></button>
                  <button onClick={() => respondTo("I want to call my family")}><span>☎️</span>Call family<ChevronRight size={15} /></button>
                </div>
              </section>

              <section className="response-card">
                <div className="response-heading"><span className="response-avatar"><Heart size={15} fill="currentColor" /></span><span><strong>A note from ElderWatch</strong><small>Just for this moment</small></span><button className="icon-button" aria-label="Read response aloud" onClick={() => speak(reply)}><Volume2 size={17} /></button></div>
                <p aria-live="polite" aria-atomic="true">{reply}</p>{transcript && <div className="heard-text"><span>You said</span> “{transcript}”</div>}
              </section>
            </div>
          </div>

          <section className="message-bar"><span className="message-mark"><Sparkles size={18} /></span><form onSubmit={sendMessage}><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder={t.placeholder} aria-label="Type a message to ElderWatch" /><button type="submit" aria-label="Send message" disabled={!message.trim()}><Send size={18} /></button></form><span className="message-hint">You can speak or type. Whatever feels easier.</span></section>
          <footer className="footer"><span>elderwatch <i>•</i> Made with care</span><span><ShieldCheck size={13} />Prototype only · no data sent</span></footer>
        </div>
      </main>
      {menuOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      {toast && <div className="toast" role="status"><span><Check size={16} /></span>{toast}<button onClick={() => setToast("")} aria-label="Dismiss"><X size={15} /></button></div>}
    </div>
  );
}