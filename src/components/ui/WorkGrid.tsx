"use client";

import Link from "next/link";
import type { PointerEvent, ReactNode } from "react";

/** Tilt the card under the cursor a little and move its highlight. */
function tilt(e: PointerEvent<HTMLAnchorElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = e.currentTarget;
  const box = card.getBoundingClientRect();
  const x = e.clientX - box.left;
  const y = e.clientY - box.top;
  card.style.setProperty("--mx", `${x}px`);
  card.style.setProperty("--my", `${y}px`);
  card.style.setProperty("--ry", `${(x / box.width - 0.5) * 4}deg`);
  card.style.setProperty("--rx", `${(0.5 - y / box.height) * 4}deg`);
}

function level(e: PointerEvent<HTMLAnchorElement>) {
  const card = e.currentTarget;
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
  card.style.setProperty("--mx", "-400px");
}

interface ProjectProps {
  slug: string;
  kicker: string;
  title: string;
  text: string;
  chips: string[];
  background: string;
  dark?: boolean;
  motion?: string;
  wide?: boolean;
  visit?: { host: string; className: string };
  children: ReactNode;
}

function Project({ slug, kicker, title, text, chips, background, dark, motion = "rv", wide, visit, children }: ProjectProps) {
  return (
    <div className={`${motion} relative ${wide ? "wide" : ""}`}>
      <Link
        href={`/case-studies/${slug}`}
        className="pcard"
        style={{ background, color: dark ? "#ffffff" : "#0e1230" }}
        onPointerMove={tilt}
        onPointerLeave={level}
      >
        <div className="ptext">
          <span className="kicker">{kicker}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <div className="chips">
            {chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <div className="more">
            Read the case study <i aria-hidden>→</i>
          </div>
        </div>
        {children}
      </Link>
      {/* a sibling of the card link, because links cannot be nested */}
      {visit && (
        <a className={`visit ${visit.className}`} href={`https://${visit.host}`} target="_blank" rel="noopener noreferrer">
          Visit {visit.host} ↗
        </a>
      )}
    </div>
  );
}

const Bar = ({ label }: { label: string }) => (
  <div className="bar">
    <b />
    <b />
    <b />
    <span>{label}</span>
  </div>
);

const Line = ({ width, strong }: { width: number | string; strong?: boolean }) => (
  <div className="ln" style={{ width, background: strong ? "#c9cce0" : undefined }} />
);

const Pill = ({ colour, children }: { colour: string; children: ReactNode }) => (
  <span className="pill" style={{ background: colour }}>
    {children}
  </span>
);

const Dashboard = (
  <div className="pv" aria-hidden>
    <div className="win" style={{ left: "6%", right: "6%", top: 34 }}>
      <Bar label="Customer reporting" />
      <div className="flex">
        <div className="flex w-[54px] flex-col items-center gap-3.5 bg-[#0e1230] py-4">
          {["#3a4df0", "#343a6b", "#343a6b", "#343a6b"].map((c, i) => (
            <span key={i} className="h-[22px] w-[22px] rounded-[7px]" style={{ background: c }} />
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex gap-2.5 px-4 py-3.5">
            {["#3a4df0", "#ff6b4a", "#2fd3a0"].map((c) => (
              <div key={c} className="flex-1 rounded-[10px] bg-[#f4f5fb] px-3 py-2.5">
                <Line width="60%" />
                <div className="mt-[9px] h-3.5 w-11 rounded-[5px]" style={{ background: c }} />
              </div>
            ))}
          </div>
          <div className="flex h-[120px] items-end gap-2.5 px-4">
            {[46, 62, 38, 74, 55, 88, 68, 95].map((h, i) => (
              <i key={i} className="col" style={{ height: `${h}%`, animationDelay: `${-i * 0.35}s` }} />
            ))}
          </div>
          <div className="row">
            <div className="h-[22px] w-[22px] rounded-full bg-[#e6e8f4]" />
            <Line width={110} />
            <Line width={70} />
            <Pill colour="#d8f7ec">Active</Pill>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Mascot = (
  <div className="pv" aria-hidden>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/mascot.webp" alt="" loading="lazy" decoding="async" width={520} height={552} className="mascot" />
  </div>
);

const CozySite = (
  <div className="pv site">
    <div className="win">
      <Bar label="cozyhealth.org" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/cozy-site.webp" alt="Cozy Health public website" loading="lazy" decoding="async" width={960} height={450} className="block h-auto w-full" />
    </div>
  </div>
);

const Sale = (
  <div className="pv" aria-hidden>
    <div className="win" style={{ left: 34, right: 34, top: 14 }}>
      <Bar label="New sale" />
      {[
        [120, "× 2"],
        [86, "× 1"],
        [104, "× 6"],
      ].map(([width, count]) => (
        <div key={count} className="row">
          <Line width={width} strong />
          <Pill colour="#eef0f8">{count}</Pill>
        </div>
      ))}
      <div className="row">
        <strong>Offline</strong>
        <Pill colour="#d8f7ec">Sale saved</Pill>
      </div>
    </div>
    <div className="win" style={{ right: 22, bottom: 18, width: 210, padding: "12px 16px", background: "#0e1230", color: "#ffffff" }}>
      <strong className="text-[#2fd3a0]">Back online</strong>
      <p className="mt-1 text-[13px]">Sales synced ✓</p>
    </div>
  </div>
);

const Invoices = (
  <div className="pv" aria-hidden>
    <div className="win" style={{ left: 26, right: 26, top: 8 }}>
      <Bar label="Invoices" />
      {[
        ["Paid", "#d8f7ec"],
        ["Overdue", "#ffe1da"],
        ["Due soon", "#fff0c9"],
      ].map(([label, colour]) => (
        <div key={label} className="row">
          <div>
            <Line width={96} strong />
            <div className="ln mt-1.5" style={{ width: 58 }} />
          </div>
          <Pill colour={colour}>{label}</Pill>
        </div>
      ))}
    </div>
    <div className="win" style={{ right: 22, bottom: 16, width: 270, padding: "14px 16px", background: "#0e1230", color: "#ffffff" }}>
      <strong className="text-[#2fd3a0]">AI draft</strong>
      <p className="mt-1.5 text-[13px] leading-normal">Hi, a quick reminder that your invoice is now due. Can we help with anything?</p>
    </div>
  </div>
);

export default function WorkGrid() {
  return (
    <div className="bento">
      <Project
        slug="cmr-system" kicker="Banking · Union Bank" title="CMR System" background="#0e1230" dark
        text="Customer data and reporting in one place, approved for bank-wide use."
        chips={["Spring Boot", "PostgreSQL", "Jenkins"]}
      >
        {Dashboard}
      </Project>
      <Project
        slug="maison-darlington" kicker="Client website · Live" title="Maison Darlington" motion="rv d2" dark
        background="linear-gradient(160deg,#8e1a26,#d8402b)"
        text="The owner changes prices from a new admin dashboard. Mobile PageSpeed went from 63 to about 96."
        chips={["Admin dashboard", "WhatsApp ordering"]}
        visit={{ host: "maidarlington.com", className: "maison" }}
      >
        {Mascot}
      </Project>
      <Project
        slug="cozy-health" kicker="Contract · Mental health" title="Cozy Health" background="#e4dbff" wide
        text="Mobile app, provider dashboard, admin CMS, APIs and website for a client."
        chips={["Pre-launch", "Waitlist open"]}
        visit={{ host: "cozyhealth.org", className: "cozy" }}
      >
        {CozySite}
      </Project>
      <Project
        slug="fmcg-pos" kicker="Retail · Live" title="FMCG POS" background="#cdeaff"
        text="A tablet point of sale that keeps selling when the internet drops, then syncs. Deployed to a customer in 2026."
        chips={["Flutter", "Spring Boot", "PostgreSQL"]}
      >
        {Sale}
      </Project>
      <Project
        slug="invoice-agent" kicker="AI · Receivables" title="InvoiceAgent" background="#bff2de" motion="rv d2"
        text="Tracks who owes what and drafts the follow-up with AI."
        chips={["Java 17", "React", "Gemini API"]}
      >
        {Invoices}
      </Project>
    </div>
  );
}
