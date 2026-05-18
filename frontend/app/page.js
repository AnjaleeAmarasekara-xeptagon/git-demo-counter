"use client";

import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000";

export default function Home() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Ready");

  async function loadCounter() {
    const response = await fetch(`${API_URL}/counter`);
    const data = await response.json();
    setCount(data.count);
    setMessage("Counter loaded");
  }

  async function updateCounter(action) {
    const response = await fetch(`${API_URL}/counter/${action}`, {
      method: "POST",
    });

    const data = await response.json();
    setCount(data.count);
    setMessage(`Counter ${action} successful`);
  }

  useEffect(() => {
    loadCounter();
  }, []);

  return (
    <main className="container">
      <div className="card">
        <h1>Git Workflow Counters</h1>

        <p className="subtitle">
          A simple app for practicing Git commands and workflows.
        </p>

        <div className="counter">{count}</div>

        <div className="buttons">
          <button onClick={() => updateCounter("increase")}>Increase</button>
          <button onClick={() => updateCounter("decrease")}>Decrease</button>
          <button onClick={() => updateCounter("reset")}>Reset</button>
        </div>

        <p className="message">{message}</p>
      </div>
    </main>
  );
}