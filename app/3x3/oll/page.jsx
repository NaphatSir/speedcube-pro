import { ColorText } from "@/components/TopColor";
import OllSwitch from "./OllSwitch";
import { pageMeta } from "@/lib/site.mjs";

export const metadata = pageMeta({
  title: "สูตร OLL ครบ 57 เคส + ชุด 2-Look — 3x3",
  description:
    "รวมสูตร OLL ครบ 57 เคสระดับแข่ง จัดกลุ่มตามรูปทรง พร้อมชุด 2-Look 10 เคสสำหรับผู้เริ่มต้น แผนภาพมุมมองบนคำนวณจากเอนจินจริง โหมด Flashcard และ 3D Simulator",
  path: "/3x3/oll",
});

export default function OLLPage() {
  return (
    <div>
      <h2 className="text-xl font-bold text-neon-yellow mb-1">
        OLL — Orient Last Layer <span className="text-sm font-normal text-slate-400"><ColorText>(เก็บหน้าเหลืองเต็มใน 1 สูตร)</ColorText></span>
      </h2>
      <p className="text-xs text-slate-500 mb-5"><ColorText>แผนภาพ = มองหน้าเหลืองจากด้านบน (ด้านล่างของภาพ = หน้าที่หันเข้าหาตัว) · ช่องเทาเข้ม = ไม่ใช่เหลือง · แถบข้าง = สติกเกอร์เหลืองที่หันออกข้าง</ColorText></p>
      <OllSwitch />
    </div>
  );
}
