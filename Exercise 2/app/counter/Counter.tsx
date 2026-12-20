"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="panel">
      <h2>Interactive counter</h2>
      <p>This component runs in the browser because it uses state and a click event.</p>
      <p className="counter-number" aria-live="polite">{count}</p>
      <button className="primary-button" onClick={() => setCount((current) => current + 1)}>
        Increase count
      </button>
      <button
        className="primary-button"
        style={{ marginLeft: 10, background: "#68748b" }}
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </section>
  );
}
