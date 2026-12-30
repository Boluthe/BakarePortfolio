/** The cards on the hero carousel: a work set and an interests set that morph into each other. */

export interface Shape {
  l: number;
  t: number;
  w: number;
  h: number;
  color: string;
  radius: string;
  border: string;
  origin: string;
  animation: string;
  text: string;
  textColor: string;
  className: string;
}

export interface Card {
  tag: string;
  title: string;
  note: string;
  /** case study this card opens when clicked */
  slug?: string;
  bg: string;
  fg: string;
  art: Shape[];
}

const el = (l: number, t: number, w: number, h: number, color: string, extra: Partial<Shape> = {}): Shape => ({
  l, t, w, h, color,
  radius: "6px", border: "0 none", origin: "center", animation: "none",
  text: "", textColor: "#0e1230", className: "",
  ...extra,
});
const many = (n: number, f: (i: number) => Shape): Shape[] => Array.from({ length: n }, (_, i) => f(i));

const growingBars = [30, 12, 42, 4, 22, 36, 0, 16];

const reportArt: Shape[] = [
  el(16, 12, 110, 8, "#5b6099"),
  ...many(8, (i) => el(16 + i * 28, 30 + growingBars[i], 18, 76 - growingBars[i], i % 2 ? "#ffc233" : "#ff6b4a", { origin: "bottom", animation: `grow 1.6s ease-in-out ${-i * 0.3}s infinite alternate` })),
];

const invoiceArt: Shape[] = [0, 1, 2].flatMap((i) => [
  el(16, 16 + i * 32, 26, 24, "#2a2f5e"),
  el(52, 20 + i * 32, 90 - i * 12, 6, "#ffffff"),
  el(52, 31 + i * 32, 56, 5, "#5b6099"),
  el(180, 17 + i * 32, 58, 22, "#2fd3a0", { radius: "11px", text: "PAID", animation: `pop 2.1s ease-in-out ${i * 0.7}s infinite` }),
]);

const screenshotArt: Shape[] = [el(0, 0, 270, 118, "#0e1230", { className: "card-shot", animation: "" })];

const wellbeingArt: Shape[] = [
  ...many(5, (i) => el(22 + i * 46, 18, 32, 32, ["#ff6b4a", "#ffc233", "#c9b6ff", "#8fd8ff", "#2fd3a0"][i], { radius: "50%", animation: `pop 2.5s ease-in-out ${i * 0.4}s infinite` })),
  el(22, 68, 216, 8, "#ffffff", { origin: "left", animation: "fill 3s ease-in-out infinite" }),
  el(22, 86, 160, 8, "#5b6099", { origin: "left", animation: "fill 3s ease-in-out 0.4s infinite" }),
];

const offlineArt: Shape[] = [
  el(20, 14, 112, 92, "#ffffff", { radius: "8px" }),
  ...many(4, (i) => el(30, 26 + i * 15, 64 + (i % 2) * 20, 6, "#454b80", { origin: "left", animation: `fill 2.8s ease-in-out ${i * 0.25}s infinite` })),
  el(150, 26, 94, 28, "#d9f26b", { radius: "14px", text: "OFFLINE OK", animation: "pop 2s ease-in-out infinite" }),
  el(150, 66, 94, 28, "#3a4df0", { radius: "14px", text: "SYNCED ✓", textColor: "#ffffff", animation: "blink 2s ease-in-out infinite" }),
];

const rulesArt: Shape[] = [
  ...[0, 1, 2].flatMap((i) => [
    el(16, 16 + i * 32, 24, 24, "#2fd3a0", { radius: "50%", text: "✓", animation: `blink 2.4s ease-in-out ${i * 0.6}s infinite` }),
    el(50, 25 + i * 32, 100 - i * 14, 6, "#ffffff"),
  ]),
  el(170, 30, 70, 58, "#c9b6ff", { radius: "12px", text: "7 DAYS", animation: "pop 2.6s ease-in-out infinite" }),
];

const loanArt: Shape[] = [
  el(20, 22, 120, 9, "#ffffff"),
  el(20, 40, 76, 6, "#5b6099"),
  el(20, 66, 218, 14, "#2a2f5e", { radius: "7px" }),
  el(20, 66, 218, 14, "#2fd3a0", { radius: "7px", origin: "left", animation: "fill 3s ease-in-out infinite" }),
  el(150, 18, 88, 28, "#ffc233", { radius: "14px", text: "APPROVED", animation: "pop 3s ease-in-out infinite" }),
  el(20, 90, 60, 6, "#5b6099"),
  el(178, 90, 60, 6, "#5b6099"),
];

const stockArt: Shape[] = many(21, (i) =>
  el(18 + (i % 7) * 33, 16 + Math.floor(i / 7) * 32, 26, 26, ["#ff6b4a", "#ffc233", "#2fd3a0"][(i * 5) % 3], { animation: `blink 2.2s ease-in-out ${-((i * 7) % 11) * 0.2}s infinite` }),
);

const permitArt: Shape[] = [
  el(34, 57, 190, 3, "#454b80"),
  ...many(4, (i) => el(22 + i * 62, 45, 28, 28, "#ff8f5c", { radius: "50%", text: String(i + 1), animation: `blink 2.4s ease-in-out ${i * 0.5}s infinite` })),
  el(34, 92, 190, 6, "#ffffff", { origin: "left", animation: "fill 2.8s ease-in-out infinite" }),
];

