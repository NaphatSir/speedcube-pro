import BigCubePage from "@/components/BigCubePage";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สูตรเล่นรูบิค 5x5 — Reduction ทีละขั้น",
  description:
    "วิธีเล่นรูบิค 5x5 แบบ Reduction: ประกอบ Center 3x3, จับคู่ขอบ 3 ชิ้น, สูตรแก้ปีกกลับด้าน (Edge Parity) แล้วแก้แบบ 3x3 — ทุกสูตรตรวจกับตัวจำลองแล้ว พร้อม 3D Simulator",
  path: "/5x5",
});

export default function Page5x5() {
  return <BigCubePage slug="5x5" />;
}
