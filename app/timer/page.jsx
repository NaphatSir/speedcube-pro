import TimerClient from "./TimerClient";
import PuzzleLinks from "@/components/PuzzleLinks";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "ตัวจับเวลารูบิค + Scramble ทุกลูก",
  description:
    "Timer สำหรับฝึก Speedcubing: สุ่ม scramble ได้ทั้ง 2x2-7x7, Pyraminx, Megaminx, Skewb, Square-1, Clock กด Spacebar หรือแตะจอเพื่อจับเวลา พร้อม ao5, ao12 และสถิติที่ดีที่สุด เก็บเวลาไว้ในเครื่อง",
  path: "/timer",
});

export default function TimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">ตัวจับเวลา + Scramble</h1>
      <p className="text-slate-400 mb-6">
        เลือกลูก หมุนตาม scramble แล้วจับเวลา — ระบบคิด ao5 / ao12 และเก็บสถิติแยกตามลูกให้อัตโนมัติ
      </p>
      <TimerClient />
      <PuzzleLinks current="" />
    </div>
  );
}