const motionArt: Shape[] = [
  el(30, 56, 34, 34, "#ff6b4a", { radius: "50%", animation: "hop 1.1s ease-in-out infinite" }),
  el(100, 42, 40, 40, "#ffc233", { radius: "10px", animation: "spin 3s linear infinite" }),
  el(176, 40, 46, 46, "transparent", { radius: "50%", border: "9px solid #2fd3a0", animation: "pop 1.6s ease-in-out infinite" }),
  el(20, 100, 224, 5, "#ffffff", { origin: "left", animation: "fill 2.2s ease-in-out infinite" }),
];

const curveArt: Shape[] = [
  ...many(9, (i) => el(20 + i * 27, 84 - Math.round(Math.sin((i / 8) * Math.PI) * 56), 14, 14, "#c9b6ff", { radius: "50%", animation: `blink 1.8s ease-in-out ${i * 0.2}s infinite` })),
  el(20, 104, 224, 4, "#454b80"),
];

const adviceArt: Shape[] = [
  el(18, 18, 138, 34, "#ffffff", { radius: "17px", text: "What's slowing you?" }),
  el(100, 66, 142, 34, "#3a4df0", { radius: "17px", text: "Here's the plan", textColor: "#ffffff", animation: "pop 2.4s ease-in-out infinite" }),
];

const codeArt: Shape[] = many(5, (i) =>
  el(18 + (i % 2) * 22, 14 + i * 20, [120, 170, 96, 140, 70][i], 10, ["#2fd3a0", "#ffffff", "#ffc233", "#8fd8ff", "#ff6b4a"][i], { origin: "left", animation: `fill 2.8s ease-in-out ${i * 0.3}s infinite` }),
);

const serverArt: Shape[] = [
  ...many(3, (i) => el(68, 16 + i * 31, 120, 27, ["#8fd8ff", "#57bdf5", "#3a4df0"][i], { radius: "50%", animation: `pop 2.4s ease-in-out ${i * 0.4}s infinite` })),
];

const SKIN = {
  coral: "#ff6b4a", mint: "#2fd3a0", amber: "#ffc233", white: "#ffffff", lilac: "#c9b6ff",
  sky: "#8fd8ff", pink: "#ffb4cd", cobalt: "#3a4df0", lime: "#d9f26b", peach: "#ffd9c2",
};
const INK = "#0e1230";

const work: Card[] = [
  { tag: "Banking · Union Bank", title: "CMR System", slug: "cmr-system", note: "Union Bank customer reporting", bg: SKIN.coral, fg: INK, art: reportArt },
  { tag: "AI · Project", title: "InvoiceAgent", slug: "invoice-agent", note: "AI follow-ups for invoices", bg: SKIN.mint, fg: INK, art: invoiceArt },
  { tag: "Client site · Live", title: "Maison Darlington", slug: "maison-darlington", note: "Menu run from a dashboard", bg: SKIN.amber, fg: INK, art: screenshotArt },
  { tag: "Contract · Pre-launch", title: "Cozy Health", slug: "cozy-health", note: "Mental health app and CMS", bg: SKIN.white, fg: INK, art: wellbeingArt },
  { tag: "Retail · Live", title: "FMCG POS", slug: "fmcg-pos", note: "Point of sale that works offline", bg: SKIN.lilac, fg: INK, art: offlineArt },
  { tag: "Fintech · Demo", title: "IROKO AI", slug: "iroko-ai", note: "Compliance demo, built in 7 days", bg: SKIN.sky, fg: INK, art: rulesArt },
  { tag: "Fintech · Project", title: "RenCash", slug: "rencash", note: "Digital loan approvals", bg: SKIN.pink, fg: INK, art: loanArt },
  { tag: "Retail · Project", title: "Stock Platform", slug: "inventory-management", note: "Inventory across warehouses", bg: SKIN.lime, fg: INK, art: stockArt },
  { tag: "PropTech · In progress", title: "PermitAI", slug: "permit-ai", note: "Permit approval workflows", bg: SKIN.peach, fg: INK, art: permitArt },
  { tag: "Motion", title: "Ideas, animated", note: "Graphics and motion design", bg: SKIN.cobalt, fg: "#ffffff", art: motionArt },
];

const interest = (title: string, note: string, bg: string, fg: string, art: Shape[]): Card => ({ tag: "Interest", title, note, bg, fg, art });
const fiveInterests: Card[] = [
  interest("Software engineering", "Building the thing", SKIN.mint, INK, codeArt),
  interest("Backend engineering", "APIs and data", SKIN.sky, INK, serverArt),
  interest("Consulting", "Problem first", SKIN.white, INK, adviceArt),
  interest("Motion design", "Making ideas move", SKIN.lilac, INK, curveArt),
  interest("Motion graphics", "Shapes that explain", SKIN.cobalt, "#ffffff", motionArt),
];
// shown twice round the ring, so a card and its copy are never on screen together
const interests = [...fiveInterests, ...fiveInterests];

// every card needs the same number of shapes, so each shape has one to turn into
const most = Math.max(...[...work, ...interests].map((c) => c.art.length));
const pad = (card: Card): Card => ({
  ...card,
  art: many(most, (i) => card.art[i] ?? el(128, 59, 0, 0, "transparent")),
});

// the order the work cards sit round the ring: CMR, Maison, FMCG, Cozy, then the rest
const ringOrder = [0, 2, 4, 3, 1, 5, 6, 7, 8, 9];

export const cardSets: [Card[], Card[]] = [ringOrder.map((i) => pad(work[i])), interests.map(pad)];
