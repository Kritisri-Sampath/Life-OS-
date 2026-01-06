import React, { useState } from "react";
import {
  FaRunning,
  FaBurn,
  FaBed,
  FaTint,
  FaHeartbeat,
} from "react-icons/fa";
import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Health() {
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi! I'm your Health Assistant 🤖💚. Ask me anything about your health stats!" },
  ]);
  const [input, setInput] = useState("");

  // Dummy IoT / API data
  const healthStats = [
    { title: "Steps", value: 7500, goal: 10000, icon: <FaRunning size={32} />, color: "#6366f1" },
    { title: "Calories", value: 1800, goal: 2200, icon: <FaBurn size={32} />, color: "#f59e0b" },
    { title: "Sleep", value: 7, goal: 8, icon: <FaBed size={32} />, color: "#3b82f6" },
    { title: "Water", value: 6, goal: 8, icon: <FaTint size={32} />, color: "#10b981" },
    { title: "Heart Rate", value: 76, goal: 100, icon: <FaHeartbeat size={32} />, color: "#ec4899" },
  ];

  const scoreData = [{ name: "Health Score", value: 82, fill: "#4ade80" }];

  // Handle chatbot message send
  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { from: "user", text: input }];
    // Simple demo bot reply (you can connect to AI API later)
    const botReply = { from: "bot", text: `You asked about "${input}". My suggestion: Stay hydrated and keep moving! 🚀` };
    setMessages([...newMessages, botReply]);
    setInput("");
  };

  return (
    <div
      className="health-root"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        .animated-bg { position: absolute; inset: 0; z-index: 0;
          background: linear-gradient(90deg, #6366f1, #a78bfa, #f472b6, #fb923c);
          background-size: 300% 300%; animation: gradientBG 10s ease infinite; }
        @keyframes gradientBG { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }

        .floating-circle{ position:absolute; bottom:-180px; border-radius:50%; background:rgba(255,255,255,0.06); filter:blur(12px); animation:floatUp linear infinite; z-index:0; }
        .floating-circle.c1{ left:6%; width:280px; height:280px; animation-duration:24s;}
        .floating-circle.c2{ left:50%; transform:translateX(-50%); width:340px; height:340px; animation-duration:28s;}
        .floating-circle.c3{ left:78%; width:160px; height:160px; animation-duration:20s;}
        @keyframes floatUp{0%{transform:translateY(0) scale(1);opacity:.75;} 50%{transform:translateY(-700px) scale(1.08);opacity:.35;} 100%{transform:translateY(-1400px) scale(1);opacity:0;}}

        .health-content{ position:relative; z-index:2; display:flex; flex-direction:column; align-items:center; gap:32px; padding:32px; max-width:1200px; width:100%; }
        .cartoon{ width:220px; animation:bounce 2.2s ease infinite;}
        @keyframes bounce{0%,100%{transform:translateY(0);} 50%{transform:translateY(-10px);}}

        .stat-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; width:100%;}
        .stat-card{ background:rgba(255,255,255,0.1); border-radius:16px; padding:18px; color:white; display:flex; flex-direction:column; align-items:center; backdrop-filter:blur(8px); box-shadow:0 8px 24px rgba(0,0,0,0.25);}
        .stat-value{ font-size:1.5rem; font-weight:800; margin-top:6px;}
        .stat-goal{ font-size:.9rem; opacity:.8;}
        .chart-box{ width:320px; height:320px; background:rgba(255,255,255,0.1); border-radius:20px; display:flex; align-items:center; justify-content:center; backdrop-filter:blur(10px); box-shadow:0 10px 30px rgba(0,0,0,0.3); margin-top:20px;}

        /* Chatbot styles */
        .chatbot { position: fixed; bottom: 20px; right: 20px; width: 300px; max-height: 400px;
          background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
          border-radius: 16px; box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          display: flex; flex-direction: column; overflow: hidden; z-index: 999;
          color: white; font-size: 0.9rem; }
        .chat-messages { flex: 1; padding: 10px; overflow-y: auto; }
        .chat-message { margin-bottom: 8px; padding: 8px 10px; border-radius: 12px; max-width: 80%; }
        .bot { background: rgba(99,102,241,0.6); align-self: flex-start; }
        .user { background: rgba(16,185,129,0.7); align-self: flex-end; }
        .chat-input { display: flex; border-top: 1px solid rgba(255,255,255,0.2); }
        .chat-input input { flex: 1; border: none; padding: 10px; background: transparent; color: white; }
        .chat-input button { padding: 10px; background: #4ade80; border: none; cursor: pointer; font-weight: bold; border-radius: 0 0 16px 0; }
      `}</style>

      {/* bg + floaters */}
      <div className="animated-bg" />
      <div className="floating-circle c1" />
      <div className="floating-circle c2" />
      <div className="floating-circle c3" />

      <div className="health-content">
        {/* Header */}
        <div style={{ textAlign: "center", color: "white" }}>
          <h1
            style={{
              fontSize: "2.4rem",
              fontWeight: 800,
              marginBottom: 6,
              textShadow: "0 6px 20px rgba(0,0,0,0.25)",
            }}
          >
            💪 Health Dashboard
          </h1>
          <p style={{ color: "rgba(255,255,255,0.9)" }}>
            Track your daily wellness and progress 🚀
          </p>
        </div>

        {/* Cartoon */}
        <img
          className="cartoon"
          src="https://illustrations.popsy.co/green/healthy-lifestyle.svg"
          alt="Health Mascot"
        />

        {/* Stats */}
        <div className="stat-grid">
          {healthStats.map((stat, idx) => (
            <div className="stat-card" key={idx}>
              <div style={{ color: stat.color }}>{stat.icon}</div>
              <div className="stat-value">
                {stat.value}
                {stat.title === "Sleep" ? "h" : stat.title === "Water" ? "L" : ""}
              </div>
              <div className="stat-goal">
                Goal: {stat.goal}
                {stat.title === "Sleep" ? "h" : stat.title === "Water" ? "L" : ""}
              </div>
              <div style={{ fontWeight: 600 }}>{stat.title}</div>
            </div>
          ))}
        </div>

        {/* Health Score Chart */}
        <div className="chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              innerRadius="60%"
              outerRadius="100%"
              data={scoreData}
              startAngle={180}
              endAngle={-180}
            >
              <RadialBar minAngle={15} dataKey="value" cornerRadius={20} />
              <Legend
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                wrapperStyle={{
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  color: "white",
                  fontWeight: 700,
                }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chatbot */}
      <div className="chatbot">
        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-message ${msg.from}`}>
              {msg.text}
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your health bot..."
          />
          <button onClick={handleSend}>Send</button>
        </div>
      </div>
    </div>
  );
}
