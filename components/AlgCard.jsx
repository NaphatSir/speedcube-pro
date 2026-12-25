"use client";

import { useState } from "react";
import Twisty from "./Twisty";
import { useTopColor } from "./TopColor";

// โหมดกางแบน 2D ของ cubing.js มีเฉพาะทรงลูกบาศก์ — ลูกอื่นใช้มุมมอง 3D แทน
const HAS_2D = new Set(["2x2x2", "3x3x3", "4x4x4", "5x5x5", "6x6x6", "7x7x7"]);

/**
 * การ์ดสูตรมาตรฐาน: แผนภาพ/รายละเอียด + ปุ่มเปิด 3D player ตั้งเคสให้อัตโนมัติ (setup-anchor end)
 * diagram = โชว์รูปเคสตัวอย่างแบบ 2D (สภาพก่อนทำสูตร คำนวณจากสูตรจริง) บนการ์ดตลอดเวลา
 * diagramSvg = SVG string ที่วาดไว้แล้วฝั่งเซิร์ฟเวอร์ หรือ object { w, y, g, ... } ครบทุกสีด้านบน
 * children = ส่วนแผนภาพ/คำอธิบายของการ์ด
 */
export default function AlgCard({ alg, puzzle = "3x3x3", accent = "text-neon-yellow", border = "hover:border-neon-yellow", diagram = false, diagramSvg = "", children }) {
  const [show3d, setShow3d] = useState(false);
  const { top } = useTopColor();
  const svgStr = diagramSvg && typeof diagramSvg === "object" ? (diagramSvg[top] || diagramSvg.y) : diagramSvg;
  return (
    <div className={`bg-slate-900/80 border border-slate-700 rounded-2xl p-5 ${border} transition flex flex-col gap-3`}>
      {children}
      {svgStr ? (
        <div>
          <div className="h-40 rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden p-2"
            role="img" aria-label={`แผนภาพเคสตัวอย่างก่อนทำสูตร ${alg}`}
            dangerouslySetInnerHTML={{ __html: svgStr }} />
          <p className="text-[10px] text-slate-500 text-center mt-1">เคสตัวอย่าง (สภาพก่อนทำสูตร)</p>
        </div>
      ) : diagram && alg && (
        <div>
          <div className="h-40 rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden">
            <Twisty puzzle={puzzle} alg={alg} setupAnchor="end" visualization={HAS_2D.has(puzzle) ? "2D" : "3D"} controls="none" hintFacelets="none" />
          </div>
          <p className="text-[10px] text-slate-500 text-center mt-1">เคสตัวอย่าง (สภาพก่อนทำสูตร)</p>
        </div>
      )}
      {alg && (
        <div className={`px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code text-xs font-bold break-words ${accent}`}>{alg}</div>
      )}
      {alg && (
        <button onClick={() => setShow3d(v => !v)} aria-expanded={show3d}
          className="self-start px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
          {show3d ? "✕ ปิด 3D" : "▶ ดูท่าบนคิวบ์ 3D"}
        </button>
      )}
      {show3d && (
        <div className="h-64 rounded-xl border border-slate-800 bg-slate-950/60">
          <Twisty puzzle={puzzle} alg={alg} setupAnchor="end" />
        </div>
      )}
    </div>
  );
}
