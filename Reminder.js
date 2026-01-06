import React, { useEffect, useState } from "react";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Reminder() {
  const [reminders, setReminders] = useState([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  const fetchReminders = async () => {
    try {
      const res = await api.get("/reminders");
      setReminders(res.data);
    } catch (err) {
      toast.error("❌ Failed to fetch reminders!");
      console.error(err);
    }
  };

  const addReminder = async () => {
    if (!title || !time) {
      toast.warn("⚠️ Please enter title and time!");
      return;
    }
    try {
      await api.post("/reminders", { title, time });
      toast.success("🔔 Reminder added successfully!");
      setTitle("");
      setTime("");
      fetchReminders();
    } catch (err) {
      toast.error("❌ Failed to add reminder!");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  return (
    <div className="reminder-root" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" }}>
      <style>{`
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

        .reminder-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          padding: 32px;
          max-width: 600px;
          width: 100%;
          background: rgba(255,255,255,0.08);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.25);
        }

        .reminder-content h2 {
          font-size: 2rem;
          font-weight: 800;
          color: white;
          margin-bottom: 16px;
          text-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }

        .reminder-inputs {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          width: 100%;
        }

        .reminder-inputs input {
          padding: 10px;
          border-radius: 8px;
          border: none;
          outline: none;
          flex: 1;
          min-width: 160px;
        }

        .add-btn {
          background: #fbbf24;
          color: white;
          padding: 10px 18px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s;
        }
        .add-btn:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 10px 20px rgba(0,0,0,0.25);
        }

        .reminder-list {
          margin-top: 18px;
          width: 100%;
          list-style: none;
          padding: 0;
        }

        .reminder-item {
          background: rgba(255,255,255,0.15);
          color: white;
          padding: 12px 16px;
          margin-bottom: 10px;
          border-radius: 10px;
          backdrop-filter: blur(6px);
          box-shadow: 0 6px 16px rgba(0,0,0,0.2);
        }
      `}</style>

      <div className="animated-bg" />
      <div className="floating-circle c1" />
      <div className="floating-circle c2" />
      <div className="floating-circle c3" />

      <div className="reminder-content">
        <h2>⏰ Manage Your Reminders</h2>

        <div className="reminder-inputs">
          <input
            type="text"
            placeholder="Reminder title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="datetime-local"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
          <button className="add-btn" onClick={addReminder}>
            Add
          </button>
        </div>

        <ul className="reminder-list">
          {reminders.map((r) => (
            <li key={r.id} className="reminder-item">
              {r.title} — {new Date(r.time).toLocaleString()}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
