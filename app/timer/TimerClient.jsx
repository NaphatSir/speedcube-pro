"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PUZZLES } from "@/lib/data.mjs";
import { generateScramble } from "@/lib/scramble.mjs";
import { truncateMs, formatMs, formatSolve, effectiveMs, sessionStats } from "@/lib/timer.mjs";
import Twisty from "@/components/Twisty";

const STORE_KEY = "sc:timer:v1";
const HOLD_MS = 350;        // ต้องกดค้างนานเท่านี้ก่อนจะเริ่มได้ — กันเผลอแตะแล้วเวลาเดิน
const MAX_SOLVES = 2000;    // ต่อ 1 ลูก — กัน localStorage บวมไม่สิ้นสุด
const EMPTY = [];
const CUBE_IDS = new Set(["2x2x2", "3x3x3", "4x4x4", "5x5x5", "6x6x6", "7x7x7"]);
const EVENT_IDS = PUZZLES.map(p => p.event);
// วิธีถือลูกตอนหมุนตาม scramble (มาตรฐาน WCA) — ลูกที่ไม่ระบุ ให้ดูจากภาพหลัง scramble
const HOLD_HINT = { pyram: "เขียวหน้า-เหลืองล่าง", skewb: "ขาวบน-เขียวหน้าซ้าย", clock: "ให้ 12 นาฬิกาอยู่บน", sq1: "" };

// อ่านค่าที่เก็บไว้ — ข้อมูลใน localStorage อาจถูกแก้มือหรือมาจากเวอร์ชันเก่า จึงคัดเฉพาะที่รูปร่างถูกต้อง
function loadStore() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch {}
  const solves = {};
  for (const ev of EVENT_IDS) {
    const list = Array.isArray(saved?.solves?.[ev]) ? saved.solves[ev] : [];
    const ok = list.filter(s => s && typeof s.id === "string" && Number.isFinite(s.ms) && s.ms >= 0);
    if (ok.length) solves[ev] = ok.map(s => ({
      id: s.id, ms: s.ms, penalty: s.penalty === "+2" || s.penalty === "DNF" ? s.penalty : null,
      scramble: typeof s.scramble === "string" ? s.scramble : "", at: Number.isFinite(s.at) ? s.at : 0,
    }));
  }
  return { event: EVENT_IDS.includes(saved?.event) ? saved.event : "333", solves };
}

const PHASE_STYLE = {
  idle: "text-white",
  holding: "text-rose-400",
  ready: "text-neon-green",
  running: "text-neon-cyan",
};
const PHASE_HINT = {
  idle: "กด Spacebar ค้างไว้ (หรือแตะค้างที่กรอบนี้) จนตัวเลขเป็นสีเขียว แล้วปล่อยเพื่อเริ่ม",
  holding: "ค้างไว้อีกนิด…",
  ready: "ปล่อยเพื่อเริ่ม!",
  running: "กดปุ่มใดก็ได้ หรือแตะจอ เพื่อหยุด",
};

function Stat({ label, value, accent = "text-white" }) {
  return (
    <div className="bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2.5 text-center">
      <dt className="text-[11px] text-slate-500">{label}</dt>
      <dd className={`alg-code font-bold text-lg ${accent}`}>{value}</dd>
    </div>
  );
}

