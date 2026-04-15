const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// In-memory board state
let boardState = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send existing state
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

server.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
