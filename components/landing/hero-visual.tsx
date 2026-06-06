import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

/**
 * The hero's "performance ledger": a measured chart panel.
 * GSAP draws [data-spark] on load and parallaxes the floating chips.
 */
export function HeroVisual() {
  return (
    <div className="relative" data-hero="visual">
      {/* Glow behind the card */}
      <div className="glow -right-10 top-4 h-72 w-72" />

      <div className="relative overflow-hidden rounded-4xl border border-hairline bg-card/95 p-6 backdrop-blur-md shadow-[0_30px_80px_-34px_rgba(40,28,90,0.28)]">
        {/* Panel header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-[0.66rem] uppercase tracking-[0.24em] text-muted">
              Results ledger · live
            </span>
          </div>
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-faint">
            FY&rsquo;26
          </span>
        </div>

        {/* Chart */}
        <div className="ticks mt-6 rounded-2xl border border-hairline/70 bg-background/40 p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-faint">
                Businesses in portfolio
              </p>
              <p className="mt-1 flex items-baseline gap-1 font-serif text-3xl tracking-tight text-foreground">
                <span className="tnum" data-readout data-value="500" data-suffix="+">
                  0
                </span>
                <span className="ml-1 text-base text-primary">▲</span>
              </p>
            </div>
            <Badge variant="primary" className="hidden sm:inline-flex">
              <TrendingUp className="h-3 w-3" /> Compounding
            </Badge>
          </div>

          <svg
            viewBox="0 0 320 150"
            className="mt-4 h-36 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(248 70% 55% / 0.22)" />
                <stop offset="100%" stopColor="hsl(248 70% 55% / 0)" />
              </linearGradient>
              <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2356db" />
                <stop offset="55%" stopColor="#6a34ad" />
                <stop offset="100%" stopColor="#a52e90" />
              </linearGradient>
            </defs>

            {/* baseline ticks */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1={i * 80}
                y1="0"
                x2={i * 80}
                y2="150"
                stroke="hsl(40 11% 15% / 0.6)"
                strokeWidth="1"
              />
            ))}

            {/* area + line: a rising performance curve */}
            <path
              data-spark-fill
              d="M0,128 C40,120 70,96 110,92 C150,88 175,64 210,52 C250,38 285,26 320,12 L320,150 L0,150 Z"
              fill="url(#sparkFill)"
              opacity="0"
            />
            <path
              data-spark
              d="M0,128 C40,120 70,96 110,92 C150,88 175,64 210,52 C250,38 285,26 320,12"
              fill="none"
              stroke="url(#sparkStroke)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle data-spark-dot cx="320" cy="12" r="4" fill="#a52e90" />
          </svg>
        </div>

        {/* mini stat row */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { k: "Model", v: "Pay-per-result" },
            { k: "Channels", v: "B2B · B2C" },
            { k: "Approach", v: "Direct" },
          ].map((s) => (
            <div
              key={s.k}
              className="rounded-xl border border-hairline/70 bg-background/40 px-3 py-3"
            >
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.18em] text-faint">
                {s.k}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{s.v}</p>
            </div>
          ))}
        </div>
      </div>

      {/* floating chip — top (hangs off the top-left corner) */}
      <div
        data-float
        data-speed="2.4"
        className="absolute -left-5 -top-12 hidden rounded-2xl border border-hairline bg-card px-4 py-3 shadow-[0_18px_44px_-20px_rgba(40,28,90,0.32)] backdrop-blur-md sm:block"
      >
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-faint">
          Industries
        </p>
        <p className="font-serif text-2xl tracking-tight text-foreground">
          4 <span className="text-primary">sectors</span>
        </p>
      </div>

      {/* floating chip — bottom (hangs off the bottom-right corner) */}
      <div
        data-float
        data-speed="-1.8"
        className="absolute -bottom-7 -right-3 hidden rounded-2xl border border-primary/25 bg-primary/10 px-4 py-3 shadow-[0_18px_44px_-20px_rgba(40,28,90,0.32)] backdrop-blur-md sm:block"
      >
        <p className="font-mono text-[0.56rem] uppercase tracking-[0.2em] text-primary/80">
          You pay for
        </p>
        <p className="font-serif text-xl tracking-tight text-foreground">
          Results only
        </p>
      </div>
    </div>
  );
}
