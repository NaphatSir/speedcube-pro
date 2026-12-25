"use client";

import { useEffect, useSyncExternalStore } from "react";
import { PUZZLES } from "@/lib/data.mjs";

const STORE_KEY = "sc:timer:v1";
const MAX_SOLVES = 2000; // ต่อ 1 ลูก — กัน localStorage บวมไม่สิ้นสุด
const DEFAULT_EVENT = "333";
const EVENT_IDS = PUZZLES.map(p => p.event);
const EMPTY = [];
const BLANK = { event: DEFAULT_EVENT, solves: {} }; // ค่าตอนเรนเดอร์ฝั่ง server (ไม่มี localStorage)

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
  return { event: EVENT_IDS.includes(saved?.event) ? saved.event : DEFAULT_EVENT, solves };
}

/* ที่เก็บอยู่นอก React (localStorage) — ต่อเข้ากับ component ด้วย useSyncExternalStore
   React จึงจัดการช่วง hydrate ให้เอง: เรนเดอร์ค่าว่างให้ตรงกับ server ก่อน แล้วสลับเป็นค่าที่เก็บไว้ */
let cache = null; // อ่าน localStorage ครั้งเดียว แล้วใช้ค่าในหน่วยความจำ
const listeners = new Set();
const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
const getSnapshot = () => (cache ??= loadStore());
const getServerSnapshot = () => BLANK;

function update(fn) {
  cache = fn(getSnapshot());
  try { localStorage.setItem(STORE_KEY, JSON.stringify(cache)); } catch {}
  listeners.forEach(notify => notify());
}
// แก้รายการเวลาของลูกที่เลือกอยู่
const patch = fn => update(prev => ({ ...prev, solves: { ...prev.solves, [prev.event]: fn(prev.solves[prev.event] || EMPTY) } }));

const setEvent = event => update(prev => ({ ...prev, event }));
const addSolve = (ms, scramble) => {
  const solve = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ms, penalty: null, scramble, at: Date.now() };
  patch(list => [...list, solve].slice(-MAX_SOLVES));
};
const togglePenalty = (id, penalty) => patch(list => list.map(s => (s.id === id ? { ...s, penalty: s.penalty === penalty ? null : penalty } : s)));
const removeSolve = id => patch(list => list.filter(s => s.id !== id));
const clear = () => patch(() => EMPTY);

/**
 * เวลาที่จับไว้ แยกเซสชันตามลูก เก็บใน localStorage ของเครื่องนี้
 * onReady(event) ถูกเรียกหลัง mount พร้อมลูกที่เลือกค้างไว้ (ต้องเป็นฟังก์ชันที่ไม่เปลี่ยนตัวทุก render)
 */
export function useSessions(onReady) {
  const store = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  useEffect(() => { onReady(getSnapshot().event); }, [onReady]);
  return { event: store.event, solves: store.solves[store.event] || EMPTY, setEvent, addSolve, togglePenalty, removeSolve, clear };
}
