"use client";

import { useTopColor } from "./TopColor";
import { DiagramFrame } from "./ui";

// แผนภาพนิ่งที่ pre-generate ครบ 6 สีด้านบน — สลับตามสีที่เลือกทันที ไม่ต้องคำนวณใหม่
export default function ColorDiagram({ variants, caption = "" }) {
  const { top } = useTopColor();
  return <DiagramFrame svg={variants[top] || variants.y} caption={caption} />;
}
