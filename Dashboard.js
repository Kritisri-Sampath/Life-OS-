// src/components/Dashboard.js
import React from "react";
import { Link } from "react-router-dom";
import {
  FaComments,
  FaBell,
  FaBook,
  FaHeartbeat,
  FaMoneyBill,
} from "react-icons/fa";

export default function Dashboard() {
  const features = [
    { title: "Chat", icon: <FaComments size={40} />, path: "/chat", glow: "glow-purple", bg: "#7c3aed" },
    { title: "Reminders", icon: <FaBell size={40} />, path: "/reminder", glow: "glow-yellow", bg: "#f59e0b" },
    { title: "Notes", icon: <FaBook size={40} />, path: "/notes", glow: "glow-blue", bg: "#3b82f6" },
    { title: "Health", icon: <FaHeartbeat size={40} />, path: "/health", glow: "glow-green", bg: "#10b981" },
    { title: "Finance", icon: <FaMoneyBill size={40} />, path: "/finance", glow: "glow-pink", bg: "#ec4899" },
  ];

  return (
    <div className="dashboard-root" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
      {/* Inline CSS injected so animations work even if external CSS is not loaded */}
      <style>{`
        /* Animated gradient background */
        .animated-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: linear-gradient(90deg, #6366f1, #a78bfa, #f472b6, #fb923c);
          background-size: 300% 300%;
          animation: gradientBG 10s ease infinite;
        }
        @keyframes gradientBG {
          0%{ background-position: 0% 50%; }
          50%{ background-position: 100% 50%; }
          100%{ background-position: 0% 50%; }
        }

        /* Floating circles */
        .floating-circle{
          position: absolute;
          bottom: -180px;
          border-radius: 50%;
          background: rgba(255,255,255,0.06);
          filter: blur(12px);
          animation: floatUp linear infinite;
          z-index: 0;
        }
        .floating-circle.c1 { left: 6%; width: 280px; height: 280px; animation-duration: 24s; }
        .floating-circle.c2 { left: 50%; transform: translateX(-50%); width: 340px; height: 340px; animation-duration: 28s; }
        .floating-circle.c3 { left: 78%; width: 160px; height: 160px; animation-duration: 20s; }
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0.75; }
          50% { transform: translateY(-700px) scale(1.08); opacity: 0.35; }
          100% { transform: translateY(-1400px) scale(1); opacity: 0; }
        }

        /* Glow pulses */
        .glow-purple { box-shadow: 0 12px 40px rgba(124,58,237,0.25); animation: pulse 3s ease-in-out infinite; }
        .glow-yellow { box-shadow: 0 12px 40px rgba(245,158,11,0.25); animation: pulse 3s ease-in-out infinite; }
        .glow-blue   { box-shadow: 0 12px 40px rgba(59,130,246,0.25); animation: pulse 3s ease-in-out infinite; }
        .glow-green  { box-shadow: 0 12px 40px rgba(16,185,129,0.25); animation: pulse 3s ease-in-out infinite; }
        .glow-pink   { box-shadow: 0 12px 40px rgba(236,72,153,0.25); animation: pulse 3s ease-in-out infinite; }
        @keyframes pulse {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        /* card fallback layout + hover */
        .card {
          width: 160px;
          height: 160px;
          border-radius: 18px;
          display:flex;
          flex-direction:column;
          align-items:center;
          justify-content:center;
          color:white;
          transition: transform .28s cubic-bezier(.2,.9,.3,1), box-shadow .28s;
          cursor:pointer;
          z-index: 2;
        }
        .card:hover { transform: translateY(-8px) scale(1.04) rotate(1deg); }

        /* main content wrapper to ensure it's above bg */
        .dashboard-content { position: relative; z-index: 2; display:flex; flex-direction:column; align-items:center; gap:28px; padding: 32px; }

        /* cartoon */
        .cartoon { width: 240px; max-width: 60vw; animation: bounce 2.2s ease infinite; }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        /* layout row */
        .feature-row { display:flex; gap:24px; flex-wrap:wrap; justify-content:center; align-items:center; }

        /* small responsive tweak */
        @media (max-width:640px) {
          .card { width: 140px; height: 140px; }
          .cartoon { width: 180px; }
        }
      `}</style>

      {/* background + floating shapes */}
      <div className="animated-bg" aria-hidden="true"></div>
      <div className="floating-circle c1" aria-hidden="true"></div>
      <div className="floating-circle c2" aria-hidden="true"></div>
      <div className="floating-circle c3" aria-hidden="true"></div>

      {/* content */}
      <div className="dashboard-content" role="main" aria-label="LifeOS Dashboard">
        <div style={{ textAlign: "center", color: "white" }}>
          <h1 style={{ fontSize: "2.6rem", margin: 0, fontWeight: 800, textShadow: "0 6px 20px rgba(0,0,0,0.25)" }}>
            🌟 Welcome to LifeOS
          </h1>
          <p style={{ marginTop: 8, marginBottom: 6, color: "rgba(255,255,255,0.9)" }}>
            Your all-in-one personal assistant for managing life smarter 🚀
          </p>
        </div>

        {/* cartoon centered */}
        <img
          className="cartoon"
          src="https://illustrations.popsy.co/green/success.svg"
          alt="cartoon mascot"
        />

        {/* features */}
        <div className="feature-row" role="navigation" aria-label="features">
          {features.map((f, i) => (
            <Link to={f.path} key={i} style={{ textDecoration: "none" }}>
              <div
                className={`card ${f.glow}`}
                style={{ background: f.bg, WebkitBackdropFilter: "blur(6px)", backdropFilter: "blur(6px)" }}
                title={f.title}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {f.icon}
                </div>
                <div style={{ marginTop: 10, fontWeight: 700, color: "white" }}>{f.title}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
