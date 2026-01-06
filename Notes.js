import React, { useState, useEffect } from "react";

export default function Notes() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("lifeos-notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [search, setSearch] = useState("");

  // Persist notes
  useEffect(() => {
    localStorage.setItem("lifeos-notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = () => {
    if (!title.trim() && !body.trim()) return;
    const newNote = {
      id: Date.now(),
      title,
      body,
      tag,
      priority,
      pinned: false,
      created: new Date().toLocaleString(),
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setBody("");
    setTag("");
    setPriority("Normal");
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned } : n
      )
    );
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const filteredNotes = notes
    .filter(
      (n) =>
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.body.toLowerCase().includes(search.toLowerCase()) ||
        n.tag.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned || b.id - a.id);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(120deg,#6366f1,#a78bfa,#f472b6,#fb923c)",
        backgroundSize: "300% 300%",
        animation: "gradientBG 12s ease infinite",
        color: "white",
        padding: "20px",
      }}
    >
      <style>{`
        @keyframes gradientBG {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .notes-container {
          width: 95%;
          max-width: 900px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        input, textarea, select {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 12px;
          margin-bottom: 10px;
          background: rgba(255,255,255,0.15);
          color: white;
          font-size: 1rem;
        }
        input:focus, textarea:focus, select:focus { outline: none; background: rgba(255,255,255,0.25); }
        button {
          padding: 12px;
          background: #4ade80;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.2s;
          margin-top: 6px;
        }
        button:hover { background: #22c55e; }
        .notes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 16px;
        }
        .note-card {
          background: rgba(255,255,255,0.15);
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          transition: transform 0.2s;
        }
        .note-card:hover { transform: scale(1.02); }
        .note-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .pin-btn {
          background: transparent;
          border: none;
          color: yellow;
          cursor: pointer;
          font-size: 1.2rem;
        }
        .delete-btn {
          background: transparent;
          border: none;
          color: #f87171;
          cursor: pointer;
          font-size: 1rem;
        }
        .search-bar {
          padding: 12px;
          border-radius: 12px;
          border: none;
          width: 100%;
          background: rgba(255,255,255,0.15);
          color: white;
        }
      `}</style>

      <div className="notes-container">
        <h2 style={{ textAlign: "center", fontSize: "1.6rem", fontWeight: "bold" }}>
          📝 LifeOS Notes Hub
        </h2>

        {/* Search */}
        <input
          className="search-bar"
          type="text"
          placeholder="🔍 Search notes by title, body, or tag..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Add Note */}
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          rows="3"
          placeholder="Write your note..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tag (ex: work, personal, idea)"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low Priority</option>
          <option value="Normal">Normal Priority</option>
          <option value="High">High Priority</option>
        </select>
        <button onClick={handleAddNote}>➕ Add Note</button>

        {/* Notes List */}
        <div className="notes-grid">
          {filteredNotes.length === 0 && <p>No notes yet.</p>}
          {filteredNotes.map((note) => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <h4>{note.title || "Untitled"}</h4>
                <div>
                  <button className="pin-btn" onClick={() => togglePin(note.id)}>
                    {note.pinned ? "📌" : "📍"}
                  </button>
                  <button className="delete-btn" onClick={() => deleteNote(note.id)}>
                    ✖
                  </button>
                </div>
              </div>
              <p>{note.body}</p>
              <small>🏷 {note.tag || "No tag"} | 🔥 {note.priority}</small>
              <small style={{ opacity: 0.7 }}>🕒 {note.created}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
