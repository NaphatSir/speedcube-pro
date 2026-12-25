import Link from "next/link";
import { MEGAMINX_ALGS } from "@/lib/data.mjs";
import AlgCard from "@/components/AlgCard";
import StepCard from "@/components/StepCard";
import { caseDiagramSVG } from "@/lib/kdiagram.mjs";
import { pageMeta } from "@/lib/site.mjs";
import PuzzleLinks from "@/components/PuzzleLinks";

export const metadata = pageMeta({
  title: "สูตรเล่น Megaminx 12 หน้า ครบทุกขั้นตอน",
  description:
    "วิธีเล่น Megaminx (รูบิค 12 หน้า) สำหรับมือใหม่ทีละขั้น: ดาวชั้นล่าง, มุมชั้นแรก, S2L, ดาวชั้นบน (EO), จัดขอบ (EP), วางและบิดมุม พร้อม 3D Simulator",
  path: "/megaminx",
});

export default async function PageMegaminx() {
  const M = MEGAMINX_ALGS;
  const d = {};
  await Promise.all(["insertRight", "insertLeft", "eoAdjacent", "eoLine", "epCW", "cpCW"].map(async k => { d[k] = await caseDiagramSVG("megaminx", M[k]); }));
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Megaminx (รูบิค 12 หน้า)</h1>
      <p className="text-slate-400 mb-6">
        Megaminx = 3x3 ฉบับ 12 หน้า — ทุกอย่างคือหลักการเดิมแค่ยาวขึ้น ·
        สัญลักษณ์เพิ่ม: <span className="alg-code text-neon-pink">U2 / U3</span> = หมุนหน้าบน 2 / 3 ช่อง (หน้า 5 เหลี่ยม 1 ช่อง = 72°)
      </p>

      <div className="grid md:grid-cols-2 gap-5">
        <StepCard n={1} title="ดาวขาว + มุมชั้นแรก" accent="text-neon-cyan">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ทำดาวขาว (= Cross ของ 3x3 แต่มี 5 แฉก) แล้วใส่มุมชั้นแรกด้วย Sexy Move{" "}
            <span className="alg-code text-neon-cyan">R U R&apos; U&apos;</span> วนจนมุมหล่นถูกด้าน —
            วิธีเดียวกับขั้นที่ 1-2 ของ 3x3 เป๊ะ
          </p>
          <Link href="/3x3" className="inline-block px-3 py-1.5 rounded-lg border border-slate-600 text-xs text-slate-300 hover:border-neon-cyan hover:text-neon-cyan transition">
            🎯 ดูวิธีละเอียดที่ 3x3 ขั้น 1-2
          </Link>
        </StepCard>

        <StepCard n={2} title="ไล่ใส่ขอบทีละชั้น (S2L)" accent="text-neon-green">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ใส่ขอบชั้นกลางไล่ขึ้นไปเรื่อย ๆ จนเหลือแค่ชั้นบนสุด — สูตรเดียวกับขั้นที่ 3 ของ 3x3 เป๊ะ:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <AlgCard alg={M.insertRight} puzzle="megaminx" diagramSvg={d.insertRight} accent="text-neon-green" border="hover:border-neon-green">
              <span className="text-xs text-slate-500 -mb-2">ใส่ทางขวา</span>
            </AlgCard>
            <AlgCard alg={M.insertLeft} puzzle="megaminx" diagramSvg={d.insertLeft} accent="text-neon-green" border="hover:border-neon-green">
              <span className="text-xs text-slate-500 -mb-2">ใส่ทางซ้าย</span>
            </AlgCard>
          </div>
        </StepCard>

        <StepCard n={3} title="ดาวชั้นบน (EO)" accent="text-neon-yellow">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ทำขอบชั้นบนให้หงายสีบนขึ้นครบเป็นรูปดาว — สูตรเดียวกับ Yellow Cross ของ 3x3 ทำซ้ำจนครบ 5 แฉก:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <AlgCard alg={M.eoAdjacent} puzzle="megaminx" diagramSvg={d.eoAdjacent} accent="text-neon-yellow" border="hover:border-neon-yellow">
              <span className="text-xs text-slate-500 -mb-2">2 ขอบติดกัน</span>
            </AlgCard>
            <AlgCard alg={M.eoLine} puzzle="megaminx" diagramSvg={d.eoLine} accent="text-neon-yellow" border="hover:border-neon-yellow">
              <span className="text-xs text-slate-500 -mb-2">2 ขอบแบบเส้น</span>
            </AlgCard>
          </div>
        </StepCard>

        <StepCard n={4} title="จัดตำแหน่งขอบ (EP)" accent="text-violet-400">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            วนขอบ 3 ชิ้น: ขวา → หลัง-ขวา → หลัง-ซ้าย → ขวา ส่วนขอบ<span className="text-white font-semibold">หน้ากับซ้ายอยู่นิ่ง</span>{" "}
            — ถือขอบที่ถูกแล้วไว้ฝั่งหน้า/ซ้าย · วนชุดเดิมกลับทางใช้:{" "}
            <span className="alg-code text-violet-400">{M.epCCW}</span>{" "}
            (สูตรนี้อาจสลับมุมไปด้วย ไม่เป็นไร ขั้นถัดไปจัดมุมอยู่แล้ว)
          </p>
          <AlgCard alg={M.epCW} puzzle="megaminx" diagramSvg={d.epCW} accent="text-violet-400" border="hover:border-violet-400">
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก (วนตามภาพ)</span>
          </AlgCard>
        </StepCard>

        <StepCard n={5} title="วางตำแหน่งมุม (CP)" accent="text-neon-pink">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            วนมุม 3 ชิ้นให้ถูกตำแหน่ง (ยังบิดผิดด้านได้ ไม่เป็นไร): หน้า-ซ้าย → ซ้าย → หลัง → หน้า-ซ้าย
            ส่วนมุม<span className="text-white font-semibold">หน้า-ขวากับขวาอยู่นิ่ง</span> — วนชุดเดิมกลับทางใช้:{" "}
            <span className="alg-code text-neon-pink">{M.cpCCW}</span> · สูตรนี้ไม่แตะขอบที่จัดเสร็จแล้ว
          </p>
          <AlgCard alg={M.cpCW} puzzle="megaminx" diagramSvg={d.cpCW} accent="text-neon-pink" border="hover:border-neon-pink">
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก (วนตามภาพ)</span>
          </AlgCard>
        </StepCard>

        <StepCard n={6} title="บิดมุมให้ถูกด้าน (CO)" accent="text-neon-pink">
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            ขั้นสุดท้าย! ถือมุมที่บิดผิดไว้ขวา-หน้า แล้วทำ{" "}
            <span className="alg-code text-neon-pink">{M.co}</span> ซ้ำจนมุมนั้นถูกด้าน (2 หรือ 4 รอบ)
            จากนั้นหมุนเฉพาะชั้นบน (U) เอามุมผิดตัวถัดไปมาไว้ที่เดิมแล้วทำซ้ำ — หลักเดียวกับ R&apos; D&apos; R D ของ 3x3
            (ระหว่างทำลูกจะดูพัง ไม่ต้องตกใจ พอครบทุกมุมจะกลับมาเองอัตโนมัติ) ·{" "}
            <span className="alg-code text-neon-pink">FR</span> = หน้าล่างที่อยู่ติดทั้งหน้า F และหน้า R
            (หน้าเฉียงล่างขวา-หน้า — ไม่ใช่หน้าก้นลูก)
          </p>
          <AlgCard alg={M.co} puzzle="megaminx" accent="text-neon-pink" border="hover:border-neon-pink">
            <span className="text-xs text-slate-500 -mb-2">สูตรหลัก (กดดู 3D ว่า FR คือหน้าไหน)</span>
          </AlgCard>
        </StepCard>
      </div>
      <PuzzleLinks current="megaminx" />
    </div>
  );
}
