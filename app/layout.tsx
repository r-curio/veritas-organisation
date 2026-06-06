import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veritas-organisation.sg"),
  title: {
    default: "Veritas Organisation — Performance-Driven Sales · Singapore",
    template: "%s · Veritas Organisation",
  },
  description:
    "Veritas Organisation Pte. Ltd. is Singapore's results-based sales engine — generating scalable B2B & B2C revenue for service businesses across energy, utilities, telecommunications and facilities management. You only pay for measurable results.",
  keywords: [
    "sales outsourcing Singapore",
    "performance-based sales",
    "direct sales",
    "B2B sales",
    "B2C sales",
    "energy",
    "utilities",
    "telecommunications",
    "facilities management",
  ],
  authors: [{ name: "Veritas Organisation Pte. Ltd." }],
  openGraph: {
    title: "Veritas Organisation — Performance-Driven Sales · Singapore",
    description:
      "Pay for performance, not promises. Singapore's results-based sales engine for service businesses.",
    type: "website",
    locale: "en_SG",
    siteName: "Veritas Organisation",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2356db"/><stop offset="0.52" stop-color="#6a34ad"/><stop offset="1" stop-color="#a52e90"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="#ffffff"/><path d="M5 6 L16 27 L27 6 L21.5 6 L16 17 L10.5 6 Z" fill="url(#v)"/></svg>`
          ),
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${hanken.variable} ${mono.variable}`}
    >
      <body suppressHydrationWarning className="grain font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
