"use client";

import { type CSSProperties, useEffect, useState } from "react";

/** Reading progress bar with its own four colours on every visit. */
export default function ReadBar() {
  const [colours, setColours] = useState<CSSProperties>();

  // picked in the browser, so the pre-built page does not fix them for everyone
  useEffect(() => {
    const start = Math.random() * 360;
    const step = 70 + Math.random() * 30; // keeps all four quarters clearly different
    const vars = [0, 1, 2, 3].map((i) => [`--read-${i + 1}`, `hsl(${(start + i * step) % 360} 80% 52%)`]);
    setColours(Object.fromEntries(vars) as CSSProperties);
  }, []);

  return <div className="read-bar" style={colours} aria-hidden />;
}
