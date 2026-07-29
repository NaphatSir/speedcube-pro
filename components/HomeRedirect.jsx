"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LAST_TAB_KEY, TABS } from "./Nav";

// เปิดหน้าแรก → พาไปแท็บล่าสุดที่ผู้ใช้เปิดทิ้งไว้ (ผู้เยี่ยมชมครั้งแรก/บอทเห็น landing ปกติ)
// เช็คกับรายชื่อแท็บจริงก่อน กันค่าเก่าที่ชี้ไป route ที่ถูกถอดออกแล้ว
export default function HomeRedirect() {
  const router = useRouter();
  useEffect(() => {
    try {
      const last = localStorage.getItem(LAST_TAB_KEY);
      if (last && TABS.some(t => last === t.href || last.startsWith(t.href + "/"))) router.replace(last);
    } catch {}
  }, [router]);
  return null;
}
