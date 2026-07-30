import Link from "next/link";
import { PUZZLES } from "@/lib/data.mjs";

// แถบลิงก์ "เล่นลูกอื่นต่อ" ท้ายหน้าแต่ละพัซเซิล — internal link ช่วยทั้งคนอ่านและ SEO
export default function PuzzleLinks({ current }) {
  const others = PUZZLES.filter(p => p.slug !== current);
  return (
    <div className="mt-12 border-t border-slate-800 pt-6">
      <p className="text-sm text-slate-500 mb-3">เล่นลูกอื่นต่อ:</p>
      <div className="flex flex-wrap gap-2">
        {others.map(p => (
          <Link key={p.slug} href={`/${p.slug}`}
            className="px-3.5 py-1.5 rounded-lg border border-slate-700 text-sm text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
            {p.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
