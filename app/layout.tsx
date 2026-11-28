import type { Metadata, Viewport } from "next";
import { Playfair_Display, Jost, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

/* Fonts self-hosted by Next (no render-blocking Google Fonts request) */
const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--f-display" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--f-sans" });
const deva = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", display: "swap", variable: "--f-deva" });

export const metadata: Metadata = {
  title: "Somya weds Aman",
  description: "Shubh Vivah ka nimantran - 21 February 2027, Jaipur",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#260810",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-IN" className={`${display.variable} ${sans.variable} ${deva.variable}`}>
      <head>
        <link rel="preload" as="image" href="/ganesh-ji.webp" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
