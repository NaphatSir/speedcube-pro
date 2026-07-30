import BeginnerClient from "./BeginnerClient";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สอนเล่นรูบิค 3x3 มือใหม่ 7 ขั้นตอน",
  description:
    "วิธีเล่นรูบิค 3x3 สำหรับมือใหม่แบบละเอียดครบ 7 ขั้นตอน: White Cross, มุมชั้นแรก, ขอบชั้นกลาง, Yellow Cross, Sune, Jb-Perm, U-Perm พร้อม 3D Simulator",
  path: "/3x3",
});

export default function BeginnerPage() {
  return <BeginnerClient />;
}
