"use client";

import { useMemo, useState } from "react";
import { CAT_COLORS, COLOR_CLASS } from "@/lib/data.mjs";
import { ollDiagramSVG, pllDiagramSVG, colorizeText, contentMap, aufVariant, AUF_PRE } from "@/lib/cube.mjs";
import SvgHtml from "./SvgHtml";
import Twisty from "./Twisty";
import { useTopColor, TopColorPicker } from "./TopColor";

const ALL = "ทั้งหมด";
const MODES = [
  { id: "table", label: "📋 ตารางสูตร" },
  { id: "flash", label: "🃏 Flashcard" },
  { id: "quiz", label: "🎲 ฝึกสุ่มเคส" },
];

// สุ่มเคสถัดไป — ไม่ซ้ำเคสเดิม และเคสที่ตอบว่า "ยังจำไม่ได้" มีโอกาสวนกลับมาบ่อยกว่า
// (เรียกจาก event handler เท่านั้น ไม่ได้เรียกตอน render จึงไม่มีปัญหา hydration)
function pickCase(pool, prevName, missed) {
  if (!pool.length) return null;
  const fresh = pool.filter(c => c.name !== prevName);
  const candidates = fresh.length ? fresh : pool;
  const review = candidates.filter(c => missed.includes(c.name));
  const from = review.length && Math.random() < 0.4 ? review : candidates;
  return { name: from[Math.floor(Math.random() * from.length)].name, auf: Math.floor(Math.random() * 4), revealed: false, show3d: false };
}

/**
 * ตารางเคส OLL/PLL: ตัวกรองหมวด + 3 โหมด (ตารางสูตร / Flashcard / ฝึกสุ่มเคส) + ปุ่มเปิด 3D ต่อการ์ด
 * kind: "oll" | "pll" — เลือกตัววาดแผนภาพ · แผนภาพ+โน้ตตามสีด้านบนที่เลือก
 */
