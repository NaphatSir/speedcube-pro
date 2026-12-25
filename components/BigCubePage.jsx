import Link from "next/link";
import { BIG_CUBES } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import { TopColorPicker } from "@/components/TopColor";
import PuzzleLinks from "@/components/PuzzleLinks";

const code = "alg-code text-neon-green";

/* หน้าคู่มือลูกใหญ่ (5x5 / 6x6 / 7x7) — โครงเดียวกันทุกขนาด ต่างกันที่จำนวนชิ้นและสูตรที่มีให้ใช้
   สูตรทุกตัวมาจาก BIG_CUBES ซึ่งตรวจกับ KPuzzle แล้ว (ดูคอมเมนต์ใน lib/data.mjs)
   แผนภาพเคสใช้ twisty แบบกางแบน 2D ฝั่ง client — ไม่ฝัง SVG ครบ 6 สีลง HTML เพราะลูกใหญ่ไฟล์จะหนักมาก */
export default function BigCubePage({ slug }) {
  const cube = BIG_CUBES[slug];
  const { n, twisty, even } = cube;
  const inner = n - 2;
  const hasLayer3 = cube.centerBars.length > 1;
  const card = { puzzle: twisty, diagram: true };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">รูบิค {slug} ({cube.nick})</h1>
      <p className="text-slate-400 mb-4">
        {slug} ใช้วิธี <span className="text-white font-semibold">Reduction</span> แบบเดียวกับ 4x4 — ประกอบ center, จับคู่ขอบ แล้วแก้แบบ 3x3 ·
        สัญลักษณ์: <span className={code}>Rw</span> = ขวา 2 ชั้น,{" "}
        {hasLayer3 && <><span className={code}>3Rw</span> = ขวา 3 ชั้น,{" "}</>}
        <span className={code}>2R</span>{hasLayer3 && <> / <span className={code}>3R</span></>} = ชั้นที่ 2{hasLayer3 && " / 3"} จากขวาชั้นเดียว
        {even && <>, <span className={code}>2-3Rw</span> = ชั้นที่ 2 ถึง 3 พร้อมกัน (ไม่รวมชั้นนอก)</>}
      </p>
      <TopColorPicker />

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title={`ประกอบ Center (${inner}x${inner} กลาง 6 หน้า)`} accent="text-neon-cyan" full>
          <p className="text-sm text-slate-300 leading-relaxed">
            {even ? (
              <>ลูกคู่ไม่มีชิ้นกลางยึดแกน <span className="text-white font-semibold">ต้องจำผังสีเอง</span>เหมือน 4x4 (ดูผังสีที่หน้า 4x4 ขั้นที่ 1) </>
            ) : (
              <>ลูกคี่มีชิ้นกลางสุดยึดกับแกน <span className="text-white font-semibold">สีของแต่ละหน้าจึงตายตัว</span> ไม่ต้องจำผังสีเหมือน 4x4 </>
            )}
            — ต่อชิ้น center เป็นแท่ง 1x{inner} บนหน้าอื่นก่อน แล้วหมุนชั้นในพาแท่งไปเสียบทีละแท่งจนเต็มหน้า
            ทำหน้าแรก → หน้าตรงข้าม → ไล่หน้าข้างที่เหลือ
          </p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed mb-4">
            สองหน้าสุดท้ายไม่มีที่ว่างให้พักแท่งแล้ว ใช้สูตรสลับแท่ง: <span className="text-white font-semibold">แท่งแนวตั้งฝั่งขวาของหน้า F ขึ้นไปอยู่ฝั่งซ้ายของหน้า U
            และแท่งฝั่งซ้ายของหน้า U ลงมาแทน</span> โดย center อีก 4 หน้าไม่ขยับเลย — หมุนหน้า F / U จัดแท่งที่ต้องการให้ตรงตำแหน่งก่อนทำ
            (ขั้นนี้ขอบกับมุมจะกระจาย ไม่เป็นไรเพราะยังไม่ได้ทำ)
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {cube.centerBars.map(b => (
              <AlgCard key={b.alg} alg={b.alg} {...card} accent="text-neon-cyan" border="hover:border-neon-cyan">
                <p className="text-sm font-bold text-white">{b.label}</p>
              </AlgCard>
            ))}
          </div>
        </StepCard>

        <StepCard n={2} title="จับคู่ขอบ (Edge Pairing)" accent="text-neon-green" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            ขอบ 1 ตำแหน่งมี {inner} ชิ้น ({even ? `ปีก ${inner} ชิ้น` : `ชิ้นกลาง 1 + ปีก ${inner - 1} ชิ้น`}) ต้องต่อชิ้นสีเดียวกันให้เป็นแท่งครบ 12 แท่ง —
            วางขอบที่กำลังต่อไว้<span className="text-white font-semibold">หน้า-ซ้าย</span> และขอบที่มีปีกที่ต้องการไว้<span className="text-white font-semibold">หน้า-ขวา</span> (แถวกลางของลูกทั้งคู่)
            สูตรนี้สลับปีกกันระหว่างสองขอบนั้น: <span className="text-white font-semibold">ปีกของขอบหน้า-ซ้ายในชั้นที่ระบุ (นับจากบน) ↔ ปีกของขอบหน้า-ขวาในชั้นเดียวกันแต่นับจากล่าง</span>{" "}
            — สลับฟากบน-ล่างเพราะท่าในวงเล็บคือท่าพลิกขอบหน้า-ขวากลับหัว ปีกที่ต้องการจึงต้องอยู่ฝั่งล่างของขอบหน้า-ขวา และหันสีสลับด้านกับขอบหน้า-ซ้าย
          </p>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            center ไม่พัง และขอบแท่งอื่นที่ต่อแล้วไม่แตก (ขอบชั้นบน 4 แท่งจะเวียนที่กัน แต่ยังเป็นแท่งครบ) — ถ้าปีกที่ต้องการอยู่ฝั่งบนของขอบหน้า-ขวา
            ให้พลิกขอบนั้นก่อนด้วยท่าในวงเล็บเปล่า ๆ <span className={code}>R U R&apos; F R&apos; F&apos; R</span>
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {cube.pairing.map(p => (
              <AlgCard key={p.alg} alg={p.alg} {...card} accent="text-neon-green" border="hover:border-neon-green">
                <p className="text-sm font-bold text-white">{p.label} <span className="font-normal text-slate-400">(นับจากบน)</span></p>
              </AlgCard>
            ))}
          </div>
        </StepCard>

        <StepCard n={3} title="ขอบแท่งสุดท้าย — ปีกกลับด้าน" accent="text-violet-400" full>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            ขอบสองแท่งสุดท้ายต่อด้วยสูตรขั้นที่ 2 ได้ตามปกติ แต่บางครั้งจะเหลือขอบแท่งเดียวที่<span className="text-white font-semibold">ปีกคู่หนึ่งกลับด้าน</span>อยู่
            (สีสลับกับชิ้นข้าง ๆ) — วางขอบนั้นไว้<span className="text-white font-semibold">หน้า-บน</span>แล้วทำสูตรนี้
            สลับปีกคู่นั้นเพียว ๆ center มุม และขอบแท่งอื่นไม่ขยับเลยแม้แต่ชิ้นเดียว
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {cube.edgeFlips.map(f => (
              <AlgCard key={f.alg} alg={f.alg} {...card} accent="text-violet-400" border="hover:border-violet-400">
                <p className="text-sm font-bold text-white">{f.label}</p>
              </AlgCard>
            ))}
          </div>
        </StepCard>

        <StepCard n={4} title="แก้แบบ 3x3" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ตอนนี้ลูกกลายเป็น 3x3 แล้ว (center = สีเดียวทั้งบล็อก, ขอบ = แท่งเดียว) — หมุนเฉพาะชั้นนอก
            แล้วแก้ด้วยวิธีเดียวกับ 3x3 ได้ทุกสูตร ตั้งแต่ Beginner 7 ขั้นจนถึง CFOP
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/3x3" className="inline-block px-3 py-1.5 rounded-lg border border-slate-600 text-xs text-slate-300 hover:border-neon-yellow hover:text-neon-yellow transition">
              🎯 3x3 Beginner 7 Steps
            </Link>
            <Link href="/4x4" className="inline-block px-3 py-1.5 rounded-lg border border-slate-600 text-xs text-slate-300 hover:border-neon-yellow hover:text-neon-yellow transition">
              🔷 ดูสูตร 3x3 เดโมบนลูกใหญ่ที่หน้า 4x4
            </Link>
          </div>
        </StepCard>

        {even ? (
          <StepCard n={5} title="OLL Parity & PLL Parity" accent="text-neon-pink">
            <p className="text-sm text-slate-300 leading-relaxed">
              ลูกคู่เจอ Parity แบบเดียวกับ 4x4 ได้ทั้งสองแบบ — สูตรข้างล่างเป็นแบบเพียว ๆ ไม่แตะชิ้นอื่นเลย
              จึงใช้ได้ทุกจังหวะ แม้ชั้นบนจะจัดเสร็จไปแล้ว
            </p>
          </StepCard>
        ) : (
          <StepCard n={5} title="ไม่มี OLL / PLL Parity" accent="text-neon-pink">
            <p className="text-sm text-slate-300 leading-relaxed">
              ลูกคี่<span className="text-white font-semibold">ไม่มี Parity ตอนแก้แบบ 3x3</span> — ชิ้นกลางของขอบกับชิ้นกลางของ center
              ทำตัวเหมือน 3x3 จริงทุกประการ ถ้าต่อขอบครบเป็นแท่งแล้ว (รวมขั้นที่ 3) จะไม่เจอขอบชี้ฟ้าแท่งเดียวหรือขอบสลับคู่เดียวแบบ 4x4 / 6x6
            </p>
          </StepCard>
        )}

        {even && (
          <>
            <StepCard n={6} title="OLL Parity — ขอบชี้ฟ้าแท่งเดียว" accent="text-neon-yellow">
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                เจอตอนทำหน้าบน: เหลือขอบพลิกอยู่แท่งเดียว (ปกติเป็นไปไม่ได้บน 3x3) — วางขอบนั้นไว้หน้า-บน สูตรนี้พลิกทั้งแท่งกลับ
              </p>
              <AlgCard alg={cube.ollParity} {...card} accent="text-neon-yellow" border="hover:border-neon-yellow">
                <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
              </AlgCard>
            </StepCard>
            <StepCard n={7} title="PLL Parity — ขอบสลับกันคู่เดียว" accent="text-neon-pink">
              <p className="text-sm text-slate-300 leading-relaxed mb-3">
                เจอตอน PLL แล้วเคสไม่ตรงตาราง 21 เคส — สูตรนี้สลับขอบหน้า-บนกับหลัง-บนทั้งแท่ง ทำแล้วค่อย PLL ต่อตามปกติ
              </p>
              <AlgCard alg={cube.pllParity} {...card} accent="text-neon-pink" border="hover:border-neon-pink">
                <span className="text-xs text-slate-500 -mb-2">สูตรหลัก</span>
              </AlgCard>
            </StepCard>
          </>
        )}
      </div>
      <PuzzleLinks current={slug} />
    </div>
  );
}
