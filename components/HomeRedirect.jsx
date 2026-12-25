"use client";

import { useRouter } from "next/navigation";
import { LAST_TAB_KEY, TABS } from "./Nav";
import { useBeforePaint } from "./useBeforePaint";

/* เปิดเว็บครั้งแรก → พาไปแท็บล่าสุดที่ผู้ใช้เปิดทิ้งไว้
   แต่ถ้ามาหน้าแรกจากการกดลิงก์ในเว็บเอง (โลโก้ / ปุ่ม Back) = ตั้งใจมา → ไม่เด้ง
   แยกสองกรณีด้วย sessionStorage: Nav จะตั้งธง "sc:in-app" หลังหน้าแรกที่เปิดในแท็บนี้ */
export default function HomeRedirect() {
  const router = useRouter();
  // ก่อนวาดเฟรมแรก — กันหน้าแรกแวบก่อนเด้ง
  useBeforePaint(() => {
    try {
      if (sessionStorage.getItem("sc:in-app")) return;
      const last = localStorage.getItem(LAST_TAB_KEY);
      if (last && TABS.some(t => last === t.href || last.startsWith(t.href + "/"))) router.replace(last);
    } catch {}
  }, [router]);
  return null;
}
