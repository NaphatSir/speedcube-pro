"use client";

import { useCallback, useRef, useState } from "react";
import { generateScramble } from "@/lib/scramble.mjs";
import { takeWcaScramble, prefetchWcaScramble } from "@/lib/wcaScramble.mjs";

const SWAP_WINDOW_MS = 1200; // scramble สำรองที่เพิ่งโชว์ไม่เกินเท่านี้ ยังสลับเป็นตัวมาตรฐานได้ (คนยังไม่ทันเริ่มหมุน)

/**
 * scramble ที่กำลังแสดง — kind: "wca" = ตัวสุ่มมาตรฐานของ cubing.js, "local" = ตัวสุ่มท่าสำรอง
 * next(event) ออกชุดใหม่ทันที: ใช้ตัวมาตรฐานที่คำนวณรอไว้ ถ้ายังไม่มีใช้ตัวสำรองไปก่อน (ไม่ให้คนรอ)
 * แล้วสั่งคำนวณชุดถัดไปไว้เบื้องหลัง · freeze() = ชุดนี้ถูกใช้แล้ว ห้ามสลับ
 */
export function useScramble() {
  const [current, setCurrent] = useState({ text: "", kind: "local" });
  const scrambleRef = useRef(""); // ค่าล่าสุดสำหรับโค้ดที่ทำงานนอก render (ตอนหยุดเวลา)
  const eventRef = useRef("333");
  const frozen = useRef(false);

  const show = useCallback((text, kind) => {
    scrambleRef.current = text;
    setCurrent({ text, kind });
  }, []);

  const next = useCallback((event = eventRef.current) => {
    eventRef.current = event;
    frozen.current = false;
    const ready = takeWcaScramble(event);
    const text = ready ?? generateScramble(event);
    const shownAt = performance.now();
    show(text, ready ? "wca" : "local");
    prefetchWcaScramble(event).then(() => {
      if (ready) return; // โชว์ตัวมาตรฐานไปแล้ว — ที่เพิ่งคำนวณเสร็จเก็บไว้ใช้ครั้งหน้า
      const untouched = scrambleRef.current === text && eventRef.current === event && !frozen.current;
      const better = untouched && performance.now() - shownAt < SWAP_WINDOW_MS ? takeWcaScramble(event) : null;
      if (!better) return;
      show(better, "wca");
      prefetchWcaScramble(event); // เติมคิวสำหรับครั้งถัดไป
    });
  }, [show]);

  const freeze = useCallback(() => { frozen.current = true; }, []);

  return { scramble: current.text, kind: current.kind, scrambleRef, next, freeze };
}
