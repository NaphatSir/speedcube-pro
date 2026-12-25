"use client";

import { useCallback, useRef, useState } from "react";
import { generateScramble } from "@/lib/scramble.mjs";
import { takeWcaScramble, prefetchWcaScramble } from "@/lib/wcaScramble.mjs";

const WAIT_MS = 5000; // รอตัวสุ่มมาตรฐานได้นานสุดเท่านี้ (ตอนเปิดหน้าครั้งแรกต้องดาวน์โหลดก่อน) เกินนี้ออกชุดสำรองแทน

/**
 * scramble ที่กำลังแสดง — kind: "wca" = ตัวสุ่มมาตรฐานของ cubing.js, "local" = ตัวสุ่มท่าสำรอง
 * next(event) ขอชุดใหม่: ปกติมีชุดมาตรฐานคำนวณรอไว้แล้วจึงได้ทันที ถ้ายังไม่มี scramble จะว่าง ("กำลังสุ่ม")
 * จนกว่าจะคำนวณเสร็จ หรือครบ WAIT_MS แล้วออกชุดสำรอง — scramble ที่โชว์แล้วไม่ถูกเปลี่ยนใต้มือผู้ใช้อีก
 */
export function useScramble() {
  const [current, setCurrent] = useState({ text: "", kind: "local" });
  const scrambleRef = useRef(""); // ค่าล่าสุดสำหรับโค้ดที่ทำงานนอก render (ตอนหยุดเวลา)
  const eventRef = useRef("333");
  const requestRef = useRef(0);   // เลขคำขอล่าสุด — ผลของคำขอเก่าที่มาถึงทีหลังถูกทิ้ง
  const patience = useRef(WAIT_MS); // รอช้าไปแล้วรอบหนึ่ง = ไม่ให้รอซ้ำทุกครั้ง จนกว่าตัวมาตรฐานจะกลับมาทัน

  const show = useCallback((text, kind) => {
    scrambleRef.current = text;
    setCurrent({ text, kind });
  }, []);

  const next = useCallback((event = eventRef.current) => {
    eventRef.current = event;
    const request = ++requestRef.current;
    const showWca = text => {
      patience.current = WAIT_MS;
      show(text, "wca");
      prefetchWcaScramble(event); // คำนวณชุดถัดไปรอไว้เบื้องหลัง
    };

    const ready = takeWcaScramble(event);
    if (ready) { showWca(ready); return; }

    show("", "local");
    const giveUp = setTimeout(() => {
      if (requestRef.current !== request) return;
      patience.current = 0;
      show(generateScramble(event), "local");
    }, patience.current);
    // resolve เมื่อมีชุดมาตรฐานในคิว หรือเมื่อรู้แล้วว่าเบราว์เซอร์นี้ใช้ตัวมาตรฐานไม่ได้
    prefetchWcaScramble(event).then(() => {
      if (requestRef.current !== request || scrambleRef.current) return; // มีคำขอใหม่กว่า หรือออกชุดสำรองไปแล้ว (ชุดนี้เก็บไว้ใช้ครั้งหน้า)
      clearTimeout(giveUp);
      const wca = takeWcaScramble(event);
      if (wca) showWca(wca);
      else show(generateScramble(event), "local");
    });
  }, [show]);

  return { scramble: current.text, kind: current.kind, scrambleRef, next };
}