export default function CaseBrowser({ cases, kind = "oll", accent = "yellow" }) {
  const { top } = useTopColor();
  const m = contentMap(top);
  const draw = kind === "pll" ? pllDiagramSVG : ollDiagramSVG;
  // แผนภาพคำนวณจากเอนจิน — memo ไว้ ไม่ต้องคำนวณใหม่ทุกครั้งที่กดกรอง/สลับโหมด
  const diagrams = useMemo(() => new Map(cases.map(c => [c.name, draw(c.alg, top)])), [cases, draw, top]);
  const [filter, setFilter] = useState(ALL);
  const [mode, setMode] = useState("table");
  const [flipped, setFlipped] = useState(() => new Set());
  const [open3d, setOpen3d] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [score, setScore] = useState({ known: 0, missed: [] });
  const cats = useMemo(() => [ALL, ...new Set(cases.map(c => c.cat))], [cases]);
  const inCat = cat => cases.filter(c => cat === ALL || c.cat === cat);
  const list = inCat(filter);
  const flash = mode === "flash";
  const acc = accent === "yellow"
    ? { text: "text-neon-yellow", hover: "hover:border-neon-yellow", border: "border-neon-yellow", solid: "bg-neon-yellow" }
    : { text: "text-neon-pink", hover: "hover:border-neon-pink", border: "border-neon-pink", solid: "bg-neon-pink" };

  const changeMode = next => {
    setMode(next);
    setFlipped(new Set());
    setOpen3d(null);
    if (next === "quiz") setQuiz(pickCase(list, null, score.missed));
  };
  const changeFilter = cat => {
    setFilter(cat);
    if (mode === "quiz") setQuiz(pickCase(inCat(cat), null, score.missed));
  };
  const toggleFlip = name => setFlipped(prev => {
    const next = new Set(prev);
    if (!next.delete(name)) next.add(name);
    return next;
  });
  const answer = known => {
    const missed = known ? score.missed.filter(n => n !== quiz.name) : [...new Set([...score.missed, quiz.name])];
    setScore({ known: score.known + (known ? 1 : 0), missed });
    setQuiz(pickCase(list, quiz.name, missed));
  };
  const resetScore = () => {
    setScore({ known: 0, missed: [] });
    setQuiz(pickCase(list, quiz?.name, []));
  };

  const quizCase = quiz && cases.find(c => c.name === quiz.name);
  const quizPre = quiz ? AUF_PRE[quiz.auf] : "";

  return (
    <div>
      <TopColorPicker />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="กรองตามหมวด">
          {cats.map(cat => (
            <button key={cat} onClick={() => changeFilter(cat)} aria-pressed={cat === filter}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                cat === filter ? "bg-white text-slate-950 border-white" : "border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white"
              }`}>{cat}</button>
          ))}
        </div>
        <div className="flex gap-1 bg-slate-900 border border-slate-700 rounded-xl p-1" role="group" aria-label="โหมดการแสดงผล">
          {MODES.map(md => (
            <button key={md.id} onClick={() => changeMode(md.id)} aria-pressed={mode === md.id}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                mode === md.id ? `${acc.solid} text-slate-950` : "text-slate-400 hover:text-white"
              }`}>{md.label}</button>
          ))}
        </div>
      </div>

      {mode === "quiz" && quizCase && (
        <div className="max-w-xl mx-auto bg-slate-900/80 border border-slate-700 rounded-2xl p-6 flex flex-col items-center gap-4">
          <p className="text-xs text-slate-400 text-center">
            เคสนี้คือเคสอะไร ใช้สูตรไหน? — ภาพถูกสุ่มหมุนมุมมอง เหมือนเจอเคสจริงที่ไม่ได้ตรงกับตารางเสมอ
            {filter !== ALL && <> · สุ่มเฉพาะหมวด <span className="text-white font-semibold">{filter}</span> ({list.length} เคส)</>}
          </p>
          <SvgHtml svg={draw(aufVariant(quizCase.alg, quiz.auf), top)} label="แผนภาพเคสที่สุ่มมา"
            className="[&_svg]:w-44 [&_svg]:h-44 [&_svg]:max-w-none" />
          <div aria-live="polite" className="w-full flex flex-col items-center gap-3">
            {!quiz.revealed ? (
              <button onClick={() => setQuiz({ ...quiz, revealed: true })}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm text-slate-950 ${acc.solid} hover:opacity-90 transition`}>
                👀 เฉลย
              </button>
            ) : (
              <>
                <h3 className={`font-bold text-lg ${acc.text}`}>{quizCase.name}</h3>
                <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${(COLOR_CLASS[CAT_COLORS[quizCase.cat]] || COLOR_CLASS.yellow).badge}`}>{quizCase.cat}</span>
                <p className="text-xs text-slate-400 text-center">
                  {quizPre
                    ? <>มุมนี้ต้องหมุน <span className="alg-code text-white font-bold">{quizPre}</span> ก่อน ให้ตรงกับภาพในตาราง แล้วทำสูตร</>
                    : <>มุมนี้ตรงกับภาพในตารางพอดี ทำสูตรได้เลย</>}
                </p>
                <div className={`px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code text-sm font-bold text-center w-full break-words ${acc.text}`}>{quizCase.alg}</div>
                {quizCase.note && <p className="text-[11px] text-slate-500 text-center">{colorizeText(quizCase.note, m)}</p>}
                <button onClick={() => setQuiz({ ...quiz, show3d: !quiz.show3d })} aria-expanded={quiz.show3d}
                  className="px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
                  {quiz.show3d ? "✕ ปิด 3D" : "▶ ดูท่าบนคิวบ์ 3D"}
                </button>
                {quiz.show3d && (
                  <div className="h-56 w-full rounded-xl border border-slate-800 bg-slate-950/60">
                    <Twisty alg={aufVariant(quizCase.alg, quiz.auf)} setupAnchor="end" />
                  </div>
                )}
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button onClick={() => answer(true)}
                    className="px-5 py-2.5 rounded-xl font-bold text-sm bg-neon-green/10 border border-neon-green text-neon-green hover:bg-neon-green hover:text-slate-950 transition">
                    ✅ จำได้ — ถัดไป
                  </button>
                  <button onClick={() => answer(false)}
                    className="px-5 py-2.5 rounded-xl font-bold text-sm bg-rose-500/10 border border-rose-400 text-rose-300 hover:bg-rose-400 hover:text-slate-950 transition">
                    🔁 ยังจำไม่ได้ — ถัดไป
                  </button>
                </div>
              </>
            )}
          </div>
          <div className="w-full border-t border-slate-800 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>จำได้ <span className="text-neon-green font-bold">{score.known}</span> ครั้ง · ต้องทวน <span className="text-rose-300 font-bold">{score.missed.length}</span> เคส</span>
            {(score.known > 0 || score.missed.length > 0) && (
              <button onClick={resetScore} className="px-2.5 py-1 rounded-md border border-slate-700 hover:border-slate-400 hover:text-white transition">เริ่มนับใหม่</button>
            )}
          </div>
          {score.missed.length > 0 && (
            <p className="w-full text-[11px] text-slate-500">ต้องทวน (จะสุ่มเจอบ่อยขึ้น): <span className="text-slate-300">{score.missed.join(" · ")}</span></p>
          )}
        </div>
      )}

      {mode !== "quiz" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.map(c => {
            const cc = COLOR_CLASS[CAT_COLORS[c.cat]] || COLOR_CLASS.yellow;
            const showing3d = open3d === c.name;
            const isFlipped = flash && flipped.has(c.name);
            // โหมด Flashcard: ทั้งการ์ดคือปุ่มเดียว — ใช้คีย์บอร์ดได้ (Tab แล้วกด Enter / Space)
            const cardProps = flash ? {
              role: "button", tabIndex: 0, "aria-pressed": isFlipped,
              onClick: () => toggleFlip(c.name),
              onKeyDown: e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleFlip(c.name); } },
            } : {};
            return (
              <div key={c.name} {...cardProps}
                className={`flip-card rounded-2xl ${flash ? "cursor-pointer" : ""} ${isFlipped ? "flipped" : ""}`}>
                <div className="flip-inner min-h-[230px] h-full">
                  <div aria-hidden={isFlipped || undefined}
                    className={`flip-face bg-slate-900/80 border border-slate-700 rounded-2xl p-5 ${acc.hover} transition h-full flex flex-col items-center justify-center gap-3`}>
                    <SvgHtml svg={diagrams.get(c.name)} label={`แผนภาพเคส ${c.name}`} />
                    <h3 className="font-bold text-white text-center">{c.name}</h3>
                    <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${cc.badge}`}>{c.cat}</span>
                    {flash ? (
                      <p className="text-[11px] text-slate-500">คลิก หรือกด Enter เพื่อดูสูตร</p>
                    ) : (
                      <>
                        <div className={`px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code text-xs font-bold text-center w-full break-words ${acc.text}`}>{c.alg}</div>
                        {c.note && <p className="text-[11px] text-slate-500 text-center">{colorizeText(c.note, m)}</p>}
                        <button onClick={() => setOpen3d(showing3d ? null : c.name)} aria-expanded={showing3d}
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
                    <div aria-hidden={!isFlipped || undefined}
                      className={`flip-face flip-back bg-slate-950/90 border ${acc.border} rounded-2xl p-5 flex flex-col items-center justify-center gap-3`}>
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
      )}
    </div>
  );
}
