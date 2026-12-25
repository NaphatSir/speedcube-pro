import Link from "next/link";
import HomeRedirect from "@/components/HomeRedirect";
import { pageMeta } from "@/lib/site.mjs";

const PUZZLE_CARDS = [
  { slug: "2x2", emoji: "🎲", title: "2x2 Pocket", desc: "มุมล้วน ๆ — LBL จากสูตร 3x3 + Ortega PBL ครบ 5 เคส" },
  { slug: "3x3", emoji: "🧩", title: "3x3 Classic", desc: "Beginner 7 Steps → CFOP ระดับแข่ง (F2L ครบ 94 · OLL ครบ 57 · PLL ครบ 21 เคส)" },
  { slug: "4x4", emoji: "🔷", title: "4x4 Revenge", desc: "Reduction: ประกอบ Center จับคู่ขอบ + สูตร Parity ทั้งสอง" },
  { slug: "5x5", emoji: "🟦", title: "5x5 Professor", desc: "Reduction ต่อจาก 4x4 — Center 3x3, จับคู่ขอบ 3 ชิ้น และสูตรปีกกลับด้าน" },
  { slug: "6x6", emoji: "🟪", title: "6x6", desc: "ลูกคู่ขนาดใหญ่ — Center 4x4, ขอบ 4 ชิ้น พร้อม OLL / PLL Parity แบบเพียว" },
  { slug: "7x7", emoji: "🟧", title: "7x7", desc: "ใหญ่สุดของ WCA — Center 5x5, ขอบ 5 ชิ้น ใช้หลักเดียวกับ 5x5 ทุกขั้น" },
  { slug: "pyraminx", emoji: "🔺", title: "Pyraminx", desc: "แก้จริงแค่ขอบ 6 ชิ้น — Last 3 Edges ครบทุกเคส" },
  { slug: "megaminx", emoji: "⭐", title: "Megaminx", desc: "3x3 ฉบับ 12 หน้า — ดาว, S2L และ Last Layer ทีละขั้น" },
  { slug: "skewb", emoji: "💠", title: "Skewb", desc: "ลูกบาศก์หมุนเฉียง — หน้าแรก, มุมบน และ Centers ด้วยสูตรพิสูจน์แล้ว" },
  { slug: "square1", emoji: "🌀", title: "Square-1", desc: "ลูกเปลี่ยนทรง — คืนทรงลูกบาศก์แล้วจัดมุม/ขอบทีละชั้น" },
  { slug: "clock", emoji: "🕐", title: "Clock", desc: "นาฬิกา 18 เข็ม — วิธีแก้แบบเป็นระบบ ไม่ต้องจำเคส" },
];

export const metadata = pageMeta({
  title: "SpeedcubePro — สูตรเล่นรูบิคครบวงจร",
  description:
    "คู่มือและสูตรเล่นรูบิคทุกประเภท — 3x3 ตั้งแต่ Beginner 7 ขั้นตอนถึง CFOP (F2L, OLL, PLL), 2x2 Ortega, 4x4 Parity, 5x5-7x7 Reduction, Pyraminx, Megaminx, Skewb, Square-1, Clock พร้อม 3D Simulator และตัวจับเวลา",
  path: "/",
});

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <HomeRedirect />
      <section className="pt-14 pb-12 text-center">
        <p className="font-orbitron text-neon-cyan text-sm tracking-[.3em] mb-3">RUBIK&apos;S MASTER GUIDE</p>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          เล่นรูบิคจาก <span className="text-neon-green">ศูนย์</span><br className="md:hidden" />
          {" "}สู่ระดับ <span className="text-neon-yellow neon-text-yellow">แข่งขัน CFOP</span>
        </h1>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          คู่มือสอนเล่นรูบิคครบทุกลูก ตั้งแต่ Beginner 7 Steps จนถึงสูตรแข่ง F2L / OLL / PLL
          พร้อมสูตร 2x2 · 4x4 · 5x5 · 6x6 · 7x7 · Pyraminx · Megaminx · Skewb · Square-1 · Clock — ทุกการ์ดสูตรกดดูท่าบนคิวบ์ 3D สมจริงได้ทันที
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/3x3" className="px-6 py-3 rounded-xl bg-neon-green/10 border border-neon-green text-neon-green font-semibold hover:bg-neon-green hover:text-slate-950 transition">
            🎯 เริ่มจากมือใหม่ (3x3)
          </Link>
          <Link href="/timer" className="px-6 py-3 rounded-xl bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-semibold hover:bg-neon-cyan hover:text-slate-950 transition">
            ⏱ จับเวลา + Scramble
          </Link>
          <Link href="/3x3/pll" className="px-6 py-3 rounded-xl bg-neon-pink/10 border border-neon-pink text-neon-pink font-semibold hover:bg-neon-pink hover:text-slate-950 transition">
            🎲 ฝึกสุ่มเคส OLL / PLL
          </Link>
        </div>
      </section>

      <section className="pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PUZZLE_CARDS.map(p => (
            <Link key={p.slug} href={`/${p.slug}`}
              className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 hover:border-neon-cyan hover:shadow-glow-cyan transition block">
              <div className="text-3xl mb-3">{p.emoji}</div>
              <h2 className="font-bold text-white text-lg mb-1.5">{p.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">{p.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
