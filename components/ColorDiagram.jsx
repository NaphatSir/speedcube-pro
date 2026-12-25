"use client";

import { useTopColor } from "./TopColor";

// แผนภาพนิ่งที่ pre-generate ครบ 6 สีด้านบน — สลับตามสีที่เลือกทันที ไม่ต้องคำนวณใหม่
export default function ColorDiagram({ variants, caption = "" }) {
  const { top } = useTopColor();
  const svg = variants[top] || variants.y;
  return (
    <div>
      <div className="h-40 rounded-xl bg-slate-950/60 border border-slate-800 overflow-hidden p-2"
        role="img" aria-label={caption || "แผนภาพคิวบ์"}
        dangerouslySetInnerHTML={{ __html: svg }} />
      {caption && <p className="text-[10px] text-slate-500 text-center mt-1">{caption}</p>}
    </div>
  );
}
