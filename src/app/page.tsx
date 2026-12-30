import Link from "next/link";
import Carousel from "@/components/ui/Carousel";
import Headline from "@/components/ui/Headline";
import Network from "@/components/ui/Network";
import Services from "@/components/ui/Services";
import SiteHeader from "@/components/ui/SiteHeader";
import WorkGrid from "@/components/ui/WorkGrid";
import Year from "@/components/ui/Year";

const EMAIL = "bakaretioluwani@yahoo.com";

const H2 = "rv text-[clamp(32px,4.2vw,52px)] font-bold leading-[1.12] tracking-tight";
const WRAP = "mx-auto max-w-[1240px] px-5 py-12 sm:px-12 sm:py-24";
const JOB_GRID = "grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]";

const more = [
  { slug: "iroko-ai", name: "IROKO AI" },
  { slug: "rencash", name: "RenCash" },
  { slug: "inventory-management", name: "Stock Platform" },
  { slug: "permit-ai", name: "PermitAI" },
];

const current = [
  { since: "Since Aug 2025", role: "Development Manager and IT Consultant", text: "Gas and Utilities Limited. APIs, Maximo, databases, monitoring and logging.", border: "border-[#3a4df0]", motion: "rv" },
  { since: "Since May 2026", role: "Freelance Software Engineer", text: "Client projects in fintech, retail operations, health and compliance.", border: "border-[#2fd3a0]", motion: "rv d2" },
  { since: "Since Nov 2026", role: "Backend Developer", text: "Alajo. Server-side work: APIs, data modelling, authentication, background processing and deployment.", border: "border-[#ffc233]", motion: "rv d3" },
];

const previous = [
  { since: "2024", role: "Java Backend Engineer", text: "Union Bank of Nigeria. APIs, testing, Jenkins, Docker, Terraform and monitoring.", border: "border-[#ff6b4a]", motion: "rv" },
];

const toolbox = [
  ["Languages", "Java, Python, SQL, JavaScript, PHP, C++, C#"],
  ["Web, mobile and data", "Flutter, React, Next.js, Vite, Tailwind, Spring Boot, Spring Security, PostgreSQL, MySQL, Oracle DB"],
  ["Infrastructure", "Docker, Jenkins, Terraform, Git, Prometheus, ELK"],
  ["AI", "Claude API, Gemini API, async pipelines"],
];

const certifications = [
  "Oracle Certified Professional, Java SE 8",
  "Oracle Certified Associate, Java SE 8",
  "Oracle DB 12c Administration",
  "CompTIA A+ (Core 1 and 2)",
  "Fundamentals of Computer Security",
  "CPN member",
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/bakare-tioluwani-96a135261" },
  { label: "GitHub", href: "https://github.com/boluthe" },
  { label: "Instagram", href: "https://www.instagram.com/boluthecreator._/" },
];

