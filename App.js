import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Chat from "./components/Chat";
import Reminder from "./components/Reminder";
import Notes from "./components/Notes";
import Health from "./components/Health";
import Finance from "./components/Finance";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/chat" element={<Chat />} />
      <Route path="/reminder" element={<Reminder />} />
      <Route path="/notes" element={<Notes />} />
      <Route path="/health" element={<Health />} />
      <Route path="/finance" element={<Finance />} />
    </Routes>
  );
}

export default App;
