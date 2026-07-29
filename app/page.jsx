import Link from "next/link";
import HomeRedirect from "@/components/HomeRedirect";

const PUZZLE_CARDS = [
  { slug: "2x2", emoji: "🎲", title: "2x2 Pocket", desc: "มุมล้วน ๆ — LBL จากสูตร 3x3 + Ortega PBL ครบ 5 เคส" },
  { slug: "3x3", emoji: "🧩", title: "3x3 Classic", desc: "Beginner 7 Steps → CFOP ระดับแข่ง (F2L · OLL · PLL ครบ 21 เคส)" },
  { slug: "4x4", emoji: "🔷", title: "4x4 Revenge", desc: "Reduction: ประกอบ Center จับคู่ขอบ + สูตร Parity ทั้งสอง" },
  { slug: "pyraminx", emoji: "🔺", title: "Pyraminx", desc: "แก้จริงแค่ขอบ 6 ชิ้น — Last 3 Edges ครบทุกเคส" },
  { slug: "megaminx", emoji: "⭐", title: "Megaminx", desc: "3x3 ฉบับ 12 หน้า — ดาว, S2L และ Last Layer ทีละขั้น" },
];

export const metadata = {
  title: "SpeedcubePro — คู่มือและสูตรเล่นรูบิคทุกประเภท",
  description:
    "คู่มือและสูตรเล่นรูบิคทุกประเภท — 3x3 ตั้งแต่ Beginner 7 ขั้นตอนถึง CFOP (F2L, OLL, PLL), 2x2 Ortega, 4x4 Parity, Pyraminx, Megaminx พร้อม 3D Simulator",
  openGraph: {
    title: "SpeedcubePro — คู่มือและสูตรเล่นรูบิคทุกประเภท",
    description: "คู่มือและสูตรเล่นรูบิคครบทุกลูก 2x2 · 3x3 (CFOP ระดับแข่ง) · 4x4 · Pyraminx · Megaminx พร้อม 3D Simulator",
  },
  alternates: { canonical: "/" },
};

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
          พร้อมสูตร 2x2 · 4x4 · Pyraminx · Megaminx — ทุกการ์ดสูตรกดดูท่าบนคิวบ์ 3D สมจริงได้ทันที
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/3x3" className="px-6 py-3 rounded-xl bg-neon-green/10 border border-neon-green text-neon-green font-semibold hover:bg-neon-green hover:text-slate-950 transition">
            🎯 เริ่มจากมือใหม่ (3x3)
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
