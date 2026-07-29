import BeginnerClient from "./BeginnerClient";

export const metadata = {
  title: "สอนเล่นรูบิค 3x3 มือใหม่ 7 ขั้นตอน (Beginner Method)",
  description:
    "วิธีเล่นรูบิค 3x3 สำหรับมือใหม่แบบละเอียดครบ 7 ขั้นตอน: White Cross, มุมชั้นแรก, ขอบชั้นกลาง, Yellow Cross, Sune, Jb-Perm, U-Perm พร้อมภาพเคสทุกแบบ ทางลัด 7 เคสมุมเหลือง และ 3D Simulator",
  alternates: { canonical: "/3x3" },
};

export default function BeginnerPage() {
  return <BeginnerClient />;
}
