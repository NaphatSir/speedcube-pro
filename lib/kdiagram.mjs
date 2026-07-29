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
  let out = template;
  for (const orbitDef of kp.definition.orbits) {
    const orbit = pattern.patternData[orbitDef.orbitName];
    const n = orbitDef.numOrientations;
    for (let idx = 0; idx < orbitDef.numPieces; idx++) {
      for (let o = 0; o < n; o++) {
        const id = `${orbitDef.orbitName}-l${idx}-o${o}`;
        const src = `${orbitDef.orbitName}-l${orbit.pieces[idx]}-o${(n - orbit.orientation[idx] + o) % n}`;
        const color = fills[src];
        if (!color || !(id in fills)) continue;
        out = out.replace(new RegExp(`(<[^>]*\\bid="${id}"[^>]*>)`), tag =>
          tag.replace(/fill:\s*[^;"']+/, `fill: ${color}`).replace(/\bfill="[^"]+"/, `fill="${color}"`));
      }
    }
  }
  // minify: ตัดช่องว่างระหว่างแท็ก + ปัดทศนิยมยาว ๆ (เทมเพลต megaminx มีพิกัดละเอียดมาก HTML บวม)
  out = out.replace(/>\s+</g, '><').replace(/(\d+\.\d{2})\d+/g, '$1');
  // ให้ยืดเต็มกรอบการ์ด
  return out.replace(/<svg /, '<svg style="width:100%;height:100%" ');
}
