import { PARITY_4X4 } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import ColorDiagram from "@/components/ColorDiagram";
import { TopColorPicker, ColorText } from "@/components/TopColor";
import { stateDiagramVariants, caseDiagramVariants } from "@/lib/kdiagram.mjs";

// scramble สำหรับภาพเป้าหมาย (ตรวจกับ KPuzzle แล้วว่า center ยังดูครบทุกหน้า)
const OLL_PARITY = PARITY_4X4.oll;
// ขั้น 1: center ครบแต่ขอบยังแตกคู่ — ประกอบจาก OLL parity (คง center เป๊ะ) สลับท่านอก
const STEP1_STATE = `${OLL_PARITY} R U B' L ${OLL_PARITY} D F R2 ${OLL_PARITY} U L2 B`;

// ขั้น 3: สูตร 3x3 หลัก ๆ เดโมบนลูก 4x4 จริง (สูตรชุดเดียวกับหน้า 3x3 ที่ตรวจกับเอนจินแล้ว)
const SOLVE_3X3_STEPS = [
  { name: "ชั้นแรก: มุม (Sexy Move)", alg: "R U R' U'", noDiagram: true,
    sub: "ทำกากบาทสีล่างแบบ 3x3 แล้ววน Sexy Move ใส่มุมจนครบ — ดูละเอียดที่ 3x3 ขั้น 1-2" },
  { name: "ขอบชั้นกลาง", alg: "U R U' R' U' F' U F",
    sub: "ใส่ทางขวา (ซ้ายใช้กระจก U' L' U L U F U' F') — เหมือน 3x3 ขั้น 3 เป๊ะ" },
  { name: "กากบาทชั้นบน", alg: "F R U R' U' F'",
    sub: "จุด → ตัว L → เส้นตรง → กากบาท ทำซ้ำเหมือน 3x3 ขั้น 4" },
  { name: "หงายมุมชั้นบน (Sune)", alg: "R U R' U R U2 R'",
    sub: "ถือมุมที่เสร็จไว้ซ้าย-หน้า วนจนเต็มหน้า — หรือใช้ตารางทางลัด 7 เคสของ 3x3" },
  { name: "สลับมุม (Jb-Perm)", alg: "R U R' F' R U R' U' R' F R2 U' R' U'",
    sub: "Headlights ไว้ซ้ายแล้วทำสูตร — เหมือน 3x3 ขั้น 6" },
  { name: "สลับขอบ (U-Perm)", alg: "R U' R U R U R U' R' U' R2",
    sub: "ด้านที่เสร็จหันไปหลัง ทำ 1-3 รอบจบ — เหมือน 3x3 ขั้น 7" },
];

export const metadata = {
  title: "สูตรเล่นรูบิค 4x4 — Reduction & Parity",
  description:
    "วิธีเล่นรูบิค 4x4 แบบ Reduction ทีละขั้น: ประกอบ Center, จับคู่ขอบ (Edge Pairing), แก้แบบ 3x3 พร้อม OLL Parity และ PLL Parity และ 3D Simulator",
  openGraph: {
    title: "สูตรเล่นรูบิค 4x4 — Reduction & Parity",
    description: "วิธีเล่นรูบิค 4x4 แบบ Reduction: Center, จับคู่ขอบ, OLL/PLL Parity พร้อม 3D Simulator",
  },
  alternates: { canonical: "/4x4" },
};

