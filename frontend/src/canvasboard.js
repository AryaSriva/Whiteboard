import React, { useRef, useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io(import.meta.env.VITE_BACKEND_URL);

export default function CanvasBoard() {
  const canvasRef = useRef(null);

  const [tool, setTool] = useState("pen"); // pen | rect | circle | eraser
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(3);
  const [drawing, setDrawing] = useState(false);

  const startPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    socket.on("init", (state) => {
      state.forEach((item) => render(ctx, item));
    });

    socket.on("draw", (data) => {
      render(ctx, data);
    });

    socket.on("clear", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    return () => {
      socket.off();
    };
  }, []);

  const getMousePos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseDown = (e) => {
    setDrawing(true);
    startPos.current = getMousePos(e);
  };

  const handleMouseUp = (e) => {
    if (!drawing) return;

    const endPos = getMousePos(e);

    const data = {
      tool,
      color,
      size,
      x0: startPos.current.x,
      y0: startPos.current.y,
      x1: endPos.x,
      y1: endPos.y,
    };

    const ctx = canvasRef.current.getContext("2d");
    render(ctx, data);
    socket.emit("draw", data);

    setDrawing(false);
  };

  const handleMouseMove = (e) => {
    if (!drawing || (tool !== "pen" && tool !== "eraser")) return;

    const newPos = getMousePos(e);

    const data = {
      tool,
      color,
      size,
      x0: startPos.current.x,
      y0: startPos.current.y,
      x1: newPos.x,
      y1: newPos.y,
    };

    const ctx = canvasRef.current.getContext("2d");
    render(ctx, data);
    socket.emit("draw", data);

    startPos.current = newPos;
  };

  const render = (ctx, data) => {
    ctx.lineWidth = data.size;

    if (data.tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = data.color;
    }

    if (data.tool === "pen" || data.tool === "eraser") {
      ctx.beginPath();
      ctx.moveTo(data.x0, data.y0);
      ctx.lineTo(data.x1, data.y1);
      ctx.stroke();
    }

    if (data.tool === "rect") {
      ctx.strokeRect(data.x0, data.y0, data.x1 - data.x0, data.y1 - data.y0);
    }

    if (data.tool === "circle") {
      const radius = Math.sqrt(
        Math.pow(data.x1 - data.x0, 2) + Math.pow(data.y1 - data.y0, 2),
      );

      ctx.beginPath();
      ctx.arc(data.x0, data.y0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const clearBoard = () => {
    socket.emit("clear");
  };

  return (
    <div>
      <div className="toolbar">
        <button
          className={`tool-btn ${tool === "pen" ? "active" : ""}`}
          onClick={() => setTool("pen")}
        >
          ✏️
        </button>

        <button
          className={`tool-btn ${tool === "rect" ? "active" : ""}`}
          onClick={() => setTool("rect")}
        >
          ⬛
        </button>

        <button
          className={`tool-btn ${tool === "circle" ? "active" : ""}`}
          onClick={() => setTool("circle")}
        >
          ⚪
        </button>

        <button
          className={`tool-btn ${tool === "eraser" ? "active" : ""}`}
          onClick={() => setTool("eraser")}
        >
          🧽
        </button>

        <input
          className="color-picker"
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <input
          className="slider"
          type="range"
          min="1"
          max="10"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />

        <button className="tool-btn clear-btn" onClick={clearBoard}>
          Clear
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={900}
        height={550}
        className="canvas"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      />
    </div>
  );
}
