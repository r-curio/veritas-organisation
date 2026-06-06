import { Phone, MapPin, ArrowUpRight } from "lucide-react";
import { Wordmark } from "./logo";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "The Model", href: "#model" },
      { label: "Industries", href: "#industries" },
      { label: "Six Pillars", href: "#pillars" },
      { label: "Our Story", href: "#story" },
    ],
  },
  {
    title: "Engage",
    links: [
      { label: "Partner with us", href: "#contact" },
      { label: "Join the floor", href: "#contact" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-background">
      <div className="container-edge py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Wordmark />
            <p className="mt-6 max-w-xs text-pretty text-sm leading-relaxed text-muted">
              Singapore&rsquo;s results-based sales engine. We grow service
              businesses through disciplined direct sales — and you only pay for
              measurable results.
            </p>
            <div className="mt-7 flex flex-col gap-2.5 font-mono text-xs tracking-wider text-muted">
              <a
                href="tel:+6589220932"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <Phone className="h-3.5 w-3.5" /> +65 8922 0932
              </a>
              <span className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5" /> Singapore
              </span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="kicker">{col.title}</p>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="group inline-flex items-center gap-1 text-[0.95rem] text-foreground/80 transition-colors hover:text-primary"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="kicker">Registered</p>
            <div className="mt-5 space-y-1.5 text-sm text-foreground/80">
              <p className="font-serif text-lg text-foreground">
                Veritas Organisation Pte. Ltd.
              </p>
              <p className="text-muted">Marketing Services</p>
              <p className="text-muted">Founded 2024 · 11&ndash;50 employees</p>
            </div>
          </div>
        </div>

        <div className="rule mt-14 h-px w-full" />

        <div className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-faint">
            © {new Date().getFullYear()} Veritas Organisation Pte. Ltd.
          </p>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-primary/70">
            Truth Above All
          </p>
        </div>
      </div>

      {/* Oversized watermark wordmark */}
      <div
        aria-hidden
        className="pointer-events-none select-none overflow-hidden"
      >
        <p className="-mb-6 -mt-2 translate-y-6 whitespace-nowrap text-center font-serif text-[18vw] font-semibold leading-none tracking-tighter text-foreground/[0.035] sm:-mb-10">
          VERITAS
        </p>
      </div>
    </footer>
  );
}
