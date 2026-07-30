/* แผนภาพเคสแบบ SVG นิ่งสำหรับลูกที่ twisty 2D ไม่รองรับ (Pyraminx / Megaminx)
   ใช้เทมเพลต SVG + KPuzzle ของ cubing.js ระบายสีเองฝั่งเซิร์ฟเวอร์ — ไม่ต้องพึ่ง WebGL เลย
   convention การระบายสีตามซอร์สของ twisty:
   sticker (orbit, idx, o) ใช้สีเดิมของ (orbit, pieces[idx], (numOri - orientation[idx] + o) % numOri) */
import { puzzles } from "cubing/puzzles";
import { Alg } from "cubing/alg";
import { TOP_ROT } from "./cube.mjs";

const loaded = {};
async function load(puzzleId) {
  if (!loaded[puzzleId]) {
    const loader = puzzles[puzzleId];
    const [kp, template] = await Promise.all([loader.kpuzzle(), loader.svg()]);
    // สีเดิมของทุก sticker id จากเทมเพลต
    const fills = {};
    for (const m of template.matchAll(/<[^>]*\bid="([A-Za-z0-9_]+-l\d+-o\d+)"[^>]*>/g)) {
      const f = m[0].match(/fill:\s*([^;"']+)/) || m[0].match(/\bfill="([^"]+)"/);
      if (f) fills[m[1]] = f[1].trim();
    }
    loaded[puzzleId] = { kp, template, fills };
  }
  return loaded[puzzleId];
}

// สภาพก่อนทำสูตร (inverse ของ alg) เป็น SVG string — pre = rotation นำหน้า (เช่นหมุนสีที่เลือกขึ้นบน)
export function caseDiagramSVG(puzzleId, alg, pre = "") {
  return renderPattern(puzzleId, new Alg(`${pre} ${new Alg(alg).invert().toString()}`));
}

// สภาพหลัง apply สูตร/scramble ตรง ๆ (ใช้ทำภาพเป้าหมายของขั้น)
export function stateDiagramSVG(puzzleId, alg, pre = "") {
  return renderPattern(puzzleId, new Alg(`${pre} ${alg}`));
}

// ครบทุกสีด้านบน { w: svg, y: svg, ... } — ใช้กับตัวเลือกสี (ลูกทรงลูกบาศก์เท่านั้น)
export async function caseDiagramVariants(puzzleId, alg) {
  const out = {};
  for (const [c, rot] of Object.entries(TOP_ROT)) out[c] = await caseDiagramSVG(puzzleId, alg, rot);
  return out;
}

export async function stateDiagramVariants(puzzleId, alg) {
  const out = {};
  for (const [c, rot] of Object.entries(TOP_ROT)) out[c] = await stateDiagramSVG(puzzleId, alg, rot);
  return out;
}

async function renderPattern(puzzleId, algObj) {
  const { kp, template, fills } = await load(puzzleId);
  const pattern = kp.defaultPattern().applyAlg(algObj);
  // สีใหม่ของแต่ละ sticker id ตาม pattern (convention การระบายสีจากซอร์สของ twisty — ดูหัวไฟล์)
  const recolor = {};
  for (const orbitDef of kp.definition.orbits) {
    const orbit = pattern.patternData[orbitDef.orbitName];
    const n = orbitDef.numOrientations;
    for (let idx = 0; idx < orbitDef.numPieces; idx++) {
      for (let o = 0; o < n; o++) {
        const id = `${orbitDef.orbitName}-l${idx}-o${o}`;
        const color = fills[`${orbitDef.orbitName}-l${orbit.pieces[idx]}-o${(n - orbit.orientation[idx] + o) % n}`];
        if (color && id in fills) recolor[id] = color;
      }
    }
  }
  // ระบายสีรอบเดียวทั้งเทมเพลต แล้วถอด id ทิ้ง (ใช้แค่ตอนระบาย — ส่งถึงเบราว์เซอร์ไม่จำเป็น)
  let out = template.replace(/<[^>]*\bid="([A-Za-z0-9_]+-l\d+-o\d+)"[^>]*>/g, (tag, id) => {
    const color = recolor[id];
    if (color) tag = tag.replace(/fill:\s*[^;"']+/, `fill: ${color}`).replace(/\bfill="[^"]+"/, `fill="${color}"`);
    return tag.replace(/\s*\bid="[^"]*"/, '');
  });
  out = out
    .replace(/<title>[^<]*<\/title>/g, '')                       // ป้ายชื่อหน้า (F/R/...) ไม่ได้ใช้แสดงผล
    .replace(/style="fill:\s*([^;"']+);?"/g, 'fill="$1"')        // style ยาว → attribute สั้น
    .replace(/#([0-9a-fA-F])\1([0-9a-fA-F])\2([0-9a-fA-F])\3/g, '#$1$2$3') // #ffffff → #fff
    .replace(/>\s+</g, '><')
    .replace(/(\d+\.\d{2})\d+/g, '$1')                           // ปัดทศนิยมเหลือ 2 ตำแหน่ง
    .replace(/(\d+)\.00(?=\D)/g, '$1')                           // ตัด .00 และศูนย์ท้ายทศนิยม
    .replace(/(\d+\.\d)0(?=\D)/g, '$1');
  // ให้ยืดเต็มกรอบการ์ด
  return out.replace(/<svg /, '<svg style="width:100%;height:100%" ');
}
