"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useState } from "react";
import { TOP_ROT, TOP_COLOR_NAMES, FACE_COLORS, DEFAULT_TOP, colorizeText, contentMap } from "@/lib/cube.mjs";

const KEY = "sc:top-color";
const TopColorContext = createContext({ top: DEFAULT_TOP, setTop: () => {} });

// อ่านค่าที่จำไว้ต้องเกิดก่อนเบราว์เซอร์วาดเฟรมแรก ไม่งั้นเห็นสีเหลือง (default) แวบก่อน —
// ใช้ useLayoutEffect ฝั่ง client (ฝั่ง server ใช้ useEffect กัน warning ตอน SSR)
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function TopColorProvider({ children }) {
  const [top, setTop] = useState(DEFAULT_TOP);
  useBeforePaint(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved && saved in TOP_ROT) setTop(saved);
    } catch {}
  }, []);
  const set = c => {
    setTop(c);
    try { localStorage.setItem(KEY, c); } catch {}
  };
  return <TopColorContext.Provider value={{ top, setTop: set }}>{children}</TopColorContext.Provider>;
}

export const useTopColor = () => useContext(TopColorContext);

// แถบเลือกสีด้านบนของคิวบ์ (= สีชั้นสุดท้าย, Cross อยู่ตรงข้าม) — จำค่าไว้ใน localStorage
export function TopColorPicker() {
  const { top, setTop } = useTopColor();
  return (
    <div className="flex flex-wrap items-center gap-2.5 mb-6 bg-slate-900/70 border border-slate-700 rounded-2xl px-4 py-2.5 w-fit">
      <span className="text-xs text-slate-400">🎨 สีด้านบน (ชั้นสุดท้าย — Cross อยู่ตรงข้าม):</span>
      <div className="flex gap-1.5" role="group" aria-label="เลือกสีด้านบนของคิวบ์">
        {Object.keys(TOP_COLOR_NAMES).map(c => (
          <button key={c} onClick={() => setTop(c)} title={`เอาสี${TOP_COLOR_NAMES[c]}ขึ้นด้านบน`}
            aria-label={`สี${TOP_COLOR_NAMES[c]}ขึ้นด้านบน`} aria-pressed={c === top}
            style={{ background: FACE_COLORS[c] }}
            className={`w-6 h-6 rounded-md border-2 transition ${
              c === top ? "border-white scale-110" : "border-slate-600 opacity-60 hover:opacity-100 hover:scale-105"
            }`} />
        ))}
      </div>
    </div>
  );
}

// ข้อความที่อ้างสี — แปลคำเรียกสีตาม orientation ที่เลือก
export function ColorText({ children }) {
  const { top } = useTopColor();
  return colorizeText(String(children), contentMap(top));
}
