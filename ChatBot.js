import React, { useState } from "react";
import axios from "axios";

function ChatBot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!input) return;

    const newMessage = { role: "user", content: input };
    setMessages([...messages, newMessage]);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/chat/completions`,
        {
          model: "gpt-4o-mini",
          messages: [...messages, newMessage],
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_OPENAI_KEY}`,
          },
        }
      );

      const botReply = response.data.choices[0].message.content;
      setMessages([...messages, newMessage, { role: "assistant", content: botReply }]);
    } catch (error) {
      console.error(error);
    }

    setInput("");
  };

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <h2>LifeOS Prototype 🤖</h2>
      <div style={{ border: "1px solid #ddd", padding: "10px", height: "300px", overflowY: "scroll" }}>
        {messages.map((msg, i) => (
          <p key={i}><b>{msg.role}:</b> {msg.content}</p>
        ))}
      </div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message..."
        style={{ width: "80%" }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBot;