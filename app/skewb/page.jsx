import { SKEWB_CORNER_CASES, SKEWB_CENTER_ALGS } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import { caseDiagramSVG } from "@/lib/kdiagram.mjs";
import { pageMeta } from "@/lib/site.mjs";
import PuzzleLinks from "@/components/PuzzleLinks";

export const metadata = pageMeta({
  title: "สูตรเล่น Skewb ครบทุกเคส",
  description:
    "วิธีเล่น Skewb ทีละขั้น: หน้าแรก, บิดมุม 4 ตัวบน (เคสคู่ทแยงครบทุกแบบ) และวน Centers ด้วยสูตร 3-cycle เพียว ๆ ที่พิสูจน์แล้ว พร้อม 3D Simulator",
  path: "/skewb",
});

export default async function PageSkewb() {
  const cornerDiagrams = await Promise.all(SKEWB_CORNER_CASES.map(c => caseDiagramSVG("skewb", c.alg)));
  const centerDiagrams = await Promise.all(SKEWB_CENTER_ALGS.map(c => caseDiagramSVG("skewb", c.alg)));
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Skewb (ลูกบาศก์หมุนเฉียง)</h1>
      <p className="text-slate-400 mb-6">
        Skewb หมุนรอบ &quot;มุม&quot; ทีละครึ่งลูก — ความลับคือ<span className="text-white font-semibold">มุมไม่มีทางหลุดตำแหน่ง</span> (ทำหน้าแรกเสร็จ มุมที่เหลือจะอยู่ถูกที่เสมอ เหลือแค่บิดให้ตรง) ·
        สัญลักษณ์: <span className="alg-code text-neon-yellow">R / L / U / B / F</span> = หมุนก้อนรอบมุมนั้น 120° ตามเข็ม, <span className="alg-code text-neon-yellow">&apos;</span> = ทวนเข็ม
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="หน้าแรก (สีเหลือง) คว่ำลงล่าง" accent="text-neon-cyan" full>
          <p className="text-sm text-slate-300 leading-relaxed">
            เริ่มจากหน้าเหลือง: วางมุมเหลือง 4 ตัวรอบ center เหลืองให้ครบแบบ intuitive — มุมแต่ละตัวใส่ได้ใน 1-2 ท่า
            (เล็งให้สีข้างของมุมตรงกับมุมข้างเคียงด้วย ไม่ใช่แค่สีเหลืองลงล่าง)
            เสร็จแล้วคว่ำหน้าเหลืองลงล่างตลอดทั้งการแก้ที่เหลือ · center ของด้านข้างยังไม่ต้องสน เดี๋ยวขั้น 3 จัดการ
          </p>
        </StepCard>

        <StepCard n={2} title="บิดมุมบน 4 ตัว — มีแค่เคสคู่ทแยง" accent="text-neon-green" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            มุมชั้นบนอยู่ถูกตำแหน่งแล้วเสมอ (คุณสมบัติของ Skewb) เหลือแค่ &quot;บิด&quot; ให้สีบนหันขึ้น
            และการบิดจะเกิดเป็น<span className="text-white font-semibold">คู่ทแยง</span>เท่านั้น — ดูรูปว่าตรงเคสไหนแล้วทำสูตรนั้น
            ถ้าบิดทั้ง 4 มุม ให้ทำเคสคู่ทแยงทีละคู่ (2 รอบจบ) · สูตรทุกตัวไม่แตะหน้าเหลืองด้านล่างเลย
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKEWB_CORNER_CASES.map((c, i) => (
              <AlgCard key={c.name} alg={c.alg} puzzle="skewb" accent="text-neon-green" border="hover:border-neon-green" diagramSvg={cornerDiagrams[i]}>
                <h3 className="font-bold text-white text-sm">{c.name}</h3>
              </AlgCard>
            ))}
          </div>
        </StepCard>

        <StepCard n={3} title="วน Centers 5 ตัวที่เหลือ" accent="text-neon-yellow" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            ปิดท้ายด้วย center ด้านข้างและด้านบน — สูตรชุดนี้เป็น 3-cycle เพียว ๆ
            <span className="text-white font-semibold"> มุมทั้ง 8 ไม่ขยับแม้แต่นิดเดียว</span> ทำซ้ำ/หมุนลูกเปลี่ยนมุมมองได้ตามใจจนครบทุก center
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {SKEWB_CENTER_ALGS.map((c, i) => (
              <AlgCard key={c.name} alg={c.alg} puzzle="skewb" accent="text-neon-yellow" border="hover:border-neon-yellow" diagramSvg={centerDiagrams[i]}>
                <h3 className="font-bold text-white text-sm">{c.name}</h3>
              </AlgCard>
            ))}
          </div>
        </StepCard>
      </div>
      <PuzzleLinks current="skewb" />
    </div>
  );
}
