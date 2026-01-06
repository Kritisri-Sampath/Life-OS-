const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create HTTP server + WebSocket
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }, // You can restrict origin in production
});

// Middleware: inject io into req (so routes can emit)
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routes
app.use("/api/notes", require("./routes/notes"));
app.use("/api/reminders", require("./routes/reminders"));
app.use("/api/health", require("./routes/health"));
app.use("/api/finance", require("./routes/finance"));
app.use("/api/chat", require("./routes/chat"));

// WebSocket connections
io.on("connection", (socket) => {
  console.log("⚡ A client connected:", socket.id);

  // Each user can join their own "room"
  socket.on("joinUser", (userId) => {
    socket.join(`user_${userId}`);
    console.log(`👤 User ${userId} joined room user_${userId}`);
  });

  socket.on("disconnect", () => {
    console.log("❌ A client disconnected:", socket.id);
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
