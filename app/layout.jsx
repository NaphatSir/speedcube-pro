import { Kanit, Orbitron } from "next/font/google";
import Nav from "@/components/Nav";
import { TopColorProvider } from "@/components/TopColor";
import "./globals.css";

const kanit = Kanit({
  subsets: ["thai", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-kanit",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-orbitron",
});

import { SITE_URL } from "@/lib/site.mjs";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SpeedcubePro — สูตรเล่นรูบิคครบวงจร",
    template: "%s | SpeedcubePro",
  },
  description:
    "คู่มือและสูตรเล่นรูบิคทุกประเภท — 3x3 ตั้งแต่ Beginner 7 ขั้นตอนถึง CFOP (F2L 94, OLL 57, PLL 21 เคส), 2x2 Ortega, 4x4 Parity, Pyraminx, Megaminx, Skewb, Square-1, Clock พร้อม 3D Simulator",
  keywords: ["Speedcube", "Rubik", "สูตรเล่นรูบิค", "2x2", "3x3", "4x4", "Pyraminx", "Megaminx", "Skewb", "Square-1", "Clock", "CFOP", "F2L", "OLL", "PLL", "Speedcubing Thailand"],
  openGraph: {
    type: "website",
    siteName: "SpeedcubePro",
    title: "SpeedcubePro — สูตรเล่นรูบิคครบวงจร",
    description: "คู่มือและสูตรเล่นรูบิคครบทุกลูก 2x2 · 3x3 (CFOP ระดับแข่ง) · 4x4 · Pyraminx · Megaminx · Skewb · Square-1 · Clock พร้อม 3D Simulator",
    url: SITE_URL,
    images: [`${SITE_URL}/og-image.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpeedcubePro — สูตรเล่นรูบิคครบวงจร",
    description: "คู่มือและสูตรเล่นรูบิคครบทุกลูก พร้อม 3D Simulator สมจริง",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export const viewport = { themeColor: "#0f172a" };

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SpeedcubePro",
  url: SITE_URL,
  description: "ศูนย์รวมคู่มือและสูตรเล่นรูบิคทุกประเภท พร้อม 3D Simulator",
  inLanguage: "th",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className={`${kanit.variable} ${orbitron.variable} min-h-screen flex flex-col`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <TopColorProvider>
          <Nav />
          <main className="flex-1">{children}</main>
        </TopColorProvider>
        <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
          <p className="font-orbitron">SPEEDCUBE<span className="text-neon-cyan">PRO</span> — Multi-Puzzle Master & CFOP Guide</p>
          <p className="mt-1">ฝึกทุกวัน แล้ว Sub-20 จะมาหาคุณเอง 🧩</p>
          <p className="mt-2 text-xs text-slate-600">Created by <span className="text-slate-400 font-semibold">OngOng</span></p>
        </footer>
      </body>
    </html>
  );
}
