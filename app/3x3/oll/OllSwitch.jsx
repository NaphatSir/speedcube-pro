"use client";

import { useState } from "react";
import { OLL_CASES, OLL_FULL_CASES } from "@/lib/data.mjs";
import CaseBrowser from "@/components/CaseBrowser";
import { Segmented } from "@/components/ui";

const SETS = [
  { id: "2look", label: "🎯 2-Look (10 เคส — แนะนำเริ่ม)", cases: OLL_CASES },
  { id: "full", label: "🏆 Full OLL (ครบ 57 เคส)", cases: OLL_FULL_CASES },
];

// สลับชุด OLL: 2-Look (10 เคส จำง่าย ครอบคลุมทุกสถานการณ์) กับ Full 57 เคสระดับแข่ง
export default function OllSwitch() {
  const [set, setSet] = useState("2look");
  return (
    <div>
      <Segmented label="เลือกชุดสูตร OLL" options={SETS} value={set} onChange={setSet} className="mb-5 max-w-xl" />
      {set === "full" && (
        <p className="text-xs text-slate-500 mb-4">
          ชุดเต็มสำหรับระดับแข่ง — จบ OLL ในสูตรเดียวเสมอ · จัดกลุ่มตามรูปทรงที่เห็นบนหน้าบนเพื่อฝึกมองเคส
          (ทุกสูตรตรวจกับเอนจินแล้วว่าเป็น last-layer แท้และ 57 เคสไม่ซ้ำกัน)
        </p>
      )}
      {/* key = รีเซ็ตตัวกรอง/โหมดเมื่อสลับชุด (หมวดของสองชุดไม่เหมือนกัน) */}
      <CaseBrowser key={set} cases={SETS.find(s => s.id === set).cases} kind="oll" accent="yellow" />
    </div>
  );
}
