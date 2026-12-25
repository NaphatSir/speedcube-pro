import { useEffect, useLayoutEffect } from "react";

// effect ที่ต้องทำก่อนเบราว์เซอร์วาดเฟรมแรก (อ่านค่าที่จำไว้ / เด้งหน้า) — ไม่งั้นเห็นค่า default แวบหนึ่งก่อน
// ฝั่ง server ไม่มี layout ให้รอ จึงใช้ useEffect แทน (กัน warning ตอน SSR)
export const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;
