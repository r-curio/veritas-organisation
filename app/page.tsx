"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Droplets,
  Signal,
  Building2,
  Target,
  Repeat,
  Handshake,
  LineChart,
  ShieldCheck,
  Users,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { HeroVisual } from "@/components/landing/hero-visual";
import { IndustryMarquee } from "@/components/landing/marquee";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ----------------------------- content data ----------------------------- */

const STEPS = [
  {
    n: "01",
    title: "Partner",
    body: "We learn your offer, your margins and your market, then align on the outcomes that actually move revenue.",
  },
  {
    n: "02",
    title: "Deploy",
    body: "Trained, vetted sales professionals take your proposition to market — B2B and B2C, direct and face-to-face.",
  },
  {
    n: "03",
    title: "Optimise",
    body: "We test, measure and refine continuously. Every conversation on the floor sharpens the next one.",
  },
  {
    n: "04",
    title: "Scale",
    body: "Proven channels expand across regions and industries — and you pay only as measurable results land.",
  },
];

const INDUSTRIES = [
  {
    icon: Zap,
    name: "Energy",
    body: "Powering acquisition for retailers and providers in a deregulated, fast-moving market.",
  },
  {
    icon: Droplets,
    name: "Utilities",
    body: "Converting households and businesses onto better plans with clarity and trust.",
  },
  {
    icon: Signal,
    name: "Telecommunications",
    body: "Driving connections — mobile, broadband and beyond — at measurable scale.",
  },
  {
    icon: Building2,
    name: "Facilities Management",
    body: "Winning service contracts through disciplined, relationship-led B2B selling.",
  },
];

const VALUES = [
  {
    icon: Target,
    title: "Results-based, always",
    body: "No retainers for activity. You're billed against measurable outcomes — if we don't perform, you don't pay.",
  },
  {
    icon: LineChart,
    title: "500+ businesses scaled",
    body: "A portfolio spanning industries and channels — proof that the model travels across categories.",
  },
  {
    icon: Handshake,
    title: "Long-term partnerships",
    body: "We optimise for the relationship that compounds, not the deal that closes once.",
  },
  {
    icon: Repeat,
    title: "Continuous optimisation",
    body: "Scripts, segments and channels are tested relentlessly. Performance is never left to chance.",
  },
  {
    icon: ShieldCheck,
    title: "Cross-industry growth",
    body: "Energy, utilities, telco, facilities — one disciplined engine, applied wherever revenue waits.",
  },
  {
    icon: Users,
    title: "High-performing people",
    body: "We develop sales professionals equipped for long-term success — talent is the product behind the results.",
  },
];

const PILLARS = [
  {
    n: "01",
    title: "Truth Above All",
    body: "Honesty isn't a policy — it's the product. Every number we report is one you can verify.",
  },
  {
    n: "02",
    title: "Performance is the Standard",
    body: "Effort is assumed. Outcomes are the only currency we trade in.",
  },
  {
    n: "03",
    title: "People Over Transactions",
    body: "We build relationships that outlast any single deal — for clients and team alike.",
  },
  {
    n: "04",
    title: "Growth is Non-Negotiable",
    body: "Standing still is moving backward. We compound skill, scale and results.",
  },
  {
    n: "05",
    title: "Ownership Mentality",
    body: "We treat your revenue like our own — and answer for every result that carries our name.",
  },
  {
    n: "06",
    title: "Built as a Team",
    body: "Individual brilliance only scales when the whole floor rises together. Not a transaction — a team.",
  },
];

const STATS = [
  { value: 500, suffix: "+", label: "Businesses in portfolio" },
  { value: 4, suffix: "", label: "Core industries served" },
  { value: 100, suffix: "%", label: "Results-based engagements" },
  { value: 2024, suffix: "", label: "Founded in Singapore", plain: true },
];

