import { PYRAMINX_L3E } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import { caseDiagramSVG } from "@/lib/kdiagram.mjs";

export const metadata = {
  title: "สูตรเล่นรูบิคพีระมิด Pyraminx & L3E",
  description:
    "วิธีเล่น Pyraminx สำหรับมือใหม่ทีละขั้น: ยอด+Centers, ขอบชั้นล่าง และสูตร Last 3 Edges ครบทุกเคส พร้อม 3D Simulator",
  openGraph: {
    title: "สูตรเล่นรูบิคพีระมิด Pyraminx & L3E",
    description: "วิธีเล่น Pyraminx มือใหม่ทีละขั้น และสูตร Last 3 Edges ครบทุกเคส พร้อม 3D Simulator",
  },
  alternates: { canonical: "/pyraminx" },
};

export default async function PagePyraminx() {
  const diagrams = await Promise.all(PYRAMINX_L3E.map(c => caseDiagramSVG("pyraminx", c.alg)));
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Pyraminx (พีระมิด)</h1>
      <p className="text-slate-400 mb-6">
        Pyraminx ง่ายกว่าที่เห็น — ชิ้นที่ต้องแก้จริงมีแค่ <span className="text-white font-semibold">ขอบ 6 ชิ้น</span> (ยอด 4 อันกับ center หมุนแก้ได้ทันทีโดยไม่กระทบใคร) ·
        สัญลักษณ์: <span className="alg-code text-neon-yellow">R / L / U</span> = หมุนก้อนรอบแกนยอดนั้น 120° ตามเข็ม, <span className="alg-code text-neon-yellow">&apos;</span> = ทวนเข็ม
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="ยอด + Centers" accent="text-neon-cyan">
          <p className="text-sm text-slate-300 leading-relaxed">
            หมุนยอดทั้ง 4 ให้สีตรงกับ center ข้างใต้ (ฟรี ไม่กระทบชิ้นอื่น)
            จากนั้นเลือกสีฐาน (เช่นเหลือง) คว่ำลงล่าง แล้วหมุนแกนใหญ่ให้ centers ทุกหน้าตรงสีกัน
          </p>
        </StepCard>

        <StepCard n={2} title="ขอบชั้นล่าง 3 ชิ้น" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed">
            ใส่ขอบของสีฐานทีละชิ้นแบบ intuitive — เอาขอบมาไว้ชั้นบนก่อน หันสีให้ถูกฝั่ง แล้วหมุนลงช่อง
            ลองเองได้ไม่เกิน 2-3 ท่าต่อชิ้น (เคล็ด: ขอบอยู่ฝั่งขวาใช้ <span className="alg-code text-neon-green">R U R&apos;</span> ฝั่งซ้ายใช้ <span className="alg-code text-neon-green">L&apos; U&apos; L</span> แบบเดียวกับ 3x3)
          </p>
        </StepCard>

        <StepCard n={3} title="ขอบ 3 ชิ้นสุดท้าย — เหลือแค่ 3 เคส" accent="text-neon-yellow" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">ถือหน้าที่เสร็จแล้วคว่ำลง แล้วดูขอบ 3 ชิ้นบนว่าตรงกับเคสไหน:</p>
          <div className="grid md:grid-cols-3 gap-4">
            {PYRAMINX_L3E.map((c, i) => (
              <AlgCard key={c.name} alg={c.alg} puzzle="pyraminx" accent="text-neon-yellow" border="hover:border-neon-yellow" diagramSvg={diagrams[i]}>
                <h3 className="font-bold text-white text-sm">{c.name}</h3>
              </AlgCard>
            ))}
          </div>
        </StepCard>
      </div>
    </div>
  );
}
