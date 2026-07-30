"use client";

import { useMemo, useState } from "react";
import { F2L_CASES, F2L_ADV_CASES, F2L_FULL_CASES } from "@/lib/data.mjs";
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

// ชุดเต็ม 41 เคสมาตรฐาน (speedsolving wiki) — กรองตามหมวด + แผนภาพเคสต่อการ์ด
function F2LFullBrowser() {
  const { top } = useTopColor();
  const [filter, setFilter] = useState("ทั้งหมด");
  const cats = useMemo(() => ["ทั้งหมด", ...new Set(F2L_FULL_CASES.map(c => c.cat))], []);
  const list = F2L_FULL_CASES.filter(c => filter === "ทั้งหมด" || c.cat === filter);
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {cats.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
              cat === filter ? "bg-white text-slate-950 border-white" : "border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white"
            }`}>{cat}</button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map(f => (
          <AlgCard key={f.name} alg={f.alg} accent="text-neon-green" border="hover:border-neon-green">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-white mb-1">{f.name}</h3>
                <span className="px-2 py-0.5 rounded-md border border-slate-600 text-[10px] text-slate-400">{f.cat}</span>
              </div>
              <div className="text-center shrink-0">
                <MiniCube state={f2lMiniState(f.alg, top)} size={46} title="เคสตัวอย่าง" />
                <span className="text-[10px] text-slate-500 block -mt-1">เคสตัวอย่าง</span>
              </div>
            </div>
          </AlgCard>
        ))}
      </div>
    </div>
  );
}

// สวิตช์ชุด F2L: เริ่มต้น (5 พื้นฐาน + 6 ขั้นสูง) กับ Full 41 เคสมาตรฐาน
export function F2LSwitch() {
  const [full, setFull] = useState(false);
  const btn = active =>
    `flex-1 py-2.5 px-3 rounded-xl font-bold text-sm transition ${
      active ? "bg-neon-green text-slate-950" : "text-slate-400 hover:text-white"
    }`;
  return (
    <div>
      <div className="flex gap-2 mb-5 bg-slate-900 border border-slate-700 rounded-2xl p-1.5 max-w-xl">
        <button onClick={() => setFull(false)} className={btn(!full)}>🎯 ชุดเริ่มต้น (11 เคส — แนะนำเริ่ม)</button>
        <button onClick={() => setFull(true)} className={btn(full)}>🏆 Full F2L (ครบ 41 เคส)</button>
      </div>
      {full ? (
        <>
          <p className="text-xs text-slate-500 mb-4">
            ชุดเต็มมาตรฐาน 41 เคส เรียงตามหมวดการมองเคส — สูตรที่ขึ้นด้วย y&apos;/d คือหมุนลูกก่อนแล้วเก็บสล็อตซึ่งย้ายไปด้านหลังด้วยมือขวา
            (ทุกสูตรตรวจกับเอนจินแล้ว: แตะเฉพาะชั้นบน+สล็อตเป้าหมาย ทำแล้วจบ solved จริง และ 41 เคสไม่ซ้ำกัน)
          </p>
          <F2LFullBrowser />
        </>
      ) : (
        <>
          <F2LBasicCards />
          <F2LAdvSection />
        </>
      )}
    </div>
  );
}
