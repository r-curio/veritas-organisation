"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wordmark } from "./logo";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Model", href: "#model" },
  { label: "Industries", href: "#industries" },
  { label: "Pillars", href: "#pillars" },
  { label: "Story", href: "#story" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-hairline/80 bg-background/72 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-edge flex h-[4.6rem] items-center justify-between">
        <a href="#top" aria-label="Veritas Organisation — home">
          <Wordmark />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative font-mono text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+6589220932"
            className="flex items-center gap-2 font-mono text-[0.72rem] tracking-wider text-muted transition-colors hover:text-foreground"
          >
            <Phone className="h-3.5 w-3.5" />
            +65 8922 0932
          </a>
          <Button asChild size="sm">
            <a href="#contact">Partner with us</a>
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        className={cn(
          "overflow-hidden border-t border-hairline bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="container-edge flex flex-col gap-1 py-5">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-hairline/60 py-3.5 font-serif text-xl tracking-tight text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="mt-4">
            <a href="#contact" onClick={() => setOpen(false)}>
              Partner with us
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