function Jobs({ title, jobs }: { title: string; jobs: typeof current }) {
  return (
    <>
      <h3 className="rv text-xl font-bold">{title}</h3>
      <div className={JOB_GRID}>
        {jobs.map((j) => (
          <div key={j.role} className={`${j.motion} border-t-[6px] pt-[18px] ${j.border}`}>
            <span className="text-sm font-bold">{j.since}</span>
            <h4 className="font-display whitespace-nowrap text-[clamp(13px,3.9vw,22px)] font-bold sm:whitespace-normal sm:text-[22px]">{j.role}</h4>
            <p className="text-[#4a4f70]">{j.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      <header id="top" className="relative bg-[#0e1230] text-white">
        <Network />
        <div className="relative">
          <SiteHeader />
          <div className="intro flex flex-col items-center gap-4 px-5 pt-4 text-center sm:gap-3 sm:pt-2.5">
            <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#343a6b] px-3 py-1.5 text-[clamp(9px,2.8vw,11px)] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2fd3a0]" />
              Open to roles and consulting work · Lagos and remote
            </span>
            <h1 className="text-[30px] sm:text-[clamp(38px,4.8vw,64px)] font-bold leading-[1.08] tracking-tight [text-wrap:balance]">
              Hi, I&apos;m Tioluwani.
              <Headline />
            </h1>
            <p className="max-w-[620px] text-[15px] text-[#c3c7e6] sm:text-[19px]">
              A software engineer and IT consultant who has built banking software, and a motion designer on the side.
            </p>
            <a href="#work" className="inline-flex min-h-11 items-center rounded-full bg-white px-6 sm:min-h-[50px] sm:px-7 font-bold text-[#0e1230]">See my work</a>
          </div>
          <Carousel />
        </div>
      </header>

      <section id="work" className={`${WRAP} flex flex-col gap-8`}>
        <h2 className={H2}>Work I&apos;m proud of</h2>
        <WorkGrid />
        <p className="text-xs text-[#4a4f70]">Cozy Health shows its public website. The other screens are illustrations.</p>
        <div className="rv flex flex-wrap items-center gap-x-3.5 gap-y-1.5 whitespace-nowrap text-[clamp(12px,3.7vw,17px)] sm:gap-x-6">
          <strong className="w-full sm:w-auto">More case studies:</strong>
          {more.map((m) => (
            <Link key={m.slug} href={`/case-studies/${m.slug}`} className="inline-flex min-h-11 items-center underline">
              {m.name}
            </Link>
          ))}
        </div>
      </section>

      <div className="bg-white">
        <section id="about" className={`${WRAP} flex flex-wrap gap-8 sm:gap-14`}>
          <div className="rv-l flex min-w-0 flex-[1.4_1_320px] flex-col gap-5">
            <h2 className="text-[clamp(32px,4.2vw,52px)] font-bold tracking-tight">About me</h2>
            <p className="text-2xl leading-normal">I like the part where a messy process becomes a system people actually use.</p>
            <p className="text-lg text-[#4a4f70]">
              At Union Bank of Nigeria I worked on the customer management and reporting platform and presented it to the CIO and CTO. Today I
              manage development and consult at Gas and Utilities Limited. I also do backend and freelance work.
            </p>
            <p className="text-lg text-[#4a4f70]">When I&apos;m not building, I design motion graphics. It makes me better at explaining technical things to people who aren&apos;t technical.</p>
          </div>
          <div className="rv-r flex flex-[1_1_300px] flex-col gap-3.5 self-start rounded-3xl border border-[#e1e2ee] bg-white p-5 text-[clamp(12px,3.6vw,16px)] sm:p-8 sm:text-base">
            <h3 className="whitespace-nowrap text-[clamp(15px,4.4vw,22px)] font-bold sm:whitespace-normal sm:text-[22px]">Hiring? The 30-second version</h3>
            <p><strong>Role</strong><br />Full stack engineer, Java and React</p>
            <p><strong>Current roles</strong><br />Development Manager and IT Consultant<br />Freelance Software Engineer<br />Backend Developer</p>
            <p><strong>Based</strong><br />Lagos, Nigeria</p>
          </div>
        </section>
      </div>

      <section id="do">
        <div className={`${WRAP} flex flex-col gap-7`}>
          <h2 className={H2}>What I do</h2>
          <Services />
        </div>
      </section>

      <section className="bg-white">
        <div className={`${WRAP} flex flex-col gap-8`}>
          <h2 className={H2}>Where I&apos;ve worked</h2>
          <Jobs title="Current roles" jobs={current} />
          <Jobs title="Previously" jobs={previous} />
        </div>
      </section>

      <section className={`${WRAP} grid gap-7 sm:gap-10 [grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))]`}>
        <div className="rv">
          <h3 className="text-2xl font-bold">Toolbox</h3>
          {toolbox.map(([name, list]) => (
            <p key={name} className="pt-3"><strong>{name}</strong><br />{list}</p>
          ))}
        </div>
        <div className="rv d2">
          <h3 className="text-2xl font-bold">Certifications</h3>
          <ul className="pt-3">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="rv d3">
          <h3 className="text-2xl font-bold">Education</h3>
          <p className="pt-3">B.Sc. Software Engineering<br />Babcock University, 2021 to 2025<br />Second Class Upper</p>
          <p className="pt-3">Diploma in Java, DevOps and Software Security<br />NIIT Nigeria, 2020 to 2023</p>
        </div>
      </section>

      <footer id="contact" className="bg-[#3a4df0] text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 pb-7 pt-14 sm:px-12 sm:pt-24">
          <div className="rv">
            <h2 className="max-w-[900px] text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.12] tracking-tight">
              Have a role, or a system that&apos;s slowing you down?
            </h2>
            <p className="pt-3.5 text-lg">Based in Lagos. Open to remote work.</p>
          </div>
          <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))]">
            <a href={`mailto:${EMAIL}?subject=Job%20opportunity`} className="rv-l lift flex flex-col gap-2 rounded-3xl bg-white p-[30px] text-[#0e1230]">
              <span className="font-display text-2xl font-bold">Hire me</span>
              <span>Backend and full stack roles, Java and React.</span>
              <strong className="pt-2.5">Email me about a role →</strong>
            </a>
            <a href={`mailto:${EMAIL}?subject=Consulting%20enquiry`} className="rv-r lift flex flex-col gap-2 rounded-3xl bg-[#ffc233] p-[30px] text-[#0e1230]">
              <span className="font-display text-2xl font-bold">Work with me</span>
              <span>Tell me which process keeps wasting your time.</span>
              <strong className="pt-2.5">Email me about a project →</strong>
            </a>
          </div>
          <a href={`mailto:${EMAIL}`} className="font-display self-start text-[clamp(19px,3.2vw,34px)] font-bold underline [overflow-wrap:anywhere]">
            {EMAIL}
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-1.5">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">
                {s.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/35 pt-4 text-sm">
            <span>© <Year /> Tioluwani Bakare</span>
            <a href="#top" className="inline-flex min-h-11 items-center underline">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