export default function TimerClient() {
  const [store, setStore] = useState({ event: "333", solves: {} });
  const [loaded, setLoaded] = useState(false);
  const [scramble, setScramble] = useState("");
  const [phase, setPhase] = useState("idle");
  const [elapsed, setElapsed] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [openSolve, setOpenSolve] = useState(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copied, setCopied] = useState(false);

  // ค่าที่ตัวฟังคีย์บอร์ด/ตัวจับเวลาต้องอ่านแบบ "ล่าสุดเสมอ" โดยไม่ต้องผูก listener ใหม่ทุก render
  const phaseRef = useRef("idle");
  const startRef = useRef(0);
  const holdTimer = useRef(null);
  const clearTimer = useRef(null);
  const scrambleRef = useRef("");
  const eventRef = useRef("333");

  const go = useCallback(p => { phaseRef.current = p; setPhase(p); }, []);
  const newScramble = useCallback(event => {
    const s = generateScramble(event);
    eventRef.current = event;
    scrambleRef.current = s;
    setScramble(s);
  }, []);

  // โหลดเซสชันที่เก็บไว้ + สุ่ม scramble แรก — ทำหลัง mount เท่านั้น (ฝั่ง server ไม่มี localStorage และผลสุ่มต้องไม่ต่างจากตอน hydrate)
  useEffect(() => {
    const saved = loadStore();
    setStore(saved);
    newScramble(saved.event);
    setLoaded(true);
  }, [newScramble]);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch {}
  }, [store, loaded]);

  // ตัวเลขวิ่งระหว่างจับเวลา — เวลาจริงคิดจาก performance.now() ตอนหยุด ไม่ได้นับจากจำนวนเฟรม
  useEffect(() => {
    if (phase !== "running") return;
    let raf = requestAnimationFrame(function loop() {
      setElapsed(performance.now() - startRef.current);
      raf = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const finish = useCallback(() => {
    const ms = truncateMs(performance.now() - startRef.current);
    go("idle");
    setElapsed(ms);
    const solve = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ms, penalty: null, scramble: scrambleRef.current, at: Date.now() };
    setStore(prev => ({ ...prev, solves: { ...prev.solves, [prev.event]: [...(prev.solves[prev.event] || EMPTY), solve].slice(-MAX_SOLVES) } }));
    newScramble(eventRef.current);
  }, [go, newScramble]);

  // กดลง: ถ้ากำลังจับเวลา = หยุด · ถ้าว่างอยู่ = เริ่มนับการกดค้าง
  const press = useCallback(() => {
    if (phaseRef.current === "running") { finish(); return; }
    if (phaseRef.current !== "idle" || !scrambleRef.current) return;
    go("holding");
    holdTimer.current = setTimeout(() => { if (phaseRef.current === "holding") go("ready"); }, HOLD_MS);
  }, [finish, go]);

  // ปล่อย: ค้างนานพอ = เริ่มจับเวลา · ปล่อยเร็วไป = ยกเลิก
  const release = useCallback(() => {
    clearTimeout(holdTimer.current);
    if (phaseRef.current === "ready") {
      // ปล่อยโฟกัสจากปุ่มที่เพิ่งกด — ไม่งั้นการกด Space เพื่อหยุดจะไปกดปุ่มนั้นซ้ำ
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      startRef.current = performance.now();
      setElapsed(0);
      go("running");
    } else if (phaseRef.current === "holding") go("idle");
  }, [go]);

  const cancelHold = useCallback(() => {
    clearTimeout(holdTimer.current);
    if (phaseRef.current === "holding" || phaseRef.current === "ready") go("idle");
  }, [go]);

  useEffect(() => {
    const interactive = el => el instanceof Element && !!el.closest("button, a, input, select, textarea, summary");
    const down = e => {
      if (phaseRef.current === "running") { e.preventDefault(); if (!e.repeat) press(); return; }
      if (e.code === "Escape") { cancelHold(); return; }
      if (e.code !== "Space" || interactive(e.target)) return; // ปุ่ม/ลิงก์ที่โฟกัสอยู่ทำงานตามปกติ
      e.preventDefault(); // กันหน้าเลื่อนลง
      if (!e.repeat) press();
    };
    const up = e => { if (e.code === "Space") release(); };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", cancelHold);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", cancelHold);
    };
  }, [press, release, cancelHold]);

  useEffect(() => () => { clearTimeout(holdTimer.current); clearTimeout(clearTimer.current); }, []);

  const puzzle = PUZZLES.find(p => p.event === store.event) || PUZZLES[1];
  const solves = store.solves[store.event] || EMPTY;
  const stats = useMemo(() => sessionStats(solves), [solves]);
  const last = solves[solves.length - 1];
  const isPb = last && solves.length > 1 && last.penalty !== "DNF" && effectiveMs(last) === stats.best &&
    solves.filter(s => effectiveMs(s) === stats.best).length === 1;

  const chooseEvent = ev => {
    setStore(prev => ({ ...prev, event: ev }));
    newScramble(ev);
    setElapsed(0);
    setOpenSolve(null);
    setConfirmClear(false);
  };
  const patchSolves = fn => setStore(prev => ({ ...prev, solves: { ...prev.solves, [prev.event]: fn(prev.solves[prev.event] || EMPTY) } }));
  const togglePenalty = (id, penalty) => patchSolves(list => list.map(s => (s.id === id ? { ...s, penalty: s.penalty === penalty ? null : penalty } : s)));
  const removeSolve = id => patchSolves(list => list.filter(s => s.id !== id));
  // ล้างทั้งเซสชันต้องกดสองครั้ง (ครั้งที่สองภายใน 4 วินาที) — ลบแล้วกู้คืนไม่ได้
  const clearSession = () => {
    clearTimeout(clearTimer.current);
    if (!confirmClear) {
      setConfirmClear(true);
      clearTimer.current = setTimeout(() => setConfirmClear(false), 4000);
      return;
    }
    setConfirmClear(false);
    patchSolves(() => EMPTY);
    setElapsed(0);
  };
  const copyScramble = async () => {
    try {
      await navigator.clipboard.writeText(scramble);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const running = phase === "running";
  const shown = running || phase === "idle" ? formatMs(Math.max(0, elapsed)) : "0.00";
  const scrambleSize = scramble.length > 260 ? "text-xs" : scramble.length > 120 ? "text-sm" : "text-lg md:text-xl";

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="เลือกลูกที่จะจับเวลา">
        {PUZZLES.map(p => (
          <button key={p.event} onClick={e => { e.currentTarget.blur(); chooseEvent(p.event); }} aria-pressed={p.event === store.event}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
              p.event === store.event ? "bg-neon-cyan text-slate-950 border-neon-cyan" : "border-slate-600 text-slate-400 hover:border-slate-400 hover:text-white"
            }`}>{p.label}</button>
        ))}
      </div>

      <section aria-label="Scramble" className="bg-slate-900/80 border border-slate-700 rounded-2xl p-5 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="text-xs text-slate-400">
            Scramble — {puzzle.label}
            {(HOLD_HINT[puzzle.event] ?? "ขาวบน-เขียวหน้า") && <span className="text-slate-500"> (ถือ{HOLD_HINT[puzzle.event] ?? "ขาวบน-เขียวหน้า"})</span>}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={e => { e.currentTarget.blur(); newScramble(store.event); }} disabled={running}
              className="px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition disabled:opacity-40">
              🔀 สุ่มใหม่
            </button>
            <button onClick={e => { e.currentTarget.blur(); copyScramble(); }} disabled={!scramble}
              className="px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition disabled:opacity-40">
              {copied ? "✓ คัดลอกแล้ว" : "📋 คัดลอก"}
            </button>
            <button onClick={e => { e.currentTarget.blur(); setShowPreview(v => !v); }} aria-expanded={showPreview}
              className="px-3 py-1.5 rounded-lg border border-slate-600 text-[11px] text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
              {showPreview ? "✕ ซ่อนภาพ" : "🖼 ดูภาพหลัง scramble"}
            </button>
          </div>
        </div>
        <p className={`alg-code font-bold text-neon-yellow text-center whitespace-pre-line break-words leading-relaxed min-h-[2rem] ${scrambleSize}`}>
          {scramble || "กำลังสุ่ม…"}
        </p>
        {showPreview && scramble && (
          <div className="mt-4 h-56 rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden">
            <Twisty puzzle={puzzle.twisty} setupAlg={scramble} visualization={CUBE_IDS.has(puzzle.twisty) ? "2D" : "3D"}
              controls="none" hintFacelets="none" fixedOrientation />
          </div>
        )}
      </section>

      {/* กรอบจับเวลา: ระหว่างเวลาเดินจะขยายเต็มจอ — แตะตรงไหนก็หยุดได้ และไม่มีอะไรรบกวนสายตา */}
      <div role="button" tabIndex={0} aria-label={`ตัวจับเวลา — ${PHASE_HINT[phase]}`}
        onPointerDown={e => {
          if (e.button > 0) return;
          // จับ pointer ไว้ — นิ้วเลื่อนออกนอกกรอบแล้วปล่อย ก็ยังได้ pointerup (บางเบราว์เซอร์ปฏิเสธ จึงไม่ให้พัง)
          try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
          press();
        }}
        onPointerUp={release} onPointerCancel={cancelHold} onContextMenu={e => e.preventDefault()}
        className={`touch-none select-none cursor-pointer flex flex-col items-center justify-center gap-3 ${
          running ? "fixed inset-0 z-[70] bg-slate-950" : "bg-slate-900/80 border border-slate-700 rounded-2xl py-12 px-4 mb-5"
        }`}>
        <div aria-live="off" className={`font-orbitron font-black tabular-nums leading-none text-6xl sm:text-8xl ${running ? "md:text-9xl" : ""} ${PHASE_STYLE[phase]}`}>
          {shown}
        </div>
        <p className="text-xs text-slate-500 text-center">{PHASE_HINT[phase]}</p>
        {!running && isPb && <p className="text-sm font-bold text-neon-yellow">🎉 สถิติใหม่ของเซสชันนี้!</p>}
      </div>
      {/* ประกาศผลให้ screen reader เมื่อหยุดเวลา (ตัวเลขที่วิ่งอยู่ไม่ประกาศ เพราะจะอ่านไม่ทัน) */}
      <p className="sr-only" role="status">{!running && last ? `เวลาล่าสุด ${formatSolve(last)}` : ""}</p>

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <Stat label="ล่าสุด" value={last ? formatSolve(last) : "—"} />
        <Stat label="ao5" value={formatMs(stats.ao5)} accent="text-neon-cyan" />
        <Stat label="ao12" value={formatMs(stats.ao12)} accent="text-neon-cyan" />
        <Stat label="ดีที่สุด" value={formatMs(stats.best)} accent="text-neon-green" />
        <Stat label="ao5 ดีที่สุด" value={formatMs(stats.bestAo5)} accent="text-neon-green" />
        <Stat label="ao12 ดีที่สุด" value={formatMs(stats.bestAo12)} accent="text-neon-green" />
        <Stat label="เฉลี่ยทั้งหมด" value={formatMs(stats.mean)} />
        <Stat label="จำนวนครั้ง" value={stats.count === stats.solved ? String(stats.count) : `${stats.solved}/${stats.count}`} />
      </dl>

      <section aria-label="รายการเวลา" className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-bold text-white">เวลาของ {puzzle.label} <span className="text-sm font-normal text-slate-500">({solves.length} ครั้ง)</span></h2>
          {solves.length > 0 && (
            <button onClick={e => { e.currentTarget.blur(); clearSession(); }}
              className={`px-3 py-1.5 rounded-lg border text-[11px] transition ${
                confirmClear ? "border-rose-400 bg-rose-500/20 text-rose-200 font-bold" : "border-slate-600 text-slate-400 hover:border-rose-400 hover:text-rose-300"
              }`}>
              {confirmClear ? `กดอีกครั้งเพื่อลบทั้ง ${solves.length} ครั้ง (กู้คืนไม่ได้)` : "🗑 ล้างเวลาทั้งหมดของลูกนี้"}
            </button>
          )}
        </div>
        {solves.length === 0 ? (
          <p className="text-sm text-slate-500">ยังไม่มีเวลา — หมุนลูกตาม scramble ด้านบน แล้วเริ่มจับเวลาได้เลย</p>
        ) : (
          <ol className="max-h-96 overflow-y-auto divide-y divide-slate-800" reversed>
            {[...solves].reverse().map((s, i) => {
              const n = solves.length - i, open = openSolve === s.id;
              const pen = active => `px-2 py-1 rounded-md border text-[11px] font-bold transition ${
                active ? "border-neon-yellow bg-yellow-500/20 text-neon-yellow" : "border-slate-700 text-slate-500 hover:border-slate-400 hover:text-white"
              }`;
              return (
                <li key={s.id} className="py-2">
                  <div className="flex items-center gap-3">
                    <span className="w-10 text-right text-xs text-slate-600">{n}.</span>
                    <button onClick={e => { e.currentTarget.blur(); setOpenSolve(open ? null : s.id); }} aria-expanded={open}
                      className={`alg-code font-bold text-left flex-1 ${s.penalty === "DNF" ? "text-slate-500" : effectiveMs(s) === stats.best ? "text-neon-green" : "text-white"}`}>
                      {formatSolve(s)}
                    </button>
                    <button onClick={e => { e.currentTarget.blur(); togglePenalty(s.id, "+2"); }} aria-pressed={s.penalty === "+2"} className={pen(s.penalty === "+2")}>+2</button>
                    <button onClick={e => { e.currentTarget.blur(); togglePenalty(s.id, "DNF"); }} aria-pressed={s.penalty === "DNF"} className={pen(s.penalty === "DNF")}>DNF</button>
                    <button onClick={e => { e.currentTarget.blur(); removeSolve(s.id); }} aria-label={`ลบเวลาครั้งที่ ${n}`}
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

      <p className="mt-4 text-[11px] text-slate-600 leading-relaxed">
        เวลาทั้งหมดเก็บไว้ในเบราว์เซอร์ของเครื่องนี้เท่านั้น ไม่ได้ส่งไปที่ไหน · ao5 / ao12 คิดแบบ WCA (ตัดครั้งที่ดีสุดและแย่สุดออกก่อนเฉลี่ย, DNF นับเป็นแย่สุด) ·
        scramble เป็นแบบสุ่มท่า (random-move) สำหรับฝึกซ้อม ไม่ใช่ random-state แบบที่ใช้แข่งจริง
      </p>
    </div>
  );
}
