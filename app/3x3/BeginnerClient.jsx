"use client";

import { BEGINNER_STEPS, OCLL_SHORTCUTS, COLOR_CLASS } from "@/lib/data.mjs";
import { topViewSVG, partialCubeState, begGoalState, ollDiagramSVG, remapSpec, remapColors, colorizeText, contentMap } from "@/lib/cube.mjs";
import MiniCube from "@/components/MiniCube";
import SvgHtml from "@/components/SvgHtml";
import AlgCard from "@/components/AlgCard";
import { useTopColor, TopColorPicker } from "@/components/TopColor";

function CaseGrid({ cases, note, m }) {
  const cols = cases.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <>
      <div className={`mt-4 grid grid-cols-1 ${cols} gap-3`}>
        {cases.map((cs, i) => (
          <div key={i} className="bg-slate-950/60 border border-slate-700 rounded-xl p-3 text-center">
            {cs.svg
              ? <SvgHtml svg={topViewSVG(remapSpec(cs.svg, m))} />
              : <div className="flex justify-center"><MiniCube state={remapColors(partialCubeState(cs.cube.base || 0, cs.cube.set || {}), m)} size={44} view={cs.cube.view || "top"} /></div>}
            <p className="text-xs font-bold text-slate-100 mt-2">{colorizeText(cs.label, m)}</p>
            <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{colorizeText(cs.sub, m)}</p>
          </div>
        ))}
      </div>
      {note && <p className="mt-2 text-[11px] text-slate-500">{colorizeText(note, m)}</p>}
    </>
  );
}

function OcllShortcuts({ top, m }) {
  return (
    <div id="ocll" className="mt-5 pt-4 border-t border-slate-800">
      <h3 className="text-sm font-bold text-neon-yellow">⚡ ทางลัด: แยกเคสแล้วยิงคอมโบเดียวจบ (ไม่ต้องวนเช็คทีละรอบ)</h3>
      <div className="mt-3 grid sm:grid-cols-2 gap-2">
        <div className="px-3 py-2 bg-slate-950 rounded-xl border border-slate-700">
          <span className="text-xs text-slate-500 block mb-0.5">สูตร 7 — Anti-Sune</span>
          <span className="alg-code text-neon-yellow font-bold text-sm">{OCLL_SHORTCUTS[0].alg}</span>
        </div>
        <div className="px-3 py-2 bg-slate-950 rounded-xl border border-slate-700">
          <span className="text-xs text-slate-500 block mb-0.5">สูตร 8 — Sune</span>
          <span className="alg-code text-neon-yellow font-bold text-sm">{OCLL_SHORTCUTS[1].alg}</span>
        </div>
      </div>
      <p className="text-[11px] text-slate-400 mt-2 mb-4">{colorizeText("ช่องเทาเข้ม = ไม่ใช่เหลือง · แถบข้าง = สติกเกอร์เหลืองที่หันออกข้าง ใช้ดูวิธีถือลูกให้ตรงภาพก่อนทำสูตร", m)}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {OCLL_SHORTCUTS.map(c => (
          <AlgCard key={c.name} alg={c.alg} accent="text-neon-yellow" border="hover:border-neon-yellow">
            <SvgHtml svg={ollDiagramSVG(c.alg, top)} />
            <div className="text-center">
              <p className="text-[11px] font-bold text-slate-100">{c.name}</p>
              <p className="text-[11px] alg-code text-neon-yellow mt-0.5">{c.combo}</p>
            </div>
          </AlgCard>
        ))}
      </div>
    </div>
  );
}

export default function BeginnerClient() {
  const { top } = useTopColor();
  const m = contentMap(top);
  return (
    <div>
      <TopColorPicker />
      <div className="grid md:grid-cols-2 gap-5">
        {BEGINNER_STEPS.map(s => {
          const c = COLOR_CLASS[s.color];
          return (
            <div key={s.n} className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 pt-2">
                  <span className={`font-orbitron font-black text-2xl ${c.text}`}>{String(s.n).padStart(2, "0")}</span>
                  <h2 className="font-bold text-white text-lg">{colorizeText(s.title, m)}</h2>
                </div>
                <div className="text-center shrink-0">
                  <MiniCube state={begGoalState(s.n, top)} size={48} view={s.n >= 4 ? "top" : "bottom"} title="เป้าหมายของขั้นนี้" />
                  <span className="text-[10px] text-slate-500 block -mt-1">เป้าหมาย{s.n < 4 ? " (มองจากล่าง)" : ""}</span>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{colorizeText(s.desc, m)}</p>
              {s.cases && <CaseGrid cases={s.cases} note={s.casesNote} m={m} />}
              {s.alg && (
                <div className="mt-4">
                  <AlgCard alg={s.alg} accent={c.text} border="hover:border-slate-500">
                    <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
                  </AlgCard>
                </div>
              )}
              {s.n === 5 && <OcllShortcuts top={top} m={m} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
