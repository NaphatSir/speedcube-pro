"use client";

import { useMemo, useState } from "react";
import { F2L_CASES, F2L_ADV_CASES, F2L_FULL_CASES, F2L_XTRA_CASES } from "@/lib/data.mjs";
import { f2lMiniState, colorizeText, contentMap } from "@/lib/cube.mjs";
import MiniCube from "@/components/MiniCube";
import AlgCard from "@/components/AlgCard";
import { useTopColor } from "@/components/TopColor";
import { ChipGroup, Segmented } from "@/components/ui";

const ALL = "ทั้งหมด";
const SETS = [
  { id: "basic", label: "🎯 ชุดเริ่มต้น (11 เคส)" },
  { id: "full", label: "🏆 Full F2L (41 เคส)" },
  { id: "xtra", label: "🔥 Advanced+Expert (53 เคส)" },
];

// สภาพเคสจิ๋วของแต่ละสูตร — memo ตามชุดเคส+สีบน จะได้ไม่คำนวณใหม่ทุก re-render
function useMiniStates(list, top) {
  return useMemo(() => new Map(list.map(f => [f.name, f2lMiniState(f.alg, top)])), [list, top]);
}

function CaseThumb({ state, name }) {
  return (
    <div className="text-center shrink-0">
      <MiniCube state={state} size={46} title={`เคสตัวอย่างของ ${name}`} />
      <span className="text-[10px] text-slate-500 block -mt-1">เคสตัวอย่าง</span>
    </div>
  );
}

function Cards({ list, top, m }) {
  const states = useMiniStates(list, top);
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map(f => (
        <AlgCard key={f.name} alg={f.alg} accent="text-neon-green" border="hover:border-neon-green">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-white mb-1">{colorizeText(f.name, m)}</h3>
              <p className="text-xs text-slate-400">{colorizeText(f.desc, m)}</p>
            </div>
            <CaseThumb state={states.get(f.name)} name={f.name} />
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

// ตารางเคสแบบกรองตามหมวด + แผนภาพเคสต่อการ์ด (ใช้ทั้งชุด 41 และชุด Advanced/Expert)
function F2LFullBrowser({ cases }) {
  const { top } = useTopColor();
  const [filter, setFilter] = useState(ALL);
  const cats = useMemo(() => [ALL, ...new Set(cases.map(c => c.cat))], [cases]);
  const states = useMiniStates(cases, top);
  const list = cases.filter(c => filter === ALL || c.cat === filter);
  return (
    <div>
      <ChipGroup label="กรองตามหมวด" options={cats} value={filter} onChange={setFilter} className="mb-4" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map(f => (
          <AlgCard key={f.name} alg={f.alg} accent="text-neon-green" border="hover:border-neon-green">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-white mb-1">{f.name}</h3>
                <span className="px-2 py-0.5 rounded-md border border-slate-600 text-[10px] text-slate-400">{f.cat}</span>
              </div>
              <CaseThumb state={states.get(f.name)} name={f.name} />
            </div>
          </AlgCard>
        ))}
      </div>
    </div>
  );
}

// สวิตช์ชุด F2L: เริ่มต้น (5 พื้นฐาน + 6 ขั้นสูง) / Full 41 มาตรฐาน / Advanced+Expert 53 (ชิ้นคาผิดสล็อต)
export function F2LSwitch() {
  const [mode, setMode] = useState("basic");
  return (
    <div>
      <Segmented label="เลือกชุดสูตร F2L" options={SETS} value={mode} onChange={setMode} activeClass="bg-neon-green" className="mb-5 max-w-3xl" />
      {mode === "full" && (
        <>
          <p className="text-xs text-slate-500 mb-4">
            ชุดเต็มมาตรฐาน 41 เคส สูตรแนะนำจาก JPerm — สูตรที่ขึ้นด้วย y คือหมุนลูกแล้วใช้มือซ้าย (L) เก็บสล็อตเดิม
            (ทุกสูตรตรวจกับเอนจินแล้ว: แตะเฉพาะชั้นบน+สล็อตเป้าหมาย ทำแล้วจบ solved จริง และ 41 เคสไม่ซ้ำกัน)
          </p>
          <F2LFullBrowser cases={F2L_FULL_CASES} />
        </>
      )}
      {mode === "xtra" && (
        <>
          <p className="text-xs text-slate-500 mb-4">
            ชุดเสริมจาก JPerm (Section 2-3): เคสที่มีชิ้นคาอยู่ผิดสล็อต / ทั้งคู่ติดอยู่ในสล็อต — Advanced 36 + Expert 17 เคส
            · ชิ้นที่ไม่เกี่ยวกับเคส (สล็อตที่ยังไม่เสร็จ) เป็นสีอะไรก็ได้ ดูเฉพาะคู่มุม-ขอบเป้าหมายกับสล็อตที่มันคาอยู่
            (ทุกสูตรตรวจแล้ว: ทำจากเคสแล้วจบ solved จริง และไม่แตะ Cross/สล็อตอื่นนอกเหนือจากที่เคสเกี่ยวข้อง)
          </p>
          <F2LFullBrowser cases={F2L_XTRA_CASES} />
        </>
      )}
      {mode === "basic" && (
        <>
          <F2LBasicCards />
          <F2LAdvSection />
        </>
      )}
    </div>
  );
}
