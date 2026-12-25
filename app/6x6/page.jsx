import BigCubePage from "@/components/BigCubePage";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สูตรเล่นรูบิค 6x6 — Reduction & Parity",
  description:
    "วิธีเล่นรูบิค 6x6 แบบ Reduction: ประกอบ Center 4x4, จับคู่ขอบ 4 ชิ้น, สูตรปีกกลับด้าน, OLL Parity และ PLL Parity แบบไม่แตะชิ้นอื่น — ทุกสูตรตรวจกับตัวจำลองแล้ว พร้อม 3D Simulator",
  path: "/6x6",
});

export default function Page6x6() {
  return <BigCubePage slug="6x6" />;
}
