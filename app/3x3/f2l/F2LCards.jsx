"use client";

import { F2L_CASES, F2L_ADV_CASES } from "@/lib/data.mjs";
import { f2lMiniState, colorizeText, contentMap } from "@/lib/cube.mjs";
import MiniCube from "@/components/MiniCube";
import AlgCard from "@/components/AlgCard";
import { useTopColor } from "@/components/TopColor";

function Cards({ list, top, m }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map(f => (
        <AlgCard key={f.name} alg={f.alg} accent="text-neon-green" border="hover:border-neon-green">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-white mb-1">{colorizeText(f.name, m)}</h3>
              <p className="text-xs text-slate-400">{colorizeText(f.desc, m)}</p>
            </div>
            <div className="text-center shrink-0">
              <MiniCube state={f2lMiniState(f.alg, top)} size={46} title="เคสตัวอย่าง" />
              <span className="text-[10px] text-slate-500 block -mt-1">เคสตัวอย่าง</span>
            </div>
          </div>
        </AlgCard>
      ))}
    </div>
  );
}

export function F2LBasicCards() {
  const { top } = useTopColor();
  return <Cards list={F2L_CASES} top={top} m={contentMap(top)} />;
}

export function F2LAdvSection() {
  const { top } = useTopColor();
  const m = contentMap(top);
  return (
    <>
      <h2 className="text-lg font-bold text-white mb-1 mt-8">🚀 F2L ขั้นสูง <span className="text-sm font-normal text-slate-400">(ทริกเกอร์ + ใส่สล็อตหลังไม่หมุนลูก + เคสยาก)</span></h2>
      <p className="text-sm text-slate-400 mb-4">{colorizeText("การหมุนลูก (y) ทุกครั้งทำให้เสียจังหวะและหลุด Look-Ahead — เคสชุดนี้เก็บทุกอย่างด้วย R / U / F โดยไม่ต้องหมุนลูกเลย (คำอธิบายอิงวิธีถือจริง: เหลืองบน-ขาวล่าง)", m)}</p>
      <Cards list={F2L_ADV_CASES} top={top} m={m} />
    </>
  );
}
