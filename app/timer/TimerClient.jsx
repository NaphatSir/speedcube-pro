"use client";

import { useMemo } from "react";
import { PUZZLES } from "@/lib/data.mjs";
import { formatMs, formatSolve, effectiveMs, sessionStats } from "@/lib/timer.mjs";
import { ChipGroup } from "@/components/ui";
import { useStopwatch } from "./useStopwatch";
import { useScramble } from "./useScramble";
import { useSessions } from "./useSessions";
import ScramblePanel from "./ScramblePanel";
import SolveList from "./SolveList";

const EVENT_OPTIONS = PUZZLES.map(p => ({ id: p.event, label: p.label }));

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

// หน้าจับเวลา: ประกอบ 3 ส่วนเข้าด้วยกัน — scramble (useScramble) · ตัวจับเวลา (useStopwatch) · เวลาที่เก็บไว้ (useSessions)
export default function TimerClient() {
  const scr = useScramble();
  const sessions = useSessions(scr.next); // โหลดเซสชันเสร็จ → สุ่ม scramble แรกของลูกที่เลือกค้างไว้
  const stopwatch = useStopwatch({
    canStart: () => !!scr.scrambleRef.current, // ระหว่างรอ scramble ยังเริ่มจับเวลาไม่ได้
    onStop: ms => {
      sessions.addSolve(ms, scr.scrambleRef.current);
      scr.next();
    },
  });
  const { phase, running } = stopwatch;
  const { solves } = sessions;

  const puzzle = PUZZLES.find(p => p.event === sessions.event) || PUZZLES[1];
  const stats = useMemo(() => sessionStats(solves), [solves]);
  const last = solves[solves.length - 1];
  const isPb = last && solves.length > 1 && last.penalty !== "DNF" && effectiveMs(last) === stats.best &&
    solves.filter(s => effectiveMs(s) === stats.best).length === 1;
  const shown = running || phase === "idle" ? formatMs(Math.max(0, stopwatch.elapsed)) : "0.00";

  const chooseEvent = (event, e) => {
    e.currentTarget.blur(); // ให้ Space ครั้งถัดไปเริ่มจับเวลา ไม่ใช่กดปุ่มนี้ซ้ำ
    sessions.setEvent(event);
    scr.next(event);
    stopwatch.reset();
  };

  return (
    <div>
      <ChipGroup label="เลือกลูกที่จะจับเวลา" options={EVENT_OPTIONS} value={sessions.event} onChange={chooseEvent} tone="cyan" className="mb-5" />

      <ScramblePanel puzzle={puzzle} scramble={scr.scramble} kind={scr.kind} locked={running} onNext={() => scr.next()} />

      {/* กรอบจับเวลา: ระหว่างเวลาเดินจะขยายเต็มจอ — แตะตรงไหนก็หยุดได้ และไม่มีอะไรรบกวนสายตา */}
      <div role="button" tabIndex={0} aria-label={`ตัวจับเวลา — ${PHASE_HINT[phase]}`} {...stopwatch.panelProps}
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

      <SolveList key={sessions.event} label={puzzle.label} solves={solves} best={stats.best}
        onTogglePenalty={sessions.togglePenalty} onRemove={sessions.removeSolve}
        onClear={() => { sessions.clear(); stopwatch.reset(); }} />

      <p className="mt-4 text-[11px] text-slate-600 leading-relaxed">
        เวลาทั้งหมดเก็บไว้ในเบราว์เซอร์ของเครื่องนี้เท่านั้น ไม่ได้ส่งไปที่ไหน · ao5 / ao12 คิดแบบ WCA (ตัดครั้งที่ดีสุดและแย่สุดออกก่อนเฉลี่ย, DNF นับเป็นแย่สุด) ·
        scramble ใช้ตัวสุ่มมาตรฐาน WCA ของ cubing.js (3x3, 2x2, 4x4, Pyraminx, Skewb, Square-1 เป็นแบบ random-state เหมือนสนามแข่ง) —
        ชุดที่ขึ้นป้าย &quot;สุ่มท่า (สำรอง)&quot; คือชุดที่ออกแทนเมื่อตัวสุ่มมาตรฐานคำนวณนานเกินไปหรือใช้ไม่ได้ในเบราว์เซอร์นี้
      </p>
    </div>
  );
}
