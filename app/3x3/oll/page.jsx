import { OLL_CASES } from "@/lib/data.mjs";
import CaseBrowser from "@/components/CaseBrowser";
import { ColorText } from "@/components/TopColor";

export const metadata = {
  title: "สูตร OLL 2-Look ครบ 10 เคส — 3x3",
  description:
    "รวมสูตร OLL แบบ 2-Look ครบ 10 เคส พร้อมแผนภาพมุมมองบนคำนวณจากเอนจินจริง โหมด Flashcard และ 3D Simulator",
  openGraph: {
    title: "สูตร OLL 2-Look ครบ 10 เคส — 3x3",
    description: "รวมสูตร OLL 2-Look ครบ 10 เคส สำหรับ 3x3 พร้อมแผนภาพมองบน และ 3D Simulator",
  },
  alternates: { canonical: "/3x3/oll" },
};

export default function OLLPage() {
  return (
    <div>
      <h2 className="text-xl font-bold text-neon-yellow mb-1">
        OLL — Orient Last Layer <span className="text-sm font-normal text-slate-400"><ColorText>(เก็บหน้าเหลืองเต็มใน 1 สูตร — ชุด 2-Look 10 เคส)</ColorText></span>
      </h2>
      <p className="text-xs text-slate-500 mb-5"><ColorText>แผนภาพ = มองหน้าเหลืองจากด้านบน (ด้านล่างของภาพ = หน้าที่หันเข้าหาตัว) · ช่องเทาเข้ม = ไม่ใช่เหลือง · แถบข้าง = สติกเกอร์เหลืองที่หันออกข้าง</ColorText></p>
      <CaseBrowser cases={OLL_CASES} kind="oll" accent="yellow" />
    </div>
  );
}
