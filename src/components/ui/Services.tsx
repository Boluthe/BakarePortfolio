"use client";

import { useState } from "react";

const services = [
  {
    name: "Engineering", head: "I build the system.", body: "Back end to front end, deployed and monitored.",
    colour: "bg-[#3a4df0] text-white",
    items: ["Java and Spring Boot APIs", "React and Next.js interfaces", "Banking, fintech and operations software", "CI/CD, containers and monitoring"],
  },
  {
    name: "Consulting", head: "I help you decide what to build.", body: "We start with the problem, then agree a plan before any code.",
    colour: "bg-[#ffc233] text-[#0e1230]",
    items: ["Systems integration", "Workflow automation", "Infrastructure and monitoring", "Enterprise systems and databases"],
  },
  {
    name: "Motion", head: "I make it easy to understand.", body: "Animation that explains a product or gives a brand some life.",
    colour: "bg-[#ff6b4a] text-[#0e1230]",
    items: ["Motion graphics", "Product explainers", "Logo and brand animation", "Social media clips"],
  },
];

export default function Services() {
  const [picked, setPicked] = useState(0);
  const panel = services[picked];

  return (
    <>
      <div className="rv d2 flex flex-wrap gap-2.5">
        {services.map((s, i) => (
          <button
            key={s.name}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={`font-display min-h-[52px] rounded-full border border-[#0e1230] px-7 font-bold ${picked === i ? "bg-[#0e1230] text-white" : "bg-white text-[#0e1230]"}`}
          >
            {s.name}
          </button>
        ))}
      </div>
      <div className={`rv-z flex flex-wrap gap-10 rounded-[28px] p-7 sm:p-14 ${panel.colour}`}>
        <div className="min-w-0 flex-[1_1_320px]">
          <h3 className="text-2xl font-bold leading-tight sm:text-[42px]">{panel.head}</h3>
          <p className="pt-3.5 text-lg">{panel.body}</p>
        </div>
        <ul className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
          {panel.items.map((item) => (
            <li key={item} className="rounded-2xl bg-white px-5 py-4 font-bold text-[#0e1230]">{item}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
