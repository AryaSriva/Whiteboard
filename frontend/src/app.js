import React from "react";
import CanvasBoard from "./canvasboard";
import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">Collaborative Whiteboard</h1>
      <CanvasBoard />
    </div>
  );
}

export default App;
