import { CROSS_EXAMPLE, CFOP_DEMO } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import { TopColorPicker } from "@/components/TopColor";
import { F2LBasicCards, F2LAdvSection } from "./F2LCards";

export const metadata = {
  title: "สูตร F2L & Cross ระดับแข่ง — CFOP 3x3",
  description:
    "รวมสูตร F2L (First 2 Layers) พื้นฐาน 6 เคส + ขั้นสูง 6 เคสไม่หมุนลูก พร้อมเทคนิค Cross ระดับแข่งจบใน 8 ท่า และตัวอย่างแก้ CFOP บน 3D Simulator",
  openGraph: {
    title: "สูตร F2L & Cross ระดับแข่ง — CFOP 3x3",
    description: "รวมสูตร F2L 3x3 พื้นฐานและขั้นสูง + เทคนิค Cross ระดับแข่ง พร้อม 3D Simulator",
  },
  alternates: { canonical: "/3x3/f2l" },
};

const CROSS_TIPS = [
  { emoji: "🧠", title: "วางแผนจบใน Inspection", text: "ใช้ 15 วินาทีก่อนเริ่มให้คุ้ม: หาขอบ Cross ครบทั้ง 4 ชิ้น แล้วคิดลำดับท่าจนจบในหัว เป้าหมายคือหมุน Cross ได้แบบไม่ต้องมองเลย (นักแข่งท็อปฝึกทำ Cross หลับตา) — ห้ามคิดไปหมุนไปเด็ดขาด" },
  { emoji: "⬇️", title: "ทำ Cross ที่ก้นลูกทันที", text: "ไม่ต้องทำดอกเดซี่ข้างบนแล้วพลิกลงแบบมือใหม่ — ใส่ขอบลงก้นลูกโดยตรง ประหยัดหลายท่าและจบแล้วพร้อมเข้า F2L ทันที ช่วงแรกจะอึดอัดเพราะมองชิ้นที่เสร็จไม่เห็น ให้เชื่อมือและเช็คจากสีข้างเอา" },
  { emoji: "✂️", title: "จำกัดไม่เกิน 8 ท่า", text: "ทุก Scramble แก้ Cross ได้ภายใน 8 ท่าเสมอ (ส่วนใหญ่ 5-6 ท่าก็พอ) — อย่ายึดลำดับขอบตายตัว ชิ้นไหนง่ายใส่ก่อน และมองหาจังหวะใส่ 2 ชิ้นพร้อมกันในท่าเดียว" },
  { emoji: "🔗", title: "Cross+1 — ต่อเข้า F2L ไร้รอยต่อ", text: "ระหว่างมือหมุนท่าท้าย ๆ ของ Cross ตาต้องเลิกมอง Cross แล้วไปหาคู่ F2L คู่แรกได้เลย ขั้นกว่านั้นคือวางแผนคู่แรกตั้งแต่ Inspection (Cross+1)" },
];

export default function F2LPage() {
  const demoAlg = CFOP_DEMO.map(p => p.alg).join(" ");
  return (
    <div>
      <TopColorPicker />
      <div className="bg-gradient-to-r from-violet-950/60 to-slate-900 border border-violet-500/40 rounded-2xl p-6 mb-8">
        <h2 className="font-orbitron font-bold text-xl text-neon-yellow mb-2">CFOP OVERVIEW</h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          CFOP (Cross → F2L → OLL → PLL) หรือ Fridrich Method คือระบบที่นักแข่งระดับโลกกว่า 90% ใช้ทำเวลาต่ำกว่า 10-15 วินาที
          หัวใจคือการรวม 2 ชั้นแรกเป็นขั้นตอนเดียว (F2L) แล้วปิดชั้นบนสุดด้วยสูตรสำเร็จเพียง 2 สูตร (OLL 1 สูตร + PLL 1 สูตร)
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-orbitron">
          <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-neon-cyan text-neon-cyan">CROSS ~4 ท่า</span>
          <span className="text-slate-500 self-center">→</span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-neon-green text-neon-green">F2L 4 คู่</span>
          <span className="text-slate-500 self-center">→</span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-neon-yellow text-neon-yellow">OLL 57 เคส</span>
          <span className="text-slate-500 self-center">→</span>
          <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-neon-pink text-neon-pink">PLL 21 เคส</span>
        </div>
        <div className="mt-5 max-w-md">
          <AlgCard alg={demoAlg} accent="text-neon-yellow" border="hover:border-neon-yellow">
            <p className="text-sm font-bold text-white">🎬 ตัวอย่างการแก้เต็มลูกแบบ CFOP (Cross → F2L → OLL → PLL)</p>
          </AlgCard>
        </div>
      </div>

      <h2 className="text-xl font-bold text-neon-cyan mb-1">Cross Technique — กากบาทระดับแข่ง</h2>
      <p className="text-sm text-slate-400 mb-4">Cross ที่ดีไม่ใช่แค่ &quot;ทำเสร็จ&quot; แต่ต้องจบใน 2-3 วินาทีด้วยท่าน้อยที่สุด แล้วไหลเข้า F2L ทันทีโดยไม่มีจังหวะหยุด</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {CROSS_TIPS.map(t => (
          <div key={t.title} className="bg-slate-900/70 border border-slate-700 rounded-2xl p-5 hover:border-neon-cyan transition">
            <div className="text-2xl mb-2">{t.emoji}</div>
            <h3 className="font-bold text-neon-cyan mb-1.5">{t.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t.text}</p>
          </div>
        ))}
      </div>
      <div className="max-w-md mb-10">
        <AlgCard alg={CROSS_EXAMPLE.alg} accent="text-neon-cyan" border="hover:border-neon-cyan">
          <p className="text-sm font-bold text-white">{CROSS_EXAMPLE.name}</p>
        </AlgCard>
      </div>

      <h2 className="text-xl font-bold text-neon-green mb-1">F2L — First 2 Layers</h2>
      <p className="text-sm text-slate-400 mb-4">จับคู่ Corner + Edge บนชั้นบน แล้วใส่ลงสล็อตพร้อมกันในขั้นตอนเดียว (แทนที่จะทำมุมกับขอบแยกกันแบบมือใหม่)</p>
      <F2LBasicCards />
      <F2LAdvSection />
    </div>
  );
}
