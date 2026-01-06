import React, { useState, useEffect } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "👋 Hi! I'm LifeOS Assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Handle send
  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { from: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    // Fake AI typing animation
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: `🤖 I got your query: "${input}". (In real app, I'll fetch AI response!)`,
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  // Quick suggestion buttons
  const suggestions = [
    "📌 Show my reminders",
    "💰 Finance summary",
    "🏃 Health tips",
    "📝 Notes search",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(120deg,#6366f1,#a78bfa,#f472b6,#fb923c)",
        backgroundSize: "300% 300%",
        animation: "gradientBG 12s ease infinite",
        color: "white",
      }}
    >
      <style>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .chat-container {
          width: 90%;
          max-width: 700px;
          height: 80vh;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .chat-header {
          padding: 15px;
          font-size: 1.2rem;
          font-weight: bold;
          text-align: center;
          border-bottom: 1px solid rgba(255,255,255,0.2);
        }
        .chat-messages {
          flex: 1;
          padding: 15px;
          overflow-y: auto;
        }
        .message {
          margin-bottom: 12px;
          padding: 12px 16px;
          border-radius: 16px;
          max-width: 75%;
          line-height: 1.4;
          animation: fadeIn 0.4s ease;
        }
        .bot { background: rgba(99,102,241,0.6); align-self: flex-start; }
        .user { background: rgba(16,185,129,0.8); align-self: flex-end; }
        .typing { font-style: italic; opacity: 0.7; }
        @keyframes fadeIn { from {opacity:0; transform:translateY(10px);} to {opacity:1; transform:translateY(0);} }

        .chat-input {
          display: flex;
          border-top: 1px solid rgba(255,255,255,0.2);
        }
        .chat-input input {
          flex: 1;
          border: none;
          padding: 14px;
          background: transparent;
          color: white;
          font-size: 1rem;
        }
        .chat-input input:focus { outline: none; }
        .chat-input button {
          padding: 0 18px;
          background: #4ade80;
          border: none;
          cursor: pointer;
          font-weight: bold;
          border-radius: 0 0 20px 0;
          transition: 0.2s;
        }
        .chat-input button:hover { background: #22c55e; }

        .suggestions {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 10px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .suggestion-btn {
          background: rgba(255,255,255,0.15);
          border: none;
          border-radius: 12px;
          padding: 6px 12px;
          cursor: pointer;
          color: white;
          font-size: 0.85rem;
          transition: 0.2s;
        }
        .suggestion-btn:hover {
          background: rgba(255,255,255,0.3);
        }
      `}</style>

      <div className="chat-container">
        <div className="chat-header">💬 LifeOS Chat</div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.from}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && <div className="message bot typing">Assistant is typing...</div>}
        </div>

        {/* Suggestions */}
        <div className="suggestions">
          {suggestions.map((s, i) => (
            <button
              key={i}
              className="suggestion-btn"
              onClick={() => {
                setInput(s);
                handleSend();
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input box */}
        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}
