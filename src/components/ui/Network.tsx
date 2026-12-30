"use client";

import { useEffect, useRef } from "react";

/** Drifting dots joined by lines behind the hero; the lines near the cursor turn gold. */
export default function Network() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = { x: -9999, y: -9999 };
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("pointermove", move);

    let dots: { x: number; y: number; vx: number; vy: number }[] = [];
    let size = "";
    let frame = 0;

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const box = el.getBoundingClientRect();
      if (box.bottom < 0) return;
      const w = box.width;
      const h = box.height;
      const ratio = window.devicePixelRatio || 1;
      if (size !== `${w}x${h}`) {
        size = `${w}x${h}`;
        el.width = w * ratio;
        el.height = h * ratio;
        const count = Math.min(110, Math.round((w * h) / 12000));
        dots = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        }));
      }
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, w, h);

      const mx = mouse.x - box.left;
      const my = mouse.y - box.top;
      const glow = (x: number, y: number) => Math.max(0, 1 - Math.hypot(x - mx, y - my) / 230);

      if (!calm.matches) {
        for (const d of dots) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
      }
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        const lit = glow(a.x, a.y);
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > 150) continue;
          const near = 1 - dist / 150;
          g.strokeStyle = lit > 0.05 ? `rgba(255,214,90,${near * (0.2 + lit * 0.7)})` : `rgba(170,180,255,${near * 0.22})`;
          g.beginPath();
          g.moveTo(a.x, a.y);
          g.lineTo(b.x, b.y);
          g.stroke();
        }
        g.fillStyle = lit > 0.05 ? "#ffd65a" : "rgba(170,180,255,.55)";
        g.beginPath();
        g.arc(a.x, a.y, 1.6 + lit * 1.6, 0, 6.3);
        g.fill();
      }
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