export default async function Page4x4() {
  const [step1Svg, pairingSvg, ollParitySvg, pllParitySvg, ...solveSvgs] = await Promise.all([
    stateDiagramVariants("4x4x4", STEP1_STATE),
    caseDiagramVariants("4x4x4", PARITY_4X4.pairing.replace(/[()]/g, " ")),
    caseDiagramVariants("4x4x4", PARITY_4X4.oll),
    caseDiagramVariants("4x4x4", PARITY_4X4.pll),
    ...SOLVE_3X3_STEPS.map(s => s.noDiagram ? Promise.resolve(null) : caseDiagramVariants("4x4x4", s.alg)),
  ]);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">รูบิค 4x4 (Revenge Cube)</h1>
      <p className="text-slate-400 mb-4">
        4x4 ใช้วิธี <span className="text-white font-semibold">Reduction</span> — ประกอบให้กลายเป็น 3x3 แล้วแก้แบบ 3x3 ·
        สัญลักษณ์เพิ่ม: <span className="alg-code text-neon-green">Rw</span> = ขวา 2 ชั้น,{" "}
        <span className="alg-code text-neon-green">2R</span> = ชั้นในขวาอย่างเดียว,{" "}
        <span className="alg-code text-neon-green">Uw2</span> = บน 2 ชั้นหมุน 180°
      </p>
      <TopColorPicker />

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="ประกอบ Center (2x2 กลาง 6 หน้า)" accent="text-neon-cyan">
          <p className="text-sm text-slate-300 leading-relaxed">
            4x4 ไม่มี center ตายตัว ต้องจำผังสีเอง: ขาวบน-เขียวหน้า → แดงขวา ส้มซ้าย น้ำเงินหลัง เหลืองล่าง
            เริ่มจากขาว → เหลือง (ฝั่งตรงข้าม) → ที่เหลือไล่ให้ถูกผัง
          </p>
          <p className="mt-3 text-xs text-slate-400 leading-relaxed">
            เทคนิค: ต่อชิ้น center เป็นแถว 1x2 บนหน้าอื่นก่อน แล้วหมุนเสียบเข้าหน้าเป้าหมายทีเดียว เช่น
            แถวอยู่หน้า F แนวตั้งฝั่งขวา → <span className="alg-code text-neon-cyan">Rw U Rw&apos;</span> เสียบขึ้นหน้าบน
            — ขั้นนี้อิสระ ไม่ต้องกลัวพังเพราะยังไม่มีอะไรเสร็จ
          </p>
          <div className="mt-3">
            <ColorDiagram variants={step1Svg} caption="เป้าหมายของขั้นนี้ — center ครบทุกหน้า (ขอบยังไม่ต้องสนใจ)" />
          </div>
        </StepCard>

        <StepCard n={2} title="จับคู่ขอบ (Edge Pairing)" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            นำขอบสีเดียวกันมาไว้ซ้าย-ขวาของชั้นกลาง แล้ว &quot;slice - ดีดออก - slice กลับ&quot; —
            สูตรในวงเล็บคือท่าดีดคู่ที่ต่อแล้วขึ้นชั้นบนโดยไม่พัง center ทำซ้ำจนขอบครบ 12 คู่
          </p>
          <AlgCard alg={PARITY_4X4.pairing} puzzle="4x4x4" accent="text-neon-green" border="hover:border-neon-green" diagramSvg={pairingSvg}>
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
          </AlgCard>
        </StepCard>

        <StepCard n={3} title="แก้แบบ 3x3 (ครบในตัว)" accent="text-violet-400" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ตอนนี้ลูกกลายเป็น 3x3 แล้ว (center = สีเดียว, ขอบ = คู่ติดกัน) — หมุนเฉพาะชั้นนอก
            แล้วไล่ตามการ์ดข้างล่างได้เลย ทุกสูตรคือชุดเดียวกับหน้า 3x3 แต่เดโมบนลูก 4x4 จริง:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SOLVE_3X3_STEPS.map((s, i) => (
              <AlgCard key={s.name} alg={s.alg} puzzle="4x4x4" accent="text-violet-400" border="hover:border-violet-400"
                diagramSvg={solveSvgs[i] || ""}>
                <div>
                  <p className="text-sm font-bold text-white"><ColorText>{s.name}</ColorText></p>
                  <p className="text-xs text-slate-400 mt-1"><ColorText>{s.sub}</ColorText></p>
                </div>
              </AlgCard>
            ))}
          </div>
        </StepCard>

        <StepCard n={4} title="OLL Parity" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            เจอตอนทำหน้าบน: เหลือขอบชี้ฟ้าอยู่คู่เดียว (ปกติเป็นไปไม่ได้บน 3x3) —
            ถือขอบคู่ที่พลิกไว้หน้าบน แล้วยิงยาวรอบเดียวจบ
          </p>
          <AlgCard alg={PARITY_4X4.oll} puzzle="4x4x4" accent="text-neon-yellow" border="hover:border-neon-yellow" diagramSvg={ollParitySvg}>
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
          </AlgCard>
        </StepCard>

        <StepCard n={5} title="PLL Parity" accent="text-neon-pink">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            เจอตอน PLL แล้วเคสไม่ตรงกับตาราง 21 เคส (ขอบสลับกัน 2 คู่ตรงข้าม) —
            ทำสูตรนี้ก่อนแล้วค่อย PLL ต่อตามปกติ
          </p>
          <AlgCard alg={PARITY_4X4.pll} puzzle="4x4x4" accent="text-neon-pink" border="hover:border-neon-pink" diagramSvg={pllParitySvg}>
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
          </AlgCard>
        </StepCard>
      </div>
    </div>
  );
}
