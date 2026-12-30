"use client";

import { useState, type ReactNode } from "react";

/** Long detail starts closed on a phone, so the page stays short. Always open on bigger screens. */
export default function Fold({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="min-h-12 w-full rounded-full border border-[#0e1230] px-5 text-sm font-bold sm:hidden"
      >
        {open ? `Hide ${label}` : `Show ${label}`}
      </button>
      <div className={`${open ? "mt-4 block" : "hidden"} sm:block`}>{children}</div>
    </>
  );
}
