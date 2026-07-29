import Link from "next/link";
import { PBL_CASES, OCLL_SHORTCUTS } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";

export const metadata = {
  title: "สูตรเล่นรูบิค 2x2 — LBL & Ortega PBL",
  description:
    "วิธีเล่นรูบิค 2x2 สำหรับมือใหม่: ชั้นแรกด้วย Sexy Move, OLL มุม 7 เคส, สลับมุมด้วย Jb-Perm และสูตร Ortega PBL ครบ 5 เคส พร้อม 3D Simulator",
  openGraph: {
    title: "สูตรเล่นรูบิค 2x2 — LBL & Ortega PBL",
    description: "วิธีเล่นรูบิค 2x2 มือใหม่และขั้นสูง Ortega PBL ครบ 5 เคส พร้อม 3D Simulator",
  },
  alternates: { canonical: "/2x2" },
};

export default function Page2x2() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">รูบิค 2x2 (Pocket Cube)</h1>
      <p className="text-slate-400 mb-4">
        2x2 คือ <span className="text-white font-semibold">มุมของ 3x3 ล้วน ๆ</span> — ไม่มีขอบ ไม่มี center
        ทุกสูตรเกี่ยวกับมุมที่เรียนจาก 3x3 ใช้ได้ทันที (สูตรทุกตัวในหน้านี้ตรวจกับเอนจินแล้วโดยดูเฉพาะมุม)
      </p>

      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <AlgCard alg="R U R' U'" puzzle="2x2x2" accent="text-neon-cyan" border="hover:border-neon-cyan">
          <h2 className="font-bold text-neon-cyan">1) ชั้นแรก</h2>
          <p className="text-sm text-slate-300 leading-relaxed">ทำหน้าล่างครบ 4 มุมโดยสีข้างตรงกัน — วิธีเดียวกับขั้นที่ 2 ของ Beginner 3x3: เอามุมมาไว้บนขวา-หน้าเหนือช่องเป้าหมาย แล้ววน Sexy Move จนหล่นถูกด้าน</p>
        </AlgCard>
        <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 hover:border-neon-cyan transition">
          <h2 className="font-bold text-neon-cyan mb-2">2) หงายมุมชั้นบน (OLL)</h2>
          <p className="text-sm text-slate-300 leading-relaxed">เคสเหมือนขั้นที่ 5 ของ Beginner 3x3 เป๊ะ — ใช้ตาราง 7 เคส (สูตร 7 / สูตร 8 + คอมโบ) ได้ตรง ๆ เพราะ 2x2 ไม่มีขอบให้สนใจอยู่แล้ว</p>
          <Link href="/3x3#ocll" className="inline-block mt-3 px-3 py-1.5 rounded-lg border border-slate-600 text-xs text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
            ⚡ ไปที่ตาราง 7 เคส (3x3 ขั้น 5)
          </Link>
        </div>
        <AlgCard alg="R U R' F' R U R' U' R' F R2 U' R' U'" puzzle="2x2x2" accent="text-neon-cyan" border="hover:border-neon-cyan" diagram>
          <h2 className="font-bold text-neon-cyan">3) สลับมุมชั้นบน</h2>
          <p className="text-sm text-slate-300 leading-relaxed">หาด้านที่มุมคู่สีเหมือนกัน (Headlights) หันไปซ้ายแล้วทำ Jb-Perm — ไม่มี Headlights ก็ทำสูตร 1 รอบก่อน</p>
        </AlgCard>
      </div>

      <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 mb-8">
        <h2 className="font-bold text-white mb-1">🏆 ขั้นสูง: Ortega PBL — สลับมุมสองชั้นพร้อมกันในสูตรเดียว</h2>
        <p className="text-xs text-slate-400 mb-4">ทำหน้าแรกแบบไม่ต้องให้สีข้างตรง (เร็วกว่ามาก) → OLL → จบด้วย PBL ตามเคสข้างล่าง (บน/ล่าง = ชั้นบนสลับแบบไหน / ชั้นล่างสลับแบบไหน)</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {PBL_CASES.map(c => (
            <AlgCard key={c.name} alg={c.alg} puzzle="2x2x2" accent="text-neon-cyan" border="hover:border-neon-cyan" diagram>
              <p className="text-xs text-slate-400">{c.name}{c.note ? ` — ${c.note}` : ""}</p>
            </AlgCard>
          ))}
        </div>
      </div>

      <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6">
        <h2 className="font-bold text-white mb-3">สูตรมุม 7 เคส (ใช้ร่วมกับ 3x3 ขั้น 5)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {OCLL_SHORTCUTS.map(c => (
            <AlgCard key={c.name} alg={c.alg} puzzle="2x2x2" accent="text-neon-yellow" border="hover:border-neon-yellow" diagram>
              <p className="text-[11px] font-bold text-slate-100 text-center">{c.name}<span className="block alg-code text-neon-yellow mt-0.5">{c.combo}</span></p>
            </AlgCard>
          ))}
        </div>
      </div>
    </div>
  );
}
