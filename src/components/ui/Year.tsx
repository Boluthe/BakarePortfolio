"use client";

import { useEffect, useState } from "react";

/** The current year, corrected in the browser so a page built last year does not show it. */
export default function Year() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{year}</span>;
}
