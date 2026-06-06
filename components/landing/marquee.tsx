const ITEMS = [
  "Energy",
  "Utilities",
  "Telecommunications",
  "Facilities Management",
  "B2B Direct",
  "B2C Direct",
];

export function IndustryMarquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative flex overflow-hidden border-y border-hairline py-7"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="flex w-max shrink-0 animate-marquee items-center">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-serif text-2xl tracking-tight text-foreground/70 sm:text-3xl">
              {item}
            </span>
            <span className="text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
