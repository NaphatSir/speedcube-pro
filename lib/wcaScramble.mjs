/* ============================================================
   scramble มาตรฐาน WCA จาก cubing.js — ใช้ได้เฉพาะในเบราว์เซอร์
   3x3 / 2x2 / 4x4 / Pyraminx / Skewb / Square-1 เป็นแบบสุ่มสภาพ (random-state) เหมือนที่ใช้แข่งจริง
   ลูกที่เหลือ (5x5-7x7, Megaminx, Clock) WCA เองก็ใช้แบบสุ่มท่า

   โหลดจาก /vendor/cubing ที่ scripts/vendor-cubing.mjs คัดลอกไว้ — ต้อง import ด้วย URL ตรง ๆ ไม่ผ่าน bundler
   เพราะ cubing.js คำนวณใน module worker ที่ bundler ของ Next แพ็กไม่ได้ (ดูคอมเมนต์ในสคริปต์นั้น)

   การคำนวณใช้เวลา (4x4 ราว 2 วินาที) จึงทำล่วงหน้าเก็บเข้าคิวไว้: หน้า Timer หยิบจากคิวได้ทันที
   ถ้าคิวว่าง ผู้เรียก (app/timer/useScramble.js) รอได้ช่วงสั้น ๆ แล้วใช้ตัวสุ่มท่าใน lib/scramble.mjs แทน
   ถ้าโหลดไม่ได้เลยจะเลิกลองทั้งรอบการเปิดหน้านี้ — หน้าเว็บไม่มีวันค้างรอ
============================================================ */
const BASE = '/vendor/cubing';
const TIMEOUT_MS = 30000;

let api = null;        // Promise ของโมดูล scramble (โหลดครั้งเดียว)
let unavailable = false; // โหลด/คำนวณพังไปแล้วรอบหนึ่ง — เลิกลองในรอบการเปิดหน้านี้ ไม่ยิงซ้ำ ๆ
const queue = new Map();    // event → scramble ที่คำนวณเสร็จรอใช้
const inflight = new Map(); // event → Promise ที่กำลังคำนวณ

function load() {
  return (api ??= (async () => {
    const [scramble, search] = await Promise.all([
      import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${BASE}/scramble/index.js`),
      import(/* webpackIgnore: true */ /* turbopackIgnore: true */ `${BASE}/search/index.js`),
    ]);
    search.setSearchDebug({ logPerf: false }); // ไม่ต้องพิมพ์เวลาที่ใช้ลง console ทุกครั้ง
    return scramble;
  })());
}

const withTimeout = (promise, ms) => Promise.race([
  promise,
  new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms)),
]);

// หยิบ scramble ที่เตรียมไว้ (ไม่มี = null)
export function takeWcaScramble(event) {
  return queue.get(event)?.shift() ?? null;
}

// เตรียม scramble ของ event นี้ไว้ 1 ชุด — resolve เมื่อมีของในคิว (หรือเมื่อรู้แล้วว่าใช้ไม่ได้) ไม่เคย reject
export function prefetchWcaScramble(event) {
  if (unavailable || typeof window === 'undefined' || queue.get(event)?.length) return Promise.resolve();
  if (!inflight.has(event)) {
    inflight.set(event, (async () => {
      try {
        const { randomScrambleForEvent } = await withTimeout(load(), TIMEOUT_MS);
        const alg = await withTimeout(randomScrambleForEvent(event), TIMEOUT_MS);
        if (!queue.has(event)) queue.set(event, []);
        queue.get(event).push(alg.toString());
      } catch {
        unavailable = true;
      } finally {
        inflight.delete(event);
      }
    })());
  }
  return inflight.get(event);
}
