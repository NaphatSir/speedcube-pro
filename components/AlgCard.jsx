"use client";

import { useState } from "react";
import { isCubePuzzle } from "@/lib/data.mjs";
import Twisty from "./Twisty";
import { useTopColor } from "./TopColor";
import { AlgBox, DiagramFrame, PlayerFrame, Toggle3DButton } from "./ui";

const CASE_CAPTION = "เคสตัวอย่าง (สภาพก่อนทำสูตร)";

/**
 * การ์ดสูตรมาตรฐาน: แผนภาพ/รายละเอียด + ปุ่มเปิด 3D player ตั้งเคสให้อัตโนมัติ (setup-anchor end)
 * diagram = โชว์รูปเคสตัวอย่างแบบ 2D (สภาพก่อนทำสูตร คำนวณจากสูตรจริง) บนการ์ดตลอดเวลา
 * diagramSvg = SVG string ที่วาดไว้แล้วฝั่งเซิร์ฟเวอร์ หรือ object { w, y, g, ... } ครบทุกสีด้านบน
 * children = ส่วนแผนภาพ/คำอธิบายของการ์ด
 */
export default function AlgCard({ alg, puzzle = "3x3x3", accent = "text-neon-yellow", border = "hover:border-neon-yellow", diagram = false, diagramSvg = "", children }) {
  const [show3d, setShow3d] = useState(false);
  const { top } = useTopColor();
  const svg = diagramSvg && typeof diagramSvg === "object" ? (diagramSvg[top] || diagramSvg.y) : diagramSvg;
  return (
    <div className={`bg-slate-900/80 border border-slate-700 rounded-2xl p-5 ${border} transition flex flex-col gap-3`}>
      {children}
      {svg ? (
        <DiagramFrame svg={svg} label={`แผนภาพเคสตัวอย่างก่อนทำสูตร ${alg}`} caption={CASE_CAPTION} />
      ) : diagram && alg && (
        <DiagramFrame caption={CASE_CAPTION}>
          {/* โหมดกางแบน 2D ของ cubing.js มีเฉพาะทรงลูกบาศก์ — ลูกอื่นใช้มุมมอง 3D แทน */}
          <Twisty puzzle={puzzle} alg={alg} setupAnchor="end" visualization={isCubePuzzle(puzzle) ? "2D" : "3D"} controls="none" hintFacelets="none" />
        </DiagramFrame>
      )}
      {alg && <AlgBox alg={alg} accent={accent} />}
      {alg && <Toggle3DButton open={show3d} onToggle={() => setShow3d(v => !v)} className="self-start" />}
      {show3d && (
        <PlayerFrame className="h-64">
          <Twisty puzzle={puzzle} alg={alg} setupAnchor="end" />
        </PlayerFrame>
      )}
    </div>
  );
}
