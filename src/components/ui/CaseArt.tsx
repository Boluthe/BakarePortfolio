/** The moving picture at the top of a case study: the project's own carousel art, drawn large. */

import { cardSets } from "./cardData";

export default function CaseArt({ slug, title }: { slug: string; title: string }) {
  const titles: Record<string, string> = {
    "cmr-system": "CMR System",
    "invoice-agent": "InvoiceAgent",
    "iroko-ai": "IROKO AI",
    "fmcg-pos": "FMCG POS",
    rencash: "RenCash",
    "inventory-management": "Stock Platform",
    "permit-ai": "PermitAI",
  };
  const card = cardSets[0].find((c) => c.title === titles[slug]);

  return (
    <div className="stage-in">
      <div className="floaty">
        {slug === "maison-darlington" ? (
          <div className="case-frame case-maison">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mascot.webp" alt="Maison Darlington mascot" />
          </div>
        ) : slug === "cozy-health" ? (
          <div className="case-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cozy-site.webp" alt={`${title} public website`} className="block h-auto w-full" />
          </div>
        ) : card ? (
          <div className="case-art" aria-hidden>
            <div className="case-canvas">
              {card.art.map((shape, n) => (
                <div
                  key={n}
                  className="absolute box-border whitespace-nowrap text-center text-xs font-bold"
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
                  }}
                >
                  {shape.text}
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
