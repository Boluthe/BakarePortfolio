"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { cardSets } from "./cardData";

const RADIUS = 520;
const ARC = 31; // degrees one card covers
const STRIPS = 5; // each card is cut into strips so it bends around the ring
const STEP = 360 / cardSets[0].length;
const SWITCH_MS = 8000;

const strip = ARC / STRIPS;
const stripWidth = 2 * RADIUS * Math.tan((strip * Math.PI) / 360);
const cardWidth = stripWidth * STRIPS;

const ROUND = "flex h-12 w-12 items-center justify-center rounded-full border border-[#454b80] text-xl";

export default function Carousel() {
  const [mode, setMode] = useState(0);
  const [fade, setFade] = useState(1);
  const [scale, setScale] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [auto, setAuto] = useState(true);
  const [phone, setPhone] = useState(false);
  const phoneRef = useRef(phone);
  phoneRef.current = phone;

  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ x: number; y: number; angle: number; slug?: string } | null>(null);
  const router = useRouter();
  const swap = useRef<ReturnType<typeof setTimeout>>();
  const playingRef = useRef(playing);
  playingRef.current = playing;

  const morph = useCallback((next: number) => {
    clearTimeout(swap.current);
    setFade(0);
    swap.current = setTimeout(() => {
      setMode(next);
      setFade(1);
    }, 300);
  }, []);

  // spin the ring and size the stage to the screen
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = () => {
      const width = stage.current?.clientWidth ?? 1440;
      // a phone shows the same ring as a laptop, shrunk to fit and spinning a little faster
      const small = window.innerWidth < 640;
      setPhone(small);
      setScale(small ? Math.min(0.75, (width / 375) * 0.52) : Math.max(0.62, Math.min(1, width / 1180)));
    };
    resize();
    window.addEventListener("resize", resize);

    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now: number) {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (target.current !== null) {
        angle.current += (target.current - angle.current) * Math.min(1, dt * 7);
        if (Math.abs(target.current - angle.current) < 0.1) {
          angle.current = target.current;
          target.current = null;
        }
      } else if (playingRef.current && !calm.matches && !drag.current) {
        angle.current -= dt * (phoneRef.current ? 26 : 18);
      }
      if (ring.current) ring.current.style.transform = `translateZ(-500px) rotateX(-3deg) rotateY(${angle.current}deg)`;
      frame = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      clearTimeout(swap.current);
    };
  }, []);

  // switch between work and interests until the visitor picks one
  useEffect(() => {
    if (!auto || !playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => morph(1 - mode), SWITCH_MS);
    return () => clearTimeout(timer);
  }, [auto, playing, mode, morph]);

  const turn = useCallback((by: number) => {
    const from = target.current ?? angle.current;
    target.current = Math.round(from / STEP) * STEP + by;
  }, []);
  const release = () => {
    drag.current = null;
  };

  const photo = phone ? 150 : Math.round(356 * scale);
  const cardTop = photo + 38; // phones only: where the front card starts

  return (
    <>
      <div
        ref={stage}
        className="relative mt-7 cursor-grab sm:mt-5 select-none"
        style={{ height: phone ? Math.round(cardTop + 236 * scale) : Math.round(600 * scale), touchAction: "pan-y" }}
        onPointerCancel={release}
        onPointerDown={(e) => {
          const slug = (e.target as HTMLElement).closest<HTMLElement>("[data-slug]")?.dataset.slug;
          drag.current = { x: e.clientX, y: e.clientY, angle: angle.current, slug };
          target.current = null;
        }}
        onPointerMove={(e) => {
          if (drag.current) angle.current = drag.current.angle + (e.clientX - drag.current.x) * 0.25;
        }}
        onPointerUp={(e) => {
          // a click, not a drag: open that card's case study
          const start = drag.current;
          release();
          if (start?.slug && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 8) {
            router.push(`/case-studies/${start.slug}`);
          }
        }}
        onPointerLeave={release}
      >
        {/* kept flat, outside the 3D scene: a photo inside it gets resampled and looks soft */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/portrait.webp"
          fetchPriority="high"
          alt="Tioluwani Bakare"
          draggable={false}
          className="absolute max-w-none rounded-full bg-[#3a4df0]"
          style={{ width: photo, height: photo, left: `calc(50% - ${photo / 2}px)`, top: Math.round(6 * scale) }}
        />

        {/* sits a little low, so the cards clear the shoulders in the photo */}
        <div
          className={`absolute left-1/2 h-[540px] w-[1400px] -ml-[700px]${phone ? " pointer-events-none" : ""}`}
          style={{ top: Math.round(phone ? cardTop - 316 * scale : 60 * scale), transform: `scale(${scale})`, transformOrigin: "50% 0" }}
        >
          <div className="absolute inset-0" style={{ perspective: 1700, perspectiveOrigin: "50% 100%" }}>
            <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
              <div ref={ring} aria-hidden className="absolute left-[700px] top-[292px] h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
                {cardSets[mode].map((card, i) =>
                  Array.from({ length: STRIPS }, (_, s) => (
                    <div
                      key={`${i}-${s}`}
                      data-slug={card.slug}
                      className={`absolute top-0 h-[230px] overflow-hidden${card.slug ? " pointer-events-auto cursor-pointer" : ""}`}
                      style={{
                        left: -(stripWidth + 2) / 2,
                        width: stripWidth + 2,
                        backfaceVisibility: "hidden",
                        transform: `rotateY(${i * STEP - ARC / 2 + (s + 0.5) * strip}deg) translateZ(${RADIUS}px)`,
                      }}
                    >
                      <div
                        className="absolute top-0 h-[230px] overflow-hidden rounded-[22px] text-left"
                        style={{
                          left: 1 - s * stripWidth,
                          width: cardWidth,
                          backgroundColor: card.bg,
                          backgroundImage: "linear-gradient(145deg, rgba(255,255,255,.28), rgba(0,0,0,.14))",
                          color: card.fg,
                          transition: "background-color .9s, color .9s",
                        }}
                      >
                        <div className="absolute left-3 right-3 top-3 h-[118px] overflow-hidden rounded-[14px] bg-[#0e1230]">
                          {card.art.map((shape, n) => (
                            <div
                              key={n}
                              className={`absolute box-border whitespace-nowrap text-center text-xs font-bold ${shape.className}`}
                              style={{
                                left: shape.l,
                                top: shape.t,
                                width: shape.w,
                                height: shape.h,
                                lineHeight: `${shape.h}px`,
                                borderRadius: shape.radius,
                                backgroundColor: shape.color,
                                border: shape.border,
                                color: shape.textColor,
                                transformOrigin: shape.origin,
                                animation: shape.animation || undefined,
                                transition: ["left", "top", "width", "height"]
                                  .map((p) => `${p} .9s cubic-bezier(.7,0,.2,1) ${(n % 8) * 0.04}s`)
                                  .concat("border-radius .9s", "background-color .9s")
                                  .join(", "),
                              }}
                            >
                              {shape.text}
                            </div>
                          ))}
                        </div>
                        <div className="absolute left-[22px] right-[18px] top-[140px] flex flex-col gap-[3px]" style={{ opacity: fade, transition: "opacity .3s" }}>
                          <span className="text-xs font-bold">{card.tag}</span>
                          <span className="font-display whitespace-nowrap text-lg font-extrabold leading-tight">{card.title}</span>
                          <span className="text-[13px] leading-snug">{card.note}</span>
                        </div>
                        <div className="absolute -top-5 left-0 h-[270px] w-[60px] bg-white/30" style={{ animation: "sheen 4.5s ease-in-out infinite" }} />
                      </div>
                    </div>
                  )),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-3 px-5 pt-8 sm:gap-2.5 sm:pt-11">
        {["My work", "My interests"].map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={mode === i}
            onClick={() => {
              setAuto(false);
              morph(i);
            }}
            className={`font-display min-h-12 rounded-full border border-white px-6 text-[15px] font-bold ${mode === i ? "bg-white text-[#0e1230]" : "text-white"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="relative z-10 flex items-center justify-center gap-3 px-5 pb-7 pt-3.5">
        <button type="button" aria-label="Previous card" onClick={() => turn(STEP)} className={ROUND}>←</button>
        <button type="button" onClick={() => setPlaying((p) => !p)} className="min-h-12 rounded-full border border-[#454b80] px-5 text-sm font-semibold">
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" aria-label="Next card" onClick={() => turn(-STEP)} className={ROUND}>→</button>
      </div>
    </>
  );
}
