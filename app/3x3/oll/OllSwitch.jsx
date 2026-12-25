"use client";

import { useState } from "react";
import { OLL_CASES, OLL_FULL_CASES } from "@/lib/data.mjs";
import CaseBrowser from "@/components/CaseBrowser";

// สลับชุด OLL: 2-Look (10 เคส จำง่าย ครอบคลุมทุกสถานการณ์) กับ Full 57 เคสระดับแข่ง
export default function OllSwitch() {
  const [full, setFull] = useState(false);
  const btn = active =>
    `flex-1 py-2.5 px-3 rounded-xl font-bold text-sm transition ${
      active ? "bg-neon-yellow text-slate-950" : "text-slate-400 hover:text-white"
    }`;
  return (
    <div>
      <div role="group" aria-label="เลือกชุดสูตร OLL" className="flex gap-2 mb-5 bg-slate-900 border border-slate-700 rounded-2xl p-1.5 max-w-xl">
        <button onClick={() => setFull(false)} aria-pressed={!full} className={btn(!full)}>🎯 2-Look (10 เคส — แนะนำเริ่ม)</button>
        <button onClick={() => setFull(true)} aria-pressed={full} className={btn(full)}>🏆 Full OLL (ครบ 57 เคส)</button>
      </div>
      {full && (
        <p className="text-xs text-slate-500 mb-4">
          ชุดเต็มสำหรับระดับแข่ง — จบ OLL ในสูตรเดียวเสมอ · จัดกลุ่มตามรูปทรงที่เห็นบนหน้าบนเพื่อฝึกมองเคส
          (ทุกสูตรตรวจกับเอนจินแล้วว่าเป็น last-layer แท้และ 57 เคสไม่ซ้ำกัน)
        </p>
      )}
      <CaseBrowser key={full ? "full" : "2look"} cases={full ? OLL_FULL_CASES : OLL_CASES} kind="oll" accent="yellow" />
    </div>
  );
}
