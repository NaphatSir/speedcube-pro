import { PLL_CASES } from "@/lib/data.mjs";
import CaseBrowser from "@/components/CaseBrowser";
import { ColorText } from "@/components/TopColor";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สูตร PLL ครบ 21 เคสแข่ง — 3x3",
  description:
    "รวมสูตร PLL ครบ 21 เคสมาตรฐานการแข่งขัน พร้อมแผนภาพลูกศรการสลับชิ้นคำนวณจากเอนจินจริง โหมด Flashcard และ 3D Simulator",
  path: "/3x3/pll",
});

export default function PLLPage() {
  return (
    <div>
      <h2 className="text-xl font-bold text-neon-pink mb-1">
        PLL — Permute Last Layer <span className="text-sm font-normal text-slate-400">(สลับชิ้นชั้นบนสุด — ครบ 21 เคสแข่ง)</span>
      </h2>
      <p className="text-xs text-slate-500 mb-5">
        <ColorText>แผนภาพ = มองหน้าเหลืองจากด้านบน (ด้านล่างของภาพ = หน้าที่หันเข้าหาตัว)</ColorText> · <span className="text-cyan-500 font-bold">ลูกศรฟ้า</span> = ขอบ (Edge) สลับตำแหน่ง · <span className="text-pink-500 font-bold">ลูกศรชมพู</span> = มุม (Corner) สลับตำแหน่ง
      </p>
      <CaseBrowser cases={PLL_CASES} kind="pll" accent="pink" />
    </div>
  );
}
