import { CLOCK_CROSS_STEPS, CLOCK_DEMO } from "@/lib/data.mjs";
import StepCard from "@/components/StepCard";
import Twisty from "@/components/Twisty";
import { pageMeta } from "@/lib/site.mjs";
import PuzzleLinks from "@/components/PuzzleLinks";

export const metadata = pageMeta({
  title: "วิธีเล่น Rubik's Clock เป็นระบบ",
  description:
    "แก้ Rubik's Clock แบบไม่ต้องจำเคส: กากบาททีละฝั่ง แล้วเก็บมุมทีละตัวด้วยหลักหมุดขึ้น-ลง — วิธีทั้งกระบวนการผ่านการพิสูจน์กับซิมูเลเตอร์ 200 scramble พร้อมตัวอย่างจริงบน 3D",
  path: "/clock",
});

export default function PageClock() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Rubik&apos;s Clock (นาฬิกา 18 เข็ม)</h1>
      <p className="text-slate-400 mb-6">
        Clock เป็นพัซเซิลสายตรรกะ: เข็ม 9 อันต่อฝั่ง คูณ 2 ฝั่ง เป้าหมายคือชี้ 12 นาฬิกาให้ครบทุกอัน —
        <span className="text-white font-semibold"> ไม่ต้องจำเคสเลย</span> ใช้ลำดับขั้นตายตัวชุดเดียวจบทุก scramble ·
        กลไกสำคัญ: เข็ม&quot;มุม&quot;ฝั่งหน้า-หลังติดแกนเดียวกัน (หน้าเดิน +1 หลังเดิน -1 เสมอ) ส่วนเข็มขอบและเข็มกลางแยกอิสระต่อฝั่ง ·
        หมุดขึ้น = dial นั้นลากเข็มรอบข้างไปด้วย
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="กากบาทฝั่งแรก (เข็มกลาง + ขอบ 4)" accent="text-neon-cyan" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            ไล่จับเข็มให้ &quot;ชี้ตรงกันเป็นกลุ่มโตขึ้นเรื่อย ๆ&quot; ทีละขั้น — แต่ละแถวคือ ดันหมุดตามซ้าย แล้วหมุนตามขวา:
          </p>
          <div className="space-y-2">
            {CLOCK_CROSS_STEPS.map((s, i) => (
              <div key={i} className="flex gap-3 items-start bg-slate-950/60 border border-slate-800 rounded-xl px-4 py-3">
                <span className="font-orbitron font-bold text-neon-cyan text-sm shrink-0">{i + 1}.</span>
                <div className="text-sm leading-relaxed">
                  <span className="text-neon-cyan font-semibold">{s.pin}</span>
                  <span className="text-slate-400"> → </span>
                  <span className="text-slate-200">{s.action}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            หลักการ: หมุดที่ขึ้นจะลากเข็มที่ตรงแล้วไปพร้อมกันทั้งกลุ่ม ส่วนเข็มเป้าหมายอยู่นิ่ง — กลุ่มเลยโตขึ้นทีละเข็มจนครบ 9
          </p>
        </StepCard>

        <StepCard n={2} title="พลิกลูก ทำกากบาทอีกฝั่ง" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed">
            พลิกลูก (ซ้าย-ขวา) แล้วทำขั้นตอน 1 ซ้ำเหมือนเดิมทุกอย่างกับฝั่งนี้
            — การหมุนฝั่งนี้ไม่แตะเข็มขอบ/เข็มกลางของฝั่งแรกที่ทำไว้แล้ว (มีแต่เข็มมุมที่ขยับ ซึ่งเราเก็บทีหลัง)
          </p>
        </StepCard>

        <StepCard n={3} title="เก็บมุมทีละตัว แล้วชี้ 12 พร้อมกัน" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed">
            เหลือแค่เข็มมุมที่ยังไม่ตรงกับเพื่อน: <span className="text-white font-semibold">ดันหมุดมุมนั้น&quot;ลง&quot; อีก 3 ตัวขึ้น</span> แล้วหมุน dial ตัวที่หมุดขึ้น
            จนเข็มทั้งกระดาน (ที่เดินไปพร้อมกัน) มาตรงกับเข็มมุมที่อยู่นิ่ง — ทำครบทุกมุมแล้วดันหมุดขึ้นทั้ง 4 หมุนทุกเข็มไปชี้ 12 พร้อมกัน
            มุมฝั่งหลังจะตรงเองอัตโนมัติเพราะอยู่แกนเดียวกับมุมฝั่งหน้า
          </p>
        </StepCard>

        <StepCard n={4} title="ดูตัวอย่างแก้จริงทั้งกระบวนการ" accent="text-neon-pink">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ตัวอย่างจริง: scramble มาตรฐาน แล้วแก้ด้วยวิธีข้างบนทุกขั้น (กด ▶ เล่นได้เลย) —
            สัญลักษณ์ <span className="alg-code text-neon-pink">UR4+</span> = หมุดบนขวาขึ้น หมุนตามเข็ม 4 ชั่วโมง, <span className="alg-code text-neon-pink">y2</span> = พลิกลูก
          </p>
          <div className="px-3 py-2 bg-slate-950 rounded-lg border border-slate-700 alg-code text-xs font-bold break-words text-neon-pink mb-3">
            {CLOCK_DEMO.solution}
          </div>
          <div className="h-72 rounded-xl border border-slate-800 bg-slate-950/60">
            <Twisty puzzle="clock" alg={CLOCK_DEMO.solution} setupAlg={CLOCK_DEMO.scramble} />
          </div>
        </StepCard>
      </div>
      <PuzzleLinks current="clock" />
    </div>
  );
}
