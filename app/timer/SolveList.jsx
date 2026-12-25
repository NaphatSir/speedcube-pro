"use client";

import { useEffect, useState } from "react";
import { effectiveMs, formatSolve } from "@/lib/timer.mjs";
import { releaseFocus } from "./useStopwatch";

const CONFIRM_MS = 4000;

const penaltyClass = active => `px-2 py-1 rounded-md border text-[11px] font-bold transition ${
  active ? "border-neon-yellow bg-yellow-500/20 text-neon-yellow" : "border-slate-700 text-slate-500 hover:border-slate-400 hover:text-white"
}`;

/** รายการเวลาของลูกที่เลือก (ใหม่สุดอยู่บน) — ใส่ key ตามลูก เพื่อรีเซ็ตแถวที่กางอยู่/การยืนยันลบเมื่อสลับลูก */
export default function SolveList({ label, solves, best, onTogglePenalty, onRemove, onClear }) {
  const [openId, setOpenId] = useState(null);
  const [confirming, setConfirming] = useState(false);

  // ล้างทั้งเซสชันต้องกดสองครั้ง (ครั้งที่สองภายใน 4 วินาที) — ลบแล้วกู้คืนไม่ได้
  useEffect(() => {
    if (!confirming) return;
    const t = setTimeout(() => setConfirming(false), CONFIRM_MS);
    return () => clearTimeout(t);
  }, [confirming]);
  const clear = () => {
    setConfirming(!confirming);
    if (confirming) onClear();
  };

  return (
    <section aria-label="รายการเวลา" className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className="font-bold text-white">เวลาของ {label} <span className="text-sm font-normal text-slate-500">({solves.length} ครั้ง)</span></h2>
        {solves.length > 0 && (
          <button onClick={releaseFocus(clear)}
            className={`px-3 py-1.5 rounded-lg border text-[11px] transition ${
              confirming ? "border-rose-400 bg-rose-500/20 text-rose-200 font-bold" : "border-slate-600 text-slate-400 hover:border-rose-400 hover:text-rose-300"
            }`}>
            {confirming ? `กดอีกครั้งเพื่อลบทั้ง ${solves.length} ครั้ง (กู้คืนไม่ได้)` : "🗑 ล้างเวลาทั้งหมดของลูกนี้"}
          </button>
        )}
      </div>
      {solves.length === 0 ? (
        <p className="text-sm text-slate-500">ยังไม่มีเวลา — หมุนลูกตาม scramble ด้านบน แล้วเริ่มจับเวลาได้เลย</p>
      ) : (
        <ol className="max-h-96 overflow-y-auto divide-y divide-slate-800" reversed>
          {[...solves].reverse().map((s, i) => {
            const n = solves.length - i, open = openId === s.id;
            return (
              <li key={s.id} className="py-2">
                <div className="flex items-center gap-3">
                  <span className="w-10 text-right text-xs text-slate-600">{n}.</span>
                  <button onClick={releaseFocus(() => setOpenId(open ? null : s.id))} aria-expanded={open}
                    className={`alg-code font-bold text-left flex-1 ${s.penalty === "DNF" ? "text-slate-500" : effectiveMs(s) === best ? "text-neon-green" : "text-white"}`}>
                    {formatSolve(s)}
                  </button>
                  {["+2", "DNF"].map(p => (
                    <button key={p} onClick={releaseFocus(() => onTogglePenalty(s.id, p))} aria-pressed={s.penalty === p} className={penaltyClass(s.penalty === p)}>{p}</button>
                  ))}
                  <button onClick={releaseFocus(() => onRemove(s.id))} aria-label={`ลบเวลาครั้งที่ ${n}`}
                    className="px-2 py-1 rounded-md border border-slate-700 text-[11px] text-slate-500 hover:border-rose-400 hover:text-rose-300 transition">✕</button>
                </div>
                {open && (
                  <p className="mt-1.5 ml-13 text-[11px] text-slate-400 alg-code whitespace-pre-line break-words">
                    {s.scramble || "(ไม่มี scramble)"}
                    {s.at > 0 && <span className="block text-slate-600 mt-0.5" style={{ fontFamily: "inherit" }}>{new Date(s.at).toLocaleString("th-TH")}</span>}
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
