import Link from "next/link";

const NAV_LINKS = [
  { href: "/neues", label: "Neues" },
  { href: "/bauern", label: "Bauern" },
  { href: "/sortiment", label: "Sortiment" },
  { href: "/videos", label: "Videos" },
  { href: "/bestellen", label: "Bestellen" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-5">
        <Link href="/" className="text-3xl font-bold tracking-tight text-stone-900">
          vonumadum
        </Link>
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium uppercase tracking-wide text-amber-600">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-amber-800">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
