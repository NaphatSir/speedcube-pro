import BigCubePage from "@/components/BigCubePage";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สูตรเล่นรูบิค 7x7 — Reduction ทีละขั้น",
  description:
    "วิธีเล่นรูบิค 7x7 แบบ Reduction: ประกอบ Center 5x5, จับคู่ขอบ 5 ชิ้น, สูตรแก้ปีกกลับด้านทั้งคู่นอกและคู่ใน แล้วแก้แบบ 3x3 — ทุกสูตรตรวจกับตัวจำลองแล้ว พร้อม 3D Simulator",
  path: "/7x7",
});

export default function Page7x7() {
  return <BigCubePage slug="7x7" />;
}
