const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://whiteboard-ten-pied.vercel.app/",
];

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  }),
);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  },
});

let boardState = [];

app.get("/", (req, res) => {
  res.send("Socket.IO backend is running");
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.emit("init", boardState);

  socket.on("draw", (data) => {
    boardState.push(data);
    socket.broadcast.emit("draw", data);
  });

  socket.on("clear", () => {
    boardState = [];
    io.emit("clear");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
