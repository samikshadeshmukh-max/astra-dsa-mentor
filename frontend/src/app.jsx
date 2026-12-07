
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./style.css";

const missions = [
  {
    number: "01",
    icon: "◈",
    title: "Data Structures",
    description: "Explore arrays, linked lists, stacks, queues and trees.",
    tag: "FOUNDATION",
    prompt: "Teach me Data Structures in Java step by step.",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Algorithms",
    description: "Understand sorting, searching, recursion and graphs.",
    tag: "CORE SYSTEMS",
    prompt: "Explain important algorithms in Java with examples.",
  },
  {
    number: "03",
    icon: "⌁",
    title: "Java Basics",
    description: "Build your programming foundation and OOP concepts.",
    tag: "JAVA MODULE",
    prompt: "Teach me Java basics from the beginning.",
  },
  {
    number: "04",
    icon: "◎",
    title: "Problem Solving",
    description: "Train your logic with hints, dry runs and debugging.",
    tag: "PRACTICE",
    prompt: "Give me a beginner-friendly DSA problem to practice.",
  },
];

function AstraMascot({ compact = false }) {
  return (
    <div className={`mishika-mascot ${compact ? "compact" : ""}`} aria-label="Astra astronaut mascot">
      <div className="mascot-orbit-ring" />
      <div className="mascot-backpack" />
      <div className="mascot-helmet">
        <div className="mascot-hair" />
        <div className="mascot-face">
          <span className="mascot-eye eye-left" />
          <span className="mascot-eye eye-right" />
          <span className="mascot-cheek cheek-left" />
          <span className="mascot-cheek cheek-right" />
          <span className="mascot-mouth" />
        </div>
        <div className="helmet-glint" />
      </div>
      <div className="mascot-neck" />
      <div className="mascot-suit">
        <span className="suit-emblem">A</span>
        <span className="suit-light" />
      </div>
      <span className="mascot-name">ASTRA</span>
    </div>
  );
}

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showWelcome, setShowWelcome] = useState(true);

  const chatRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, loading]);

  async function sendMessage() {
    const question = message.trim();
    if (!question || loading) return;

    const previousMessages = messages;

    setMessages((prev) => [...prev, { role: "user", text: question }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          history: previousMessages.map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.text }],
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.reply || "Something went wrong");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "Let's try that again!" },
      ]);
    } catch (error) {
      console.error("ACTUAL CHAT ERROR:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: `Error: ${error.message}` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function chooseTopic(prompt) {
    setActiveTab("Dashboard");
    setMessage(prompt);
    inputRef.current?.focus();
  }

  function startNewChat() {
    setMessages([]);
    setMessage("");
    setActiveTab("Dashboard");
  }

  const isChatOpen = messages.length > 0;

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="star-field" />

      {/* WELCOME SCREEN */}
      {showWelcome && (
        <section className="welcome-screen">
          <div className="welcome-nebula nebula-one" />
          <div className="welcome-nebula nebula-two" />
          <div className="welcome-star-layer" />

          <div className="welcome-card">
            <header className="welcome-topbar">
              <div className="welcome-brand">
                <span className="brand-planet-icon">◉</span>
                <span>DSA SATHI</span>
              </div>
              <div className="welcome-online">
                <span className="status-dot" />
                MENTOR SYSTEM ONLINE
              </div>
            </header>

            <div className="welcome-main">
              <div className="welcome-mascot-side">
                <div className="mascot-speech">
                  <span className="speech-spark">✦</span>
                  Hi there, explorer!
                </div>
                <AstraMascot />
                <div className="mascot-caption">YOUR SPACE STUDY COMPANION</div>
              </div>

              <div className="welcome-copy">
                <span className="eyebrow">YOUR PERSONAL DSA COMPANION</span>
                <h1>
                  Hey, I'm
                  <br />
                  <span>Astra.</span>
                </h1>
                <p className="welcome-description">
                  I'm here to help you on your DSA journey. We'll explore
                  Data Structures, Algorithms and Java, one concept at a time.
                </p>
                <p className="welcome-note">
                  Ask questions, practise problems and build your confidence.
                  Your next learning mission starts here.
                </p>
                <button
                  className="explore-button"
                  onClick={() => setShowWelcome(false)}
                >
                  LET'S EXPLORE <span>→</span>
                </button>
                <div className="welcome-footnote">
                  <span>01</span> LEARN AT YOUR PACE <i /> EXPLORE THE UNIVERSE
                </div>
              </div>
            </div>

            <footer className="welcome-footer">
              <span>DSA SATHI // ASTRA AI</span>
              <span>EXPLORE <i /> LEARN <i /> GROW</span>
            </footer>
          </div>
        </section>
      )}

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-symbol">✳</div>
          <div>
            <h2>DSA SATHI</h2>
            <span>BEYOND THE CODE</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="section-label">COMMAND CENTER</p>
          {["Dashboard", "Missions", "Star Map", "Fleet", "Research", "Logs"].map(
            (item, index) => (
              <button
                key={item}
                className={`nav-link ${activeTab === item ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(item);
                  if (item === "Dashboard") setMessages([]);
                }}
              >
                <span className="nav-icon">
                  {["⌂", "◈", "◎", "⬡", "⌕", "≋"][index]}
                </span>
                {item}
                {item === "Missions" && <span className="nav-count">04</span>}
              </button>
            )
          )}
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section">
          <p className="section-label">QUICK TRAINING</p>
          <button
            className="nav-link"
            onClick={() =>
              chooseTopic("Give me a hint for a DSA problem. Don't reveal the full solution immediately.")
            }
          >
            <span className="nav-icon">⌁</span>
            Hint Mode
          </button>
          <button
            className="nav-link"
            onClick={() => chooseTopic("Help me debug my Java code.")}
          >
            <span className="nav-icon">⌘</span>
            Debug Mode
          </button>
          <button
            className="nav-link"
            onClick={() => chooseTopic("Help me dry run a Java program step by step.")}
          >
            <span className="nav-icon">↗</span>
            Dry Run
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="mentor-mini">
            <div className="mentor-orbit">
              <span>A</span>
              <i />
            </div>
            <div>
              <strong>Astra AI</strong>
              <small><span className="status-dot" /> SYSTEM ONLINE</small>
            </div>
          </div>
          <button className="new-chat-button" onClick={startNewChat}>
            + NEW SESSION
          </button>
          <p className="sidebar-version">DSA SATHI // VERSION 2.0</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>DSA SATHI</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{activeTab.toUpperCase()}</strong>
          </div>
          <div className="topbar-right">
            <div className="system-status">
              <span className="status-dot" />
              ALL SYSTEMS NORMAL
            </div>
            <div className="top-avatar">S</div>
          </div>
        </header>

        {isChatOpen ? (
          <section className="chat-screen" ref={chatRef}>
            <div className="chat-heading">
              <div>
                <span className="eyebrow">MISSION COMMUNICATION</span>
                <h1>Talk to Astra<span>.</span></h1>
                <p>Your personal AI guide through the world of DSA.</p>
              </div>
              <button className="outline-button" onClick={startNewChat}>
                + New session
              </button>
            </div>

            <div className="messages">
              {messages.map((msg, index) => (
                <div className={`message-row ${msg.role}`} key={index}>
                  {msg.role === "assistant" && (
                    <div className="message-avatar">A</div>
                  )}
                  <div className={`message-bubble ${msg.role}`}>
                    {msg.role === "assistant" ? (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {msg.text}
                      </ReactMarkdown>
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="message-row assistant">
                  <div className="message-avatar">A</div>
                  <div className="message-bubble assistant typing">
                    Astra is thinking
                    <span className="typing-dots">...</span>
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : (
          <div className="dashboard">
            <div className="page-intro">
              <div>
                <span className="eyebrow">YOUR PERSONAL LEARNING UNIVERSE</span>
                <h1>Explore. Learn. <span>Conquer.</span></h1>
                <p>
                  Navigate through the world of Data Structures and Algorithms.
                  Your next breakthrough starts here.
                </p>
              </div>
              <div className="date-label">
                <span className="live-pulse" />
                YOUR JOURNEY STARTS NOW
              </div>
            </div>

            <section className="hero-panel">
              <div className="hero-grid" />
              <div className="hero-copy">
                <div className="hero-status">
                  <span className="status-dot" />
                  SYSTEM STATUS // OPERATIONAL
                </div>
                <p className="hero-kicker">WELCOME TO YOUR NEXT CHAPTER</p>
                <h2>
                  EXPLORE.
                  <br />
                  DISCOVER.
                  <br />
                  <span>GROW.</span>
                </h2>
                <p className="hero-description">
                  Every problem is a new world.
                  <br />
                  Every concept takes you further.
                  <br />
                  Start exploring beyond the code.
                </p>
                <div className="hero-actions">
                  <button
                    className="primary-button"
                    onClick={() =>
                      chooseTopic("Astra, create a beginner-friendly DSA learning roadmap for me in Java.")
                    }
                  >
                    LAUNCH MISSION <span>↗</span>
                  </button>
                  <button
                    className="secondary-button"
                    onClick={() =>
                      chooseTopic("Show me the DSA topics I should explore, starting from the basics.")
                    }
                  >
                    VIEW LEARNING MAP <span>＋</span>
                  </button>
                </div>
                <div className="hero-coordinates">
                  <span>SECTOR 01</span><span>•</span><span>DSA EXPLORATION ZONE</span>
                </div>
              </div>

              {/* SOLAR SYSTEM VISUAL */}
              <div className="planet-scene">
                <div className="planet-glow" />
                <div className="solar-orbit orbit-a">
                  <span className="orbit-planet planet-a" />
                </div>
                <div className="solar-orbit orbit-b">
                  <span className="orbit-planet planet-b" />
                </div>
                <div className="solar-orbit orbit-c">
                  <span className="orbit-planet planet-c" />
                </div>
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit orbit-three" />
                <div className="planet">
                  <div className="planet-shadow" />
                  <div className="planet-land land-one" />
                  <div className="planet-land land-two" />
                  <div className="planet-land land-three" />
                  <div className="planet-cloud cloud-one" />
                  <div className="planet-cloud cloud-two" />
                </div>
                <div className="moon moon-one" />
                <div className="moon moon-two" />
                <div className="planet-label label-one">
                  <span>01 / TARGET</span>
                  <strong>DSA UNIVERSE</strong>
                </div>
                <div className="planet-label label-two">
                  <span>02 / STATUS</span>
                  <strong>READY TO EXPLORE</strong>
                </div>
                <div className="floating-coordinate">SECTOR 01</div>
                <div className="floating-coordinate coordinate-two">MISSION ACTIVE</div>
              </div>

              <div className="hero-side-stats">
                <div><strong>04</strong><span>ACTIVE<br />MISSIONS</span></div>
                <div><strong>∞</strong><span>WAYS TO<br />LEARN</span></div>
                <div><strong>01</strong><span>AI MENTOR<br />ONLINE</span></div>
              </div>
            </section>

            <section className="status-strip">
              <div className="strip-item">
                <span className="strip-icon">◈</span>
                <div><small>LEARNING SYSTEM</small><strong>DSA TRAINING</strong></div>
              </div>
              <div className="strip-item">
                <span className="strip-icon">⌘</span>
                <div><small>PROGRAMMING LANGUAGE</small><strong>JAVA</strong></div>
              </div>
              <div className="strip-item">
                <span className="strip-icon">◎</span>
                <div><small>AI COMPANION</small><strong>ASTRA ONLINE</strong></div>
              </div>
              <div className="strip-item">
                <span className="strip-icon">↗</span>
                <div><small>NEXT DESTINATION</small><strong>PROBLEM SOLVING</strong></div>
              </div>
            </section>

            <section className="missions-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">SELECT YOUR DESTINATION</span>
                  <h2>Explore your missions<span>.</span></h2>
                </div>
                <span className="mission-counter">01 — 04 / MISSIONS</span>
              </div>

              <div className="mission-grid">
                {missions.map((mission) => (
                  <button
                    className="mission-card"
                    key={mission.number}
                    onClick={() => chooseTopic(mission.prompt)}
                  >
                    <div className="mission-card-top">
                      <span className="mission-number">{mission.number}</span>
                      <span className="mission-arrow">↗</span>
                    </div>
                    <div className="mission-icon">{mission.icon}</div>
                    <span className="mission-tag">{mission.tag}</span>
                    <h3>{mission.title}</h3>
                    <p>{mission.description}</p>
                    <div className="mission-bottom">
                      <span>EXPLORE MISSION</span><span>→</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <section className="mentor-banner">
              <div className="mentor-emblem">
                <div className="emblem-ring"><span>A</span></div>
              </div>
              <div className="mentor-banner-copy">
                <span className="eyebrow">YOUR AI MISSION COMPANION</span>
                <h2>Need a guide? <span>Astra is here.</span></h2>
                <p>
                  Ask questions, understand concepts, get hints and improve
                  your problem-solving skills.
                </p>
              </div>
              <button
                className="mentor-button"
                onClick={() => inputRef.current?.focus()}
              >
                CONNECT WITH ASTRA <span>↗</span>
              </button>
            </section>
          </div>
        )}

        {/* CHAT INPUT */}
        <footer className="composer-area">
          <div className="composer">
            <span className="composer-symbol">✳</span>
            <input
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Ask Astra anything about DSA..."
              disabled={loading}
            />
            <span className="composer-hint">ENTER ↵</span>
            <button
              className="send-button"
              onClick={sendMessage}
              disabled={loading || !message.trim()}
              aria-label="Send message"
            >
              ↑
            </button>
          </div>
          <small>
            DSA SATHI AI // POWERED BY ASTRA // VERIFY IMPORTANT CODE AND EXPLANATIONS
          </small>
        </footer>
      </main>
    </div>
  );
}

export default App;
