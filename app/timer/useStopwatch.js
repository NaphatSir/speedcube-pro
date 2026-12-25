"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { truncateMs } from "@/lib/timer.mjs";

const HOLD_MS = 350; // ต้องกดค้างนานเท่านี้ก่อนจะเริ่มได้ — กันเผลอแตะแล้วเวลาเดิน

const isInteractive = el => el instanceof Element && !!el.closest("button, a, input, select, textarea, summary");

/** ครอบ onClick ของปุ่มในหน้าจับเวลา: ทำงานเสร็จแล้วปล่อยโฟกัส — ไม่งั้น Space ครั้งถัดไปจะไปกดปุ่มเดิมซ้ำแทนที่จะเริ่มจับเวลา */
export const releaseFocus = fn => e => { e.currentTarget.blur(); fn(e); };

/**
 * ตัวจับเวลาแบบสนามแข่ง: idle → holding (กดค้าง) → ready (ค้างครบ ปล่อยได้) → running → idle
 * ควบคุมด้วย Spacebar หรือกด/แตะที่กรอบ (panelProps) · ระหว่างเวลาเดิน กดปุ่มใดก็ได้เพื่อหยุด
 *   canStart()  ยอมให้เริ่มกดค้างหรือไม่ (เช่น ยังไม่มี scramble = ยังไม่ให้เริ่ม)
 *   onArm()     เริ่มกดค้างแล้ว
 *   onStop(ms)  หยุดเวลาแล้ว — ms ตัดเศษแบบ WCA มาให้แล้ว
 */
export function useStopwatch({ canStart, onArm, onStop }) {
  const [phase, setPhase] = useState("idle");
  const [elapsed, setElapsed] = useState(0);
  // ตัวฟังคีย์บอร์ดต้องอ่านค่า "ล่าสุดเสมอ" โดยไม่ผูก listener ใหม่ทุก render — จึงเก็บใน ref
  const phaseRef = useRef("idle");
  const startRef = useRef(0);
  const holdTimer = useRef(null);
  const handlers = useRef({ canStart, onArm, onStop });
  useEffect(() => { handlers.current = { canStart, onArm, onStop }; });

  const go = useCallback(p => { phaseRef.current = p; setPhase(p); }, []);

  const finish = useCallback(() => {
    const ms = truncateMs(performance.now() - startRef.current);
    go("idle");
    setElapsed(ms);
    handlers.current.onStop?.(ms);
  }, [go]);

  // กดลง: ถ้ากำลังจับเวลา = หยุด · ถ้าว่างอยู่ = เริ่มนับการกดค้าง
  const press = useCallback(() => {
    if (phaseRef.current === "running") { finish(); return; }
    if (phaseRef.current !== "idle" || !handlers.current.canStart()) return;
    handlers.current.onArm?.();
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
    const down = e => {
      if (phaseRef.current === "running") { e.preventDefault(); if (!e.repeat) press(); return; }
      if (e.code === "Escape") { cancelHold(); return; }
      if (e.code !== "Space" || isInteractive(e.target)) return; // ปุ่ม/ลิงก์ที่โฟกัสอยู่ทำงานตามปกติ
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
      clearTimeout(holdTimer.current);
    };
  }, [press, release, cancelHold]);

  // ตัวเลขวิ่งระหว่างจับเวลา — เวลาจริงคิดจาก performance.now() ตอนหยุด ไม่ได้นับจากจำนวนเฟรม
  useEffect(() => {
    if (phase !== "running") return;
    let raf = requestAnimationFrame(function loop() {
      setElapsed(performance.now() - startRef.current);
      raf = requestAnimationFrame(loop);
    });
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const panelProps = {
    onPointerDown: e => {
      if (e.button > 0) return;
      // จับ pointer ไว้ — นิ้วเลื่อนออกนอกกรอบแล้วปล่อย ก็ยังได้ pointerup (บางเบราว์เซอร์ปฏิเสธ จึงไม่ให้พัง)
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
      press();
    },
    onPointerUp: release,
    onPointerCancel: cancelHold,
    onContextMenu: e => e.preventDefault(),
  };
  const reset = useCallback(() => setElapsed(0), []);

  return { phase, running: phase === "running", elapsed, reset, panelProps };
}
