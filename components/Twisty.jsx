"use client";

import { useEffect, useRef, useState } from "react";
import { useTopColor } from "./TopColor";
import { TOP_ROT } from "@/lib/cube.mjs";

const CUBE_PUZZLES = new Set(["2x2x2", "3x3x3", "4x4x4", "5x5x5", "6x6x6", "7x7x7"]);

/**
 * ครอบ <twisty-player> ของ cubing.js — 3D simulator สมจริง รองรับทุกลูก
 * puzzle: "3x3x3" | "2x2x2" | "4x4x4" | "5x5x5" | "6x6x6" | "7x7x7" | "pyraminx" | "megaminx" | "skewb" | "square1" | "clock"
 * setupAnchor "end" = ตั้งเคสก่อนสูตร (state ก่อนเล่น = inverse ของ alg)
 * ลูกทรงลูกบาศก์จะถูกหมุนทั้งลูกให้สีด้านบนที่เลือกขึ้นบนอัตโนมัติ (ปิดได้ด้วย fixedOrientation)
 */
export default function Twisty({
  puzzle = "3x3x3",
  alg = "",
  setupAlg = "",
  setupAnchor = "",
  controls = "bottom-row",
  visualization = "3D",
  hintFacelets = "floating",
  tempo = "1.2",
  fixedOrientation = false,
  className = "",
}) {
  const holderRef = useRef(null);
  const playerRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const { top } = useTopColor();
  // หมุนทั้งลูกให้สีที่เลือกขึ้นบน (เฉพาะลูกทรงลูกบาศก์) — ใส่รวมกับ setup ของเคส
  // fixedOrientation = ไม่หมุนตามสีที่เลือก (เช่นภาพ scramble ที่ต้องถือแบบมาตรฐาน ขาวบน-เขียวหน้า เสมอ)
  const rot = CUBE_PUZZLES.has(puzzle) && !fixedOrientation ? TOP_ROT[top] || "" : "";
  const fullSetup = [rot, setupAlg].filter(Boolean).join(" ");

  useEffect(() => {
    let cancelled = false;
    let poll = null;
    (async () => {
      await import("cubing/twisty");
      if (cancelled || !holderRef.current) return;
      let el = playerRef.current;
      const isNew = !el;
      if (isNew) {
        el = document.createElement("twisty-player");
        el.setAttribute("background", "none");
        el.style.width = "100%";
        el.style.height = "100%";
        playerRef.current = el;
      }
      // ตั้ง attribute ให้ครบก่อนต่อเข้า DOM — ถ้าต่อก่อนแล้วค่อยตั้ง init จะ race จนบางตัวค้างไม่วาด
      el.setAttribute("puzzle", puzzle);
      el.setAttribute("alg", alg);
      el.setAttribute("control-panel", controls);
      el.setAttribute("visualization", visualization);
      el.setAttribute("hint-facelets", hintFacelets);
      el.setAttribute("tempo-scale", tempo);
      // ห้าม removeAttribute สองตัวนี้ — cubing.js จะรับเป็น null แล้วพัง (alg เป็น null / anchor ไม่เข้าเคสไหน)
      // เช่นตอนสลับสีด้านบนเป็นขาว (rotation ว่าง) ขณะ player เปิดอยู่ จึงตั้งเป็นค่าว่าง/ค่า default แทน
      el.setAttribute("experimental-setup-alg", fullSetup);
      el.setAttribute("experimental-setup-anchor", setupAnchor || "start");
      if (isNew) holderRef.current.appendChild(el);
      // player 3D หลายตัวที่ init พร้อมกันบางตัวค้างไม่วาดจนกว่าจะมี attribute เปลี่ยน —
      // สะกิดซ้ำด้วยการ set ค่าเดิม (attributeChangedCallback ยิงเสมอ) เพื่อปลุกตัวที่ค้าง
      const nudge = () => { if (!cancelled && playerRef.current) playerRef.current.setAttribute("tempo-scale", tempo); };
      setTimeout(nudge, 1000);
      setTimeout(nudge, 3000);
      // TwistyPlayer ใช้ closed shadow DOM — ตรวจข้างในไม่ได้ จึงซ่อนป้ายโหลดด้วยตัวจับเวลาสั้น ๆ
      // (ป้ายอยู่ชั้นหลังตัว player ต่อให้ภาพมาช้ากว่านั้นก็แค่โผล่ทับป้ายเอง)
      poll = setTimeout(() => setLoading(false), 2500);
    })();
    return () => { cancelled = true; if (poll) clearTimeout(poll); };
  }, [puzzle, alg, fullSetup, setupAnchor, controls, visualization, hintFacelets, tempo]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-slate-400 gap-2">
          <span className="animate-spin inline-block">🧊</span> กำลังโหลด 3D...
        </div>
      )}
      <div ref={holderRef} className="w-full h-full" />
    </div>
  );
}
