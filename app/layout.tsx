import type { Metadata, Viewport } from "next";
import { Playfair_Display, Jost, Tiro_Devanagari_Hindi, Hind } from "next/font/google";
import "./globals.css";

/* Fonts self-hosted by Next (no render-blocking Google Fonts request) */
const display = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--f-display" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--f-sans" });
const deva = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", display: "swap", variable: "--f-deva" });
/* Hindi body text ke liye saaf Devanagari sans (Jost mein Devanagari nahi hai) */
const devaSans = Hind({ subsets: ["devanagari"], weight: ["400", "500", "600"], display: "swap", variable: "--f-deva-sans" });

export const metadata: Metadata = {
  title: "सौम्या संग अमन | शुभ विवाह",
  description: "सौम्या और अमन के शुभ विवाह का निमंत्रण: 19 से 22 फ़रवरी 2027, द रोज़ पैलेस, जयपुर",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#260810",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi-IN" className={`${display.variable} ${sans.variable} ${deva.variable} ${devaSans.variable}`}>
      <head>
        <link rel="preload" as="image" href="/ganesh-ji.webp" type="image/webp" />
      </head>
      <body>{children}</body>
    </html>
  );
}
