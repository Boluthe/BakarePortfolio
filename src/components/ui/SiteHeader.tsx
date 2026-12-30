const links = [
  { label: "Work", href: "/#work" },
  { label: "About me", href: "/#about" },
  { label: "What I do", href: "/#do" },
];

/** Dark top bar shared by the home page and the case studies. */
export default function SiteHeader() {
  return (
    <nav className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3.5 px-5 py-3.5 sm:px-12">
      <a href="/" className="font-display inline-flex min-h-11 items-center text-[19px] font-bold">Tioluwani Bakare</a>
      <div className="flex items-center gap-6 text-[15px]">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hidden min-h-11 items-center hover:opacity-80 sm:inline-flex">{l.label}</a>
        ))}
        <a href="/#contact" className="inline-flex min-h-11 items-center rounded-full bg-[#ffc233] px-5 font-bold text-[#0e1230]">Contact me</a>
      </div>
    </nav>
  );
}
