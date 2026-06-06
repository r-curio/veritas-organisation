import { cn } from "@/lib/utils";

/**
 * Veritas mark — a bold "V" filled with the brand's blue → violet → magenta
 * gradient, echoing the company logo.
 */
export function VeritasMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="Veritas Organisation"
    >
      <defs>
        <linearGradient id="veritasV" x1="0" y1="0.1" x2="1" y2="0.95">
          <stop offset="0" stopColor="#2356db" />
          <stop offset="0.52" stopColor="#6a34ad" />
          <stop offset="1" stopColor="#a52e90" />
        </linearGradient>
      </defs>
      <path
        d="M4 6.5 L20 34 L36 6.5 L27.5 6.5 L20 21.5 L12.5 6.5 Z"
        fill="url(#veritasV)"
      />
    </svg>
  );
}

export function Wordmark({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <VeritasMark />
      <div className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-foreground">
          Veritas
        </span>
        {!compact && (
          <span className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.32em] text-faint">
            Organisation
          </span>
        )}
      </div>
    </div>
  );
}
