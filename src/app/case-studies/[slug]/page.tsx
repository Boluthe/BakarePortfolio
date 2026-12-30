import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/ui/SiteHeader";
import { caseStudies, getCaseStudyBySlug } from "@/data/caseStudies";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return {};

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.bakaretioluwani.tech";
  const url = `${siteUrl}/case-studies/${cs.slug}`;

  return {
    title: cs.title,
    description: cs.tagline,
    keywords: [...cs.stack, "Tioluwani Bakare", cs.title, "Full Stack Case Study", "System Architecture"],
    alternates: {
      canonical: `/case-studies/${cs.slug}`,
    },
    openGraph: {
      title: `${cs.title} - Tioluwani Bakare Portfolio`,
      description: cs.tagline,
      url,
      type: "article",
      authors: ["Tioluwani Bakare"],
      tags: cs.stack,
      images: [
        {
          url: "/profile.jpg",
          width: 1200,
          height: 630,
          alt: `${cs.title} Case Study Architecture & Performance`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} - Software Architecture Case Study`,
      description: cs.tagline,
      images: ["/profile.jpg"],
      creator: "@boluthecreator",
    },
  };
}

const BUTTON = "inline-flex min-h-[50px] items-center rounded-full px-7 font-bold";

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) notFound();

  return (
    <div className="overflow-x-clip">
      <header className="bg-[#0e1230] text-white">
        <SiteHeader />
        <div className="intro mx-auto flex max-w-3xl flex-col gap-4 px-5 pb-16 pt-10">
          <Link href="/#work" className="inline-flex min-h-11 items-center text-sm font-bold text-[#c3c7e6]">← Back to work</Link>
          <div className="flex flex-wrap gap-2 text-sm font-bold">
            <span className="rounded-full bg-[#2fd3a0] px-4 py-1.5 text-[#0e1230]">{cs.status}</span>
            {(cs.categories || [cs.category]).map((cat) => (
              <span key={cat} className="rounded-full border border-[#343a6b] px-4 py-1.5">{cat}</span>
            ))}
          </div>
          <h1 className="text-[clamp(32px,5vw,56px)] font-bold leading-[1.1] tracking-tight">{cs.title}</h1>
          <p className="text-lg text-[#c3c7e6]">{cs.tagline}</p>
          {cs.liveUrl || cs.githubUrl || cs.availableOnRequest ? (
            <div className="flex flex-wrap gap-3 pt-2">
              {cs.liveUrl && <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} bg-white text-[#0e1230]`}>Visit the site</a>}
              {cs.githubUrl && <a href={cs.githubUrl} target="_blank" rel="noopener noreferrer" className={`${BUTTON} border border-white`}>GitHub</a>}
              {cs.availableOnRequest && <a href="mailto:bakaretioluwani@yahoo.com?subject=Portfolio%20request" className={`${BUTTON} border border-white`}>Available on request</a>}
            </div>
          ) : null}
        </div>
      </header>

      <main className="mx-auto flex max-w-3xl flex-col gap-12 px-5 py-16">
        <Section label="The problem">
          <p>{cs.problem}</p>
        </Section>

        <Section label="The solution">
          <p>{cs.solution}</p>
        </Section>

        {cs.architectureBreakdown && cs.architectureBreakdown.length > 0 && (
          <Section label="How it was built">
            <div className="flex flex-col gap-4">
              {cs.architectureBreakdown.map((item) => (
                <div key={item.label} className="rv rounded-3xl border border-[#e1e2ee] bg-white p-6">
                  <h3 className="mb-2 text-lg font-bold">{item.label}</h3>
                  <p className="text-[#4a4f70]">{item.details}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        {cs.evolution && cs.evolution.length > 0 && (
          <Section label="How it improved">
            <div className="flex flex-col gap-6">
              {cs.evolution.map((item) => (
                <div key={item.phase} className="rv border-l-[6px] border-[#3a4df0] pl-5">
                  <h3 className="mb-1 font-bold">{item.phase}</h3>
                  <p className="text-[#4a4f70]">{item.details}</p>
                </div>
              ))}
            </div>
          </Section>
        )}

        <div className="rv-z rounded-[28px] bg-[#2fd3a0] p-7">
          <h2 className="mb-3 text-2xl font-bold">The outcome</h2>
          <p className="text-lg leading-relaxed">{cs.outcome}</p>
        </div>

        {cs.role && (
          <Section label="My role">
            <p>{cs.role}</p>
          </Section>
        )}

        {cs.learnings && cs.learnings.length > 0 && (
          <Section label="What I learned">
            <ul className="list-disc space-y-2 pl-5">
              {cs.learnings.map((learning) => (
                <li key={learning}>{learning}</li>
              ))}
            </ul>
          </Section>
        )}

        {cs.stack.length > 0 && (
          <Section label="Tools">
            <div className="flex flex-wrap gap-2">
              {cs.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-[#e1e2ee] bg-white px-4 py-2 text-sm font-bold">{tech}</span>
              ))}
            </div>
          </Section>
        )}
      </main>

      <footer className="bg-[#3a4df0] text-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 pb-28 pt-16">
          <h2 className="rv text-4xl font-bold">Have something similar?</h2>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:bakaretioluwani@yahoo.com?subject=Project%20enquiry" className={`${BUTTON} bg-[#ffc233] text-[#0e1230]`}>Discuss a project</a>
            <Link href="/#work" className={`${BUTTON} border border-white`}>All work</Link>
          </div>
          <p className="text-sm">© 2026 Bakare Tioluwani Boluwatife</p>
        </div>
      </footer>
    </div>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="text-[17px] leading-relaxed">
      <h2 className="rv mb-4 text-2xl font-bold">{label}</h2>
      {children}
    </section>
  );
}
