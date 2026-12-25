"use client";

import { useState } from "react";
import { isCubePuzzle } from "@/lib/data.mjs";
import Twisty from "@/components/Twisty";
import { GhostButton, PlayerFrame } from "@/components/ui";
import { releaseFocus } from "./useStopwatch";

// วิธีถือลูกตอนหมุนตาม scramble — ตามกติกา WCA ข้อ 4d (ฉบับ 1 เม.ย. 2026)
const DEFAULT_HOLD = "ขาวบน-เขียวหน้า"; // 4d1: ลูก NxN และ Megaminx
const HOLD_HINT = {
  pyram: "เขียวหน้า-เหลืองล่าง",        // 4d2
  sq1: "ให้สีเข้มกว่าอยู่ด้านหน้า",        // 4d3
  clock: "ให้ 12 นาฬิกาอยู่บน หน้าไหนก็ได้", // 4d4
  skewb: "ขาวบน-เขียวหน้าซ้าย",         // 4d5
};

const KIND = {
  wca: {
    label: "มาตรฐาน WCA", className: "border-neon-green/60 text-neon-green",
    title: "สุ่มด้วยตัวสุ่มของ cubing.js แบบเดียวกับที่ใช้ในการแข่งขัน",
  },
  local: {
    label: "สุ่มท่า (สำรอง)", className: "border-slate-600 text-slate-500",
    title: "ตัวสุ่มมาตรฐานคำนวณนานเกินไปหรือใช้ไม่ได้ในเบราว์เซอร์นี้ — ชุดนี้สุ่มท่าแบบธรรมดา ใช้ฝึกได้ตามปกติ",
  },
};

const sizeFor = text => (text.length > 260 ? "text-xs" : text.length > 120 ? "text-sm" : "text-lg md:text-xl");

export default function ScramblePanel({ puzzle, scramble, kind, locked, onNext }) {
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const hold = HOLD_HINT[puzzle.event] ?? DEFAULT_HOLD;
  const badge = KIND[kind];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(scramble);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <section aria-label="Scramble" className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 mb-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="text-xs text-slate-400">
          Scramble — {puzzle.label}
          {hold && <span className="text-slate-500"> (ถือ{hold})</span>}
          {scramble && <span title={badge.title} className={`ml-2 px-1.5 py-0.5 rounded border text-[10px] ${badge.className}`}>{badge.label}</span>}
        </h2>
        <div className="flex flex-wrap gap-2">
          <GhostButton onClick={releaseFocus(onNext)} disabled={locked}>🔀 สุ่มใหม่</GhostButton>
          <GhostButton onClick={releaseFocus(copy)} disabled={!scramble}>{copied ? "✓ คัดลอกแล้ว" : "📋 คัดลอก"}</GhostButton>
          <GhostButton onClick={releaseFocus(() => setShowPreview(v => !v))} aria-expanded={showPreview}>
            {showPreview ? "✕ ซ่อนภาพ" : "🖼 ดูภาพหลัง scramble"}
          </GhostButton>
        </div>
      </div>
      <p className={`alg-code font-bold text-neon-yellow text-center whitespace-pre-line break-words leading-relaxed min-h-[2rem] ${sizeFor(scramble)}`}>
        {scramble || "กำลังสุ่ม…"}
      </p>
      {showPreview && scramble && (
        <PlayerFrame className="mt-4 h-56 overflow-hidden">
          {/* ภาพ scramble ต้องถือแบบมาตรฐานเสมอ ไม่หมุนตามสีด้านบนที่เลือกไว้ในหน้าสูตร */}
          <Twisty puzzle={puzzle.twisty} setupAlg={scramble} visualization={isCubePuzzle(puzzle.twisty) ? "2D" : "3D"}
            controls="none" hintFacelets="none" fixedOrientation />
        </PlayerFrame>
      )}
    </section>
  );
}
