"use client";

import { useMemo, useState } from "react";
import { CAT_COLORS, COLOR_CLASS } from "@/lib/data.mjs";
import { ollDiagramSVG, pllDiagramSVG, colorizeText, contentMap } from "@/lib/cube.mjs";
import SvgHtml from "./SvgHtml";
import Twisty from "./Twisty";
import { useTopColor, TopColorPicker } from "./TopColor";

/**
 * ตารางเคส OLL/PLL: ตัวกรองหมวด + โหมด Flashcard + ปุ่มเปิด 3D ต่อการ์ด
 * kind: "oll" | "pll" — เลือกตัววาดแผนภาพ · แผนภาพ+โน้ตตามสีด้านบนที่เลือก
 */
export default function CaseBrowser({ cases, kind = "oll", accent = "yellow" }) {
  const { top } = useTopColor();
  const m = contentMap(top);
  // แผนภาพคำนวณจากเอนจิน — memo ไว้ ไม่ต้องคำนวณใหม่ทุกครั้งที่กดกรอง/สลับ Flashcard
  const diagrams = useMemo(() => {
    const fn = kind === "pll" ? pllDiagramSVG : ollDiagramSVG;
    return new Map(cases.map(c => [c.name, fn(c.alg, top)]));
  }, [cases, kind, top]);
  const [filter, setFilter] = useState("ทั้งหมด");
  const [flash, setFlash] = useState(false);
  const [open3d, setOpen3d] = useState(null);
  const cats = useMemo(() => ["ทั้งหมด", ...new Set(cases.map(c => c.cat))], [cases]);
  const list = cases.filter(c => filter === "ทั้งหมด" || c.cat === filter);
  const acc = accent === "yellow"
    ? { text: "text-neon-yellow", hover: "hover:border-neon-yellow", check: "accent-yellow-400" }
    : { text: "text-neon-pink", hover: "hover:border-neon-pink", check: "accent-pink-400" };

  return (
    <div>
      <TopColorPicker />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2">
          {cats.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                cat === filter ? "bg-white text-slate-950 border-white" : "border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white"
              }`}>{cat}</button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
          <input type="checkbox" checked={flash} onChange={e => setFlash(e.target.checked)} className={`${acc.check} w-4 h-4`} />
          โหมด Flashcard (คลิกการ์ดเพื่อเปิดสูตร)
        </label>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {list.map(c => {
          const cc = COLOR_CLASS[CAT_COLORS[c.cat]] || COLOR_CLASS.yellow;
          const showing3d = open3d === c.name;
          return (
            <div key={c.name}
              className={`flip-card ${flash ? "cursor-pointer" : ""}`}
              onClick={flash ? e => e.currentTarget.classList.toggle("flipped") : undefined}>
              <div className="flip-inner min-h-[230px] h-full">
                <div className={`flip-face bg-slate-900/80 border border-slate-700 rounded-2xl p-5 ${acc.hover} transition h-full flex flex-col items-center justify-center gap-3`}>
                  <SvgHtml svg={diagrams.get(c.name)} />
                  <h3 className="font-bold text-white text-center">{c.name}</h3>
                  <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${cc.badge}`}>{c.cat}</span>
                  {flash ? (
                    <p className="text-[11px] text-slate-500">คลิกเพื่อดูสูตร</p>
                  ) : (
                    <>
                      <div className={`px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code text-xs font-bold text-center w-full break-words ${acc.text}`}>{c.alg}</div>
                      {c.note && <p className="text-[11px] text-slate-500 text-center">{colorizeText(c.note, m)}</p>}
                      <button onClick={e => { e.stopPropagation(); setOpen3d(showing3d ? null : c.name); }}
                        className="px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
                        {showing3d ? "✕ ปิด 3D" : "▶ ดูท่าบนคิวบ์ 3D"}
                      </button>
                      {showing3d && (
                        <div className="h-56 w-full rounded-xl border border-slate-800 bg-slate-950/60">
                          <Twisty alg={c.alg} setupAnchor="end" />
                        </div>
                      )}
                    </>
                  )}
                </div>
                {flash && (
                  <div className={`flip-face flip-back bg-slate-950/90 border ${accent === "yellow" ? "border-neon-yellow" : "border-neon-pink"} rounded-2xl p-5 flex flex-col items-center justify-center gap-3`}>
                    <h3 className={`font-bold ${acc.text}`}>{c.name}</h3>
                    <div className="alg-code text-white text-sm font-bold text-center break-words">{c.alg}</div>
                    {c.note && <p className="text-[11px] text-slate-400 text-center">{colorizeText(c.note, m)}</p>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
