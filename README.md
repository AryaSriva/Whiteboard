# Real-Time Collaborative Whiteboard

## Overview

This project is a fullstack real-time collaborative whiteboard that allows multiple users to draw, interact, and synchronize changes instantly across clients. The system is designed to handle concurrent edits, maintain consistency across distributed clients, and scale to support multiple active sessions.

The application emphasizes real-time communication, distributed state management, and performance optimization, making it a strong demonstration of fullstack software engineering and systems design.

---

## Features

- Real-time drawing synchronized across multiple users
- WebSocket-based bidirectional communication
- Shared board state with instant updates
- Clear/reset functionality for collaborative sessions
- Canvas-based rendering for low-latency interactions
- Extensible architecture for adding advanced features (shapes, undo/redo, etc.)

---

## Tech Stack

### Frontend

- React (TypeScript)
- HTML5 Canvas API
- Socket.IO Client

### Backend

- Node.js
- Express
- Socket.IO (WebSockets)

### Infrastructure (Planned / Optional Enhancements)

- Redis (Pub/Sub for horizontal scaling)
- PostgreSQL (persistent board state)
- Docker (containerization)

---

## Architecture

The system follows a real-time event-driven architecture:

- Clients send drawing events (mouse movements, actions) to the server
- The server updates shared state and broadcasts events to all connected clients
- Clients render updates immediately on the canvas

This ensures low latency and consistent shared state across users.

---

## How It Works

1. A user connects to the server via WebSocket
2. The server sends the current board state
3. As the user draws:
   - Events are emitted to the server
   - The server broadcasts them to other clients

4. All connected clients render the same updates in real time

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

---

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

### Running the App

- Backend runs on: `http://localhost:5000`
- Frontend runs on: `http://localhost:3000`

Open multiple browser tabs to simulate multiple users.

---

## Future Improvements

### Real-Time Systems

- Room-based sessions (multiple boards)
- Horizontal scaling with Redis Pub/Sub
- Rate limiting and event batching

### State Management

- Conflict-free Replicated Data Types (CRDTs) for consistency
- Offline editing and sync

### UX Enhancements

- Shape tools (rectangle, circle, text)
- Drag, resize, and object selection
- Undo/redo functionality
- Export board as image

### Security & Auth

- JWT-based authentication
- Access control for private boards

---

## Key Engineering Challenges Addressed

- Real-time synchronization across distributed clients
- Handling concurrent updates without data loss
- Minimizing latency in interactive applications
- Designing scalable event-driven architectures

---

## Why This Project Matters

This project demonstrates:

- Strong fullstack engineering skills
- Real-time system design
- WebSocket-based communication
- Scalable architecture thinking

It reflects the kind of systems used in modern collaborative tools and production-grade applications.

---

## License

MIT
