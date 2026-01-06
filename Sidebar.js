import React from "react";
import { Home, MessageCircle, Bell, Book, Heart, DollarSign } from "lucide-react";

const Sidebar = ({ setActivePage }) => {
  const menuItems = [
    { name: "Dashboard", key: "dashboard", icon: <Home size={22} /> },
    { name: "Chat", key: "chat", icon: <MessageCircle size={22} /> },
    { name: "Reminders", key: "reminder", icon: <Bell size={22} /> },
    { name: "Notes", key: "notes", icon: <Book size={22} /> },
    { name: "Health", key: "health", icon: <Heart size={22} /> },
    { name: "Finance", key: "finance", icon: <DollarSign size={22} /> },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-purple-600 to-indigo-700 text-white shadow-lg flex flex-col p-6">
      <h1 className="text-2xl font-bold mb-10">🌐 LifeOS</h1>
      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li 
            key={item.key}
            className="flex items-center gap-3 cursor-pointer hover:bg-white/20 p-3 rounded-lg transition"
            onClick={() => setActivePage(item.key)}
          >
            {item.icon}
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
