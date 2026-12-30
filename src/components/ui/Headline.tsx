"use client";

import { useEffect, useState } from "react";

const phrases = [
  ["I build software that", "works"],
  ["I design motion that", "explains"],
  ["I help you choose systems that", "fit"],
  ["I write backends that", "hold up"],
];

/** The second line of the hero heading, which morphs from one phrase to the next. */
export default function Headline() {
  const [index, setIndex] = useState(0);
  const [blurred, setBlurred] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      setBlurred(true);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % phrases.length);
        setBlurred(false);
      }, 450);
    }, 3200);
    return () => {
      clearInterval(timer);
      clearTimeout(swap);
    };
  }, []);

  const [lead, word] = phrases[index];

  return (
    <span
      className="mline"
      style={{ filter: blurred ? "blur(12px)" : "blur(0)", opacity: blurred ? 0 : 1, letterSpacing: blurred ? "0.04em" : undefined }}
    >
      {lead} <span className="text-[#2fd3a0]">{word}</span>.
    </span>
  );
}
