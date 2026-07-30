import { SQ1_ALGS } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import { caseDiagramSVG } from "@/lib/kdiagram.mjs";
import { pageMeta } from "@/lib/site.mjs";
import PuzzleLinks from "@/components/PuzzleLinks";

export const metadata = pageMeta({
  title: "สูตรเล่น Square-1 ทีละขั้น",
  description:
    "วิธีเล่น Square-1 สำหรับมือใหม่: คืนทรงลูกบาศก์, จัดมุม-ขอบทีละชั้น, สูตร Parity และแก้ชั้นกลาง — ทุกสูตรตรวจความถูกต้องกับซิมูเลเตอร์แล้ว พร้อม 3D",
  path: "/square1",
});

export default async function PageSquare1() {
  const dg = {};
  for (const [k, alg] of Object.entries(SQ1_ALGS)) dg[k] = await caseDiagramSVG("square1", alg);
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Square-1 (ลูกเปลี่ยนทรง)</h1>
      <p className="text-slate-400 mb-6">
        Square-1 มีชิ้นมุม (กว้าง 60°) กับชิ้นขอบ (แคบ 30°) ปนกัน หมุนแล้วรูปทรงเพี้ยนได้ —
        สัญลักษณ์: <span className="alg-code text-neon-yellow">(x,y)</span> = หมุนชั้นบน x ช่อง (ช่องละ 30°) และชั้นล่าง y ช่อง (บวก = ตามเข็ม), <span className="alg-code text-neon-yellow">/</span> = สับครึ่งขวา 180°
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="คืนทรงลูกบาศก์ (Cube Shape)" accent="text-neon-cyan" full>
          <p className="text-sm text-slate-300 leading-relaxed">
            ขั้นแรกทำแบบ intuitive: หมุนชั้นบน/ล่างสลับกับ <span className="alg-code text-neon-cyan">/</span> เพื่อ&quot;จับชิ้นขอบแคบ ๆ มารวมกลุ่มกัน&quot;
            — เป้าหมายคือให้ขอบ 30° เกาะกันเป็นแถบยาวก่อน แล้วทรงลูกบาศก์จะกลับมาเอง
            เคล็ด: พยายามสร้างรูป &quot;ดาว 8 แฉก&quot; ที่ชั้นหนึ่ง (ขอบทั้ง 8 อยู่ชั้นเดียวกัน) จากนั้น / เดียวแบ่งครึ่งก็ได้ทรงลูกบาศก์
          </p>
        </StepCard>

        <StepCard n={2} title="มุมให้ถูกชั้น (ขาวล่าง-เหลืองบน)" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            หมุนมุมที่อยู่ผิดชั้นมาไว้ฝั่งขวา แล้วใช้สูตรนี้ — จะสลับชุด &quot;มุม+ขอบข้าง&quot; ฝั่งขวาระหว่างชั้นบน↔ล่าง
            (ขอบยังไม่ต้องสนใจ เดี๋ยวขั้น 4 จัดเอง)
          </p>
          <AlgCard alg={SQ1_ALGS.cornersSwapLayer} puzzle="square1" accent="text-neon-green" border="hover:border-neon-green" diagramSvg={dg.cornersSwapLayer} />
        </StepCard>

        <StepCard n={3} title="จัดตำแหน่งมุมในชั้น" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            สูตรนี้<span className="text-white font-semibold">สลับมุมบนคู่ติดกัน (ฝั่งหน้า) พร้อมสลับมุมล่างคู่ตรงข้าม</span>ในครั้งเดียว
            — หมุนชั้นให้มุมที่จะสลับมาอยู่ตำแหน่งนั้นก่อนใช้ ทำซ้ำจนมุมทุกตัวเรียงถูกทั้งสองชั้น
          </p>
          <AlgCard alg={SQ1_ALGS.cornersPosition} puzzle="square1" accent="text-neon-green" border="hover:border-neon-green" diagramSvg={dg.cornersPosition} />
        </StepCard>

        <StepCard n={4} title="ขอบให้ถูกชั้น" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            สลับขอบข้ามชั้น 1 คู่ (ฝั่งขวา) — ขอบบนอีก 2 ตำแหน่งจะสลับกันเองด้วย (ไม่เป็นไร ขั้นถัดไปเก็บ)
            ทำซ้ำจนขอบเหลืองอยู่ชั้นบน ขอบขาวอยู่ชั้นล่างครบ
          </p>
          <AlgCard alg={SQ1_ALGS.edgesSwapLayer} puzzle="square1" accent="text-neon-yellow" border="hover:border-neon-yellow" diagramSvg={dg.edgesSwapLayer} />
        </StepCard>

        <StepCard n={5} title="เรียงขอบในชั้น" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            สูตรนี้<span className="text-white font-semibold">สลับขอบบนคู่ติดกัน + ขอบล่างคู่ติดกันพร้อมกัน</span> —
            หมุนชั้นตั้งเป้าให้ดี ทำซ้ำได้เรื่อย ๆ จนขอบเข้าที่ทั้งลูก
          </p>
          <AlgCard alg={SQ1_ALGS.edgesPermute} puzzle="square1" accent="text-neon-yellow" border="hover:border-neon-yellow" diagramSvg={dg.edgesPermute} />
        </StepCard>

        <StepCard n={6} title="Parity — เหลือขอบบน 2 ตัวสลับกัน" accent="text-neon-pink">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            เคสพิเศษของ Square-1 ที่ลูกอื่นไม่มี: เหลือขอบแค่คู่เดียวสลับกัน สูตรยาวหน่อยแต่<span className="text-white font-semibold">สลับขอบบนคู่ตรงข้ามล้วน ๆ</span> ไม่แตะชิ้นอื่นเลย
            — เสร็จแล้วกลับไปเก็บงานด้วยสูตรขั้น 5 ได้
          </p>
          <AlgCard alg={SQ1_ALGS.parity} puzzle="square1" accent="text-neon-pink" border="hover:border-neon-pink" diagramSvg={dg.parity} />
        </StepCard>

        <StepCard n={7} title="ชั้นกลางเพี้ยน (ปิดจ๊อบ)" accent="text-neon-cyan">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ถ้าจบแล้วชั้นกลางบิดครึ่งซีก ใช้สูตรนี้พลิกชั้นกลางกลับ (ชั้นบนจะหมุน 180° ไปด้วย — หมุนกลับได้เลย ไม่กระทบชิ้นไหน)
          </p>
          <AlgCard alg={SQ1_ALGS.middleFix} puzzle="square1" accent="text-neon-cyan" border="hover:border-neon-cyan" diagramSvg={dg.middleFix} />
        </StepCard>
      </div>
      <PuzzleLinks current="square1" />
    </div>
  );
}
