import Link from "next/link";
import { STOP_REASON_URL } from "@/lib/analytics";

const navLinks = [
  { href: "/#projects", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface/85 px-6 py-5 backdrop-blur-[8px] md:px-12">
      <Link
        href="/"
        className="font-mono text-[15px] font-medium tracking-[-0.02em]"
      >
        James Roberts
      </Link>
      <nav className="flex gap-6 text-sm font-medium sm:gap-8">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-ink-muted transition-colors hover:text-ink"
          >
            {label}
          </Link>
        ))}
        <a
          href={STOP_REASON_URL}
          className="text-ink-muted transition-colors hover:text-ink"
          data-umami-event="stopreason-click"
          data-umami-event-location="nav"
        >
          Blog <span aria-hidden>&#8599;</span>
        </a>
      </nav>
    </header>
  );
}