const FAQ = [
  {
    q: "What does “results-based” actually mean?",
    a: "You're billed against measurable outcomes — qualified sales and conversions — not retainers, hours or activity. If we don't perform, you don't pay. It keeps our incentives perfectly aligned with your revenue.",
  },
  {
    q: "Which industries do you sell into?",
    a: "Today our engine is proven across energy, utilities, telecommunications and facilities management — service businesses where direct, relationship-led selling wins. The model is built to travel into adjacent categories.",
  },
  {
    q: "Do you handle B2B, B2C, or both?",
    a: "Both. We run direct sales across business and consumer channels, matching the approach — and the people — to where your buyers actually make decisions.",
  },
  {
    q: "How do you protect our brand and stay compliant?",
    a: "Every sales professional is trained, vetted and held to our first pillar — Truth Above All. We sell transparently, report honestly and optimise continuously, because a relationship that compounds is worth far more than any single deal.",
  },
];

/* ------------------------------- component ------------------------------- */

export default function Page() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ---------- full experience (motion allowed) ---------- */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Premium smooth scroll
        const lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // ---- LOAD-IN: intro curtain + hero reveal ----
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // hide hero pieces beneath the curtain before lifting it
        gsap.set(
          [
            "[data-hero='kicker']",
            "[data-hero='line'] > span",
            "[data-hero='sub']",
            "[data-hero='cta']",
            "[data-hero='proof'] > *",
          ],
          { yPercent: 110, opacity: 0 }
        );
        gsap.set("[data-hero='visual']", { opacity: 0, y: 40, scale: 0.97 });

        tl.to("[data-curtain-bar]", {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.9,
          ease: "power4.inOut",
          stagger: 0.08,
        })
          .set("[data-curtain]", { display: "none" })
          .to(
            "[data-hero='kicker']",
            { yPercent: 0, opacity: 1, duration: 0.7 },
            "-=0.35"
          )
          .to(
            "[data-hero='line'] > span",
            { yPercent: 0, opacity: 1, duration: 1, stagger: 0.12 },
            "-=0.4"
          )
          .to(
            "[data-hero='sub']",
            { yPercent: 0, opacity: 1, duration: 0.8 },
            "-=0.65"
          )
          .to(
            "[data-hero='cta']",
            { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
            "-=0.55"
          )
          .to(
            "[data-hero='proof'] > *",
            { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.08 },
            "-=0.5"
          )
          .to(
            "[data-hero='visual']",
            { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" },
            "-=0.9"
          );

        // draw the spark line + dot, and run the readout counter
        const spark = root.current?.querySelector(
          "[data-spark]"
        ) as SVGPathElement | null;
        if (spark) {
          const len = spark.getTotalLength();
          gsap.set(spark, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(
            spark,
            { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" },
            "-=0.9"
          )
            .to("[data-spark-fill]", { opacity: 1, duration: 0.8 }, "-=0.8")
            .from(
              "[data-spark-dot]",
              { scale: 0, transformOrigin: "center", duration: 0.5 },
              "-=0.3"
            );
        }

        const readout = root.current?.querySelector(
          "[data-readout]"
        ) as HTMLElement | null;
        if (readout) {
          const target = Number(readout.dataset.value || "0");
          const suffix = readout.dataset.suffix || "";
          const obj = { v: 0 };
          tl.to(
            obj,
            {
              v: target,
              duration: 1.6,
              ease: "power2.out",
              onUpdate: () => {
                readout.textContent = Math.round(obj.v).toString() + suffix;
              },
            },
            "-=1.4"
          );
        }

        // ---- PARALLAX: float chips ----
        gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
          const speed = Number(el.dataset.speed || "1");
          gsap.to(el, {
            yPercent: speed * 6,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          });
        });

        // ---- PARALLAX: generic layers ----
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.speed || "12");
          gsap.fromTo(
            el,
            { yPercent: -speed },
            {
              yPercent: speed,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        });

        // ---- SCROLL REVEALS ----
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 38,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%" },
          });
        });

        // staggered groups
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll("[data-reveal-item]");
          gsap.from(items, {
            y: 44,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: { trigger: group, start: "top 80%" },
          });
        });

        // big section headings reveal by masked lines
        gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((el) => {
          const spans = el.querySelectorAll(".line-mask > span");
          gsap.from(spans, {
            yPercent: 115,
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 85%" },
          });
        });

        // ---- COUNTERS ----
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          const target = Number(el.dataset.value || "0");
          const suffix = el.dataset.suffix || "";
          const plain = el.dataset.plain === "true";
          const obj = { v: 0 };
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => {
              gsap.to(obj, {
                v: target,
                duration: 1.8,
                ease: "power2.out",
                onUpdate: () => {
                  const n = Math.round(obj.v);
                  el.textContent = plain
                    ? n.toString()
                    : n.toLocaleString("en-SG") + suffix;
                },
              });
            },
          });
        });

        // ---- MAGNETIC CTA (fine pointers only) ----
        mm.add("(hover: hover) and (pointer: fine)", () => {
          gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
            const xTo = gsap.quickTo(el, "x", {
              duration: 0.5,
              ease: "power3.out",
            });
            const yTo = gsap.quickTo(el, "y", {
              duration: 0.5,
              ease: "power3.out",
            });
            const move = (e: MouseEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.3);
            };
            const reset = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener("mousemove", move);
            el.addEventListener("mouseleave", reset);
            return () => {
              el.removeEventListener("mousemove", move);
              el.removeEventListener("mouseleave", reset);
            };
          });
        });

        ScrollTrigger.refresh();

        return () => {
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      });

      /* ---------- reduced motion: just reveal everything ---------- */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-curtain]", { display: "none" });
        const readout = root.current?.querySelector(
          "[data-readout]"
        ) as HTMLElement | null;
        if (readout)
          readout.textContent =
            (readout.dataset.value || "0") + (readout.dataset.suffix || "");
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          el.textContent =
            (el.dataset.plain === "true"
              ? el.dataset.value
              : Number(el.dataset.value).toLocaleString("en-SG") +
                (el.dataset.suffix || "")) || "";
        });
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <div ref={root} id="top" className="relative">
      <noscript>
        <style>{`[data-curtain]{display:none !important;}`}</style>
      </noscript>

      {/* Intro curtain */}
      <div
        data-curtain
        className="fixed inset-0 z-[100] flex"
        aria-hidden
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-curtain-bar
            className="h-full flex-1 bg-[#0b0b14]"
            style={{
              borderRight: i < 4 ? "1px solid rgba(255,255,255,0.05)" : "none",
            }}
          />
        ))}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="text-brand font-serif text-3xl font-semibold tracking-tight">
            Veritas
          </span>
        </div>
      </div>

      <SiteHeader />

      <main className="relative overflow-clip">
        {/* ===================== HERO ===================== */}
        <section className="relative pt-36 pb-20 sm:pt-44 lg:pt-48 lg:pb-28">
          {/* atmospheric background */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="glow left-[6%] top-[-7rem] h-[30rem] w-[36rem]" />
            <div className="glow-violet right-[2%] top-[6rem] h-[28rem] w-[32rem]" />
            <div
              data-parallax
              data-speed="10"
              className="absolute inset-x-0 top-0 -z-10 h-full opacity-30 ticks"
            />
            <div className="absolute inset-x-0 top-0 h-px rule" />
          </div>

          <div className="container-edge grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="overflow-hidden">
                <div data-hero="kicker">
                  <Badge variant="primary">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Singapore · Performance-Driven Sales
                  </Badge>
                </div>
              </div>

              <h1
                data-hero="headline"
                className="mt-7 font-serif text-[clamp(2.9rem,7vw,5.6rem)] font-medium leading-[0.96] tracking-tightest text-foreground"
              >
                <span data-hero="line" className="line-mask">
                  <span className="inline-block">Pay for</span>
                </span>
                <span data-hero="line" className="line-mask">
                  <span className="inline-block">
                    perform<span className="italic text-brand">ance</span>.
                  </span>
                </span>
                <span
                  data-hero="line"
                  className="line-mask text-faint"
                >
                  <span className="inline-block font-serif italic">
                    Not promises.
                  </span>
                </span>
              </h1>

              <p
                data-hero="sub"
                className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted"
              >
                Veritas is Singapore&rsquo;s results-based sales engine —
                generating scalable B2B &amp; B2C revenue for service businesses
                across energy, utilities, telecommunications and facilities
                management. You only pay for{" "}
                <span className="text-foreground">measurable results.</span>
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <div data-hero="cta" data-magnetic>
                  <Button asChild size="lg">
                    <a href="#contact">
                      Partner with Veritas <ArrowRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
                <div data-hero="cta">
                  <Button asChild variant="outline" size="lg">
                    <a href="#model">See how it works</a>
                  </Button>
                </div>
              </div>

              {/* proof strip */}
              <div
                data-hero="proof"
                className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-hairline pt-7"
              >
                {[
                  { v: "500+", k: "Businesses" },
                  { v: "4", k: "Industries" },
                  { v: "B2B · B2C", k: "Channels" },
                  { v: "2024", k: "Founded" },
                ].map((s) => (
                  <div key={s.k}>
                    <p className="font-serif text-2xl tracking-tight text-foreground">
                      {s.v}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-faint">
                      {s.k}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <HeroVisual />
          </div>
        </section>

        {/* ===================== MARQUEE ===================== */}
        <IndustryMarquee />

        {/* ===================== MODEL ===================== */}
        <section id="model" className="relative py-24 sm:py-32">
          <div className="container-edge">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <p className="kicker" data-reveal>
                  / The Model
                </p>
                <h2
                  data-lines
                  className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.02] tracking-tighter text-foreground"
                >
                  <span className="line-mask">
                    <span className="inline-block">You only pay</span>
                  </span>
                  <span className="line-mask">
                    <span className="inline-block">
                      for <span className="italic text-brand">results.</span>
                    </span>
                  </span>
                </h2>
                <p
                  data-reveal
                  className="mt-6 max-w-md text-pretty leading-relaxed text-muted"
                >
                  No retainers for activity. No invoices for effort. We embed as
                  your outsourced sales engine and earn against the outcomes that
                  grow your business — a model that keeps our incentives perfectly
                  aligned with yours.
                </p>
                <div data-reveal className="mt-8">
                  <Button asChild variant="secondary">
                    <a href="#contact">
                      Model the partnership <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>

              <div data-reveal-group className="flex flex-col">
                {STEPS.map((step) => (
                  <div
                    key={step.n}
                    data-reveal-item
                    className="group grid grid-cols-[auto_1fr] gap-6 border-t border-hairline py-8 transition-colors hover:border-primary/40 sm:gap-10"
                  >
                    <span className="font-mono text-sm text-primary/80 tabular-nums">
                      {step.n}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted">
                        {step.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================== INDUSTRIES ===================== */}
        <section id="industries" className="relative py-24 sm:py-28">
          <div className="container-edge">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="kicker" data-reveal>
                  / Industries
                </p>
                <h2
                  data-lines
                  className="mt-5 max-w-2xl font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.02] tracking-tighter text-foreground"
                >
                  <span className="line-mask">
                    <span className="inline-block">One engine, applied</span>
                  </span>
                  <span className="line-mask">
                    <span className="inline-block">
                      across <span className="italic text-brand">service</span>{" "}
                      sectors.
                    </span>
                  </span>
                </h2>
              </div>
              <p data-reveal className="max-w-xs text-pretty text-sm leading-relaxed text-muted">
                Wherever buyers respond to direct, relationship-led selling,
                Veritas turns attention into measurable revenue.
              </p>
            </div>

            <div
              data-reveal-group
              className="mt-14 grid gap-px overflow-hidden rounded-4xl border border-hairline bg-hairline sm:grid-cols-2"
            >
              {INDUSTRIES.map((ind) => (
                <article
                  key={ind.name}
                  data-reveal-item
                  className="group relative bg-card p-8 transition-colors hover:bg-elevated sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-hairline bg-background text-primary transition-colors group-hover:border-primary/40">
                      <ind.icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-faint transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h3 className="mt-7 font-serif text-2xl tracking-tight text-foreground sm:text-[1.7rem]">
                    {ind.name}
                  </h3>
                  <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted">
                    {ind.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== WHY VERITAS ===================== */}
        <section className="relative py-24 sm:py-28">
          <div className="container-edge">
            <p className="kicker" data-reveal>
              / Why Veritas
            </p>
            <h2
              data-lines
              className="mt-5 max-w-3xl font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.02] tracking-tighter text-foreground"
            >
              <span className="line-mask">
                <span className="inline-block">A trusted sales engine,</span>
              </span>
              <span className="line-mask">
                <span className="inline-block">
                  built to <span className="italic text-brand">compound.</span>
                </span>
              </span>
            </h2>

            <div data-reveal-group className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VALUES.map((v) => (
                <div
                  key={v.title}
                  data-reveal-item
                  className="group relative overflow-hidden rounded-4xl border border-hairline bg-card/70 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30"
                >
                  <div className="glow -right-16 -top-16 h-40 w-40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-background text-primary">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <h3 className="relative mt-6 font-serif text-xl tracking-tight text-foreground">
                    {v.title}
                  </h3>
                  <p className="relative mt-3 text-pretty text-[0.95rem] leading-relaxed text-muted">
                    {v.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== PILLARS ===================== */}
        <section
          id="pillars"
          className="relative overflow-hidden border-y border-hairline bg-elevated/30 py-24 sm:py-32"
        >
          <div
            data-parallax
            data-speed="8"
            className="pointer-events-none absolute inset-0 -z-10 opacity-40 ticks"
          />
          <div className="glow left-[-8rem] top-1/3 h-96 w-96" />
          <div className="container-edge">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="kicker" data-reveal>
                  / Culture
                </p>
                <h2
                  data-lines
                  className="mt-5 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-[1.02] tracking-tighter text-foreground"
                >
                  <span className="line-mask">
                    <span className="inline-block">Six pillars hold</span>
                  </span>
                  <span className="line-mask">
                    <span className="inline-block">
                      the whole <span className="italic text-brand">house</span>{" "}
                      up.
                    </span>
                  </span>
                </h2>
              </div>
              <p data-reveal className="max-w-xs text-pretty text-sm leading-relaxed text-muted">
                The non-negotiables that shape how we hire, sell and show up — for
                our team and for every client we represent.
              </p>
            </div>

            <div data-reveal-group className="mt-16 grid gap-x-12 gap-y-2 md:grid-cols-2">
              {PILLARS.map((p) => (
                <div
                  key={p.n}
                  data-reveal-item
                  className="group flex items-start gap-6 border-t border-hairline py-8 transition-colors hover:border-primary/40"
                >
                  <span className="font-mono text-xs tabular-nums text-primary/70 pt-2">
                    {p.n}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-[1.7rem]">
                      {p.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-pretty leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== STORY + MISSION/VISION ===================== */}
        <section id="story" className="relative py-24 sm:py-32">
          <div className="container-edge">
            <div className="grid gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
              <div>
                <p className="kicker" data-reveal>
                  / Our Story
                </p>
                <h2
                  data-lines
                  className="mt-5 font-serif text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.04] tracking-tighter text-foreground"
                >
                  <span className="line-mask">
                    <span className="inline-block">From a doorstep</span>
                  </span>
                  <span className="line-mask">
                    <span className="inline-block">
                      to a regional{" "}
                      <span className="italic text-brand">engine.</span>
                    </span>
                  </span>
                </h2>
                <div className="mt-7 space-y-5 text-pretty text-lg leading-relaxed text-muted">
                  <p data-reveal>
                    Founded on{" "}
                    <span className="text-foreground">1 April 2024</span>, Veritas
                    began where its founder did — on the doorstep. From practical,
                    door-to-door experience and{" "}
                    <span className="text-foreground">zero starting capital</span>,
                    every gain was reinvested into people, training and
                    operational support.
                  </p>
                  <p data-reveal>
                    That discipline is why the engine now scales across
                    industries — still anchored by the values it started with:{" "}
                    <span className="text-foreground">
                      integrity, compassion and accountability.
                    </span>
                  </p>
                </div>

                {/* values chips */}
                <div data-reveal-group className="mt-9 flex flex-wrap gap-3">
                  {["Integrity", "Compassion", "Accountability"].map((val) => (
                    <span
                      key={val}
                      data-reveal-item
                      className="rounded-full border border-hairline bg-card px-5 py-2.5 font-serif text-lg tracking-tight text-foreground"
                    >
                      {val}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mission / Vision panels */}
              <div className="flex flex-col gap-6">
                <div
                  data-reveal
                  className="relative overflow-hidden rounded-4xl border border-hairline bg-card/70 p-9"
                >
                  <div className="glow -right-12 -top-12 h-44 w-44 opacity-60" />
                  <p className="relative kicker text-primary/70">Mission</p>
                  <p className="relative mt-5 font-serif text-[1.6rem] leading-snug tracking-tight text-foreground">
                    Deliver consistent, scalable sales outcomes while developing
                    high-performing sales professionals equipped for long-term
                    success.
                  </p>
                </div>
                <div
                  data-reveal
                  className="relative overflow-hidden rounded-4xl border border-primary/25 bg-primary/[0.06] p-9"
                >
                  <p className="relative kicker text-primary/80">Vision</p>
                  <p className="relative mt-5 font-serif text-[1.6rem] leading-snug tracking-tight text-foreground">
                    Become a leading regional sales organisation — transforming
                    direct sales through trust, operational excellence and people
                    development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STATS ===================== */}
        <section className="relative border-y border-hairline bg-elevated/30 py-20">
          <div className="container-edge">
            <div
              data-reveal-group
              className="grid grid-cols-2 gap-y-12 lg:grid-cols-4"
            >
              {STATS.map((s) => (
                <div key={s.label} data-reveal-item className="text-center lg:text-left">
                  <p className="font-serif text-[clamp(2.8rem,6vw,4.5rem)] font-medium leading-none tracking-tighter text-foreground tnum">
                    <span
                      data-counter
                      data-value={s.value}
                      data-suffix={s.suffix}
                      data-plain={s.plain ? "true" : "false"}
                    >
                      0
                    </span>
                  </p>
                  <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section id="faq" className="relative py-24 sm:py-32">
          <div className="container-edge">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <p className="kicker" data-reveal>
                  / FAQ
                </p>
                <h2
                  data-lines
                  className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.04] tracking-tighter text-foreground"
                >
                  <span className="line-mask">
                    <span className="inline-block">Questions,</span>
                  </span>
                  <span className="line-mask">
                    <span className="inline-block italic text-brand">
                      answered.
                    </span>
                  </span>
                </h2>
              </div>

              <div data-reveal>
                <Accordion type="single" collapsible defaultValue="item-0">
                  {FAQ.map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger>{item.q}</AccordionTrigger>
                      <AccordionContent>{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== CONTACT / CTA ===================== */}
        <section id="contact" className="relative pb-28 pt-8">
          <div className="container-edge">
            <div
              data-reveal
              className="relative overflow-hidden rounded-[2.5rem] border border-border bg-elevated px-7 py-16 text-center shadow-[0_50px_120px_-60px_rgba(40,28,90,0.45)] sm:px-16 sm:py-24"
            >
              <div data-parallax data-speed="6" className="pointer-events-none absolute inset-0 -z-10 opacity-40 ticks" />
              <div className="glow left-[30%] top-0 h-80 w-[34rem] -translate-x-1/2" />
              <div className="glow-violet right-[24%] top-4 h-72 w-[30rem]" />

              <Badge variant="primary" className="mx-auto">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Let&rsquo;s talk results
              </Badge>

              <h2 className="mx-auto mt-7 max-w-3xl font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] font-medium leading-[0.98] tracking-tightest text-foreground">
                Turn performance into{" "}
                <span className="italic text-brand">revenue.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
                Tell us your targets. We&rsquo;ll build the sales engine — and
                you&rsquo;ll only pay for the results it delivers.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <div data-magnetic>
                  <Button asChild size="lg">
                    <a href="tel:+6589220932">
                      <Phone className="h-4 w-4" /> +65 8922 0932
                    </a>
                  </Button>
                </div>
                <Button asChild variant="outline" size="lg">
                  <a href="#top">Start a conversation</a>
                </Button>
              </div>

              <p className="mt-10 font-mono text-[0.66rem] uppercase tracking-[0.24em] text-faint">
                Veritas Organisation Pte. Ltd. · Singapore · Founded 2024
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
