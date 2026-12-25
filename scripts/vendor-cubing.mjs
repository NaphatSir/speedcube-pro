/* คัดลอกส่วน "สุ่ม scramble" ของ cubing.js ไปไว้ที่ public/vendor/cubing ให้เบราว์เซอร์โหลดตรง ๆ
   ทำไมต้องทำ: cubing/scramble คำนวณใน module worker และหาไฟล์ worker ด้วย import.meta.resolve(…)
   ซึ่ง bundler ของ Next (Turbopack) แปลงไม่ได้ — import ผ่าน bundler จึงพังด้วย
   "Module worker instantiation failed" ทุกลูก · ไฟล์ ESM ใน node_modules ใช้ในเบราว์เซอร์ได้อยู่แล้ว
   ขาดอย่างเดียวคือ import ชื่อแพ็กเกจเปล่า ๆ ("random-uint-below") ที่เบราว์เซอร์หาไม่เจอ จึงแก้เป็น path ตรงนี้
   รันอัตโนมัติทุกครั้งที่ npm run dev / npm run build — โฟลเดอร์ปลายทางไม่เก็บใน git */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CUBING = path.join(ROOT, "node_modules/cubing/dist/lib/cubing");
// scramble = ตัวสุ่ม · search = ใช้แค่ setSearchDebug (ปิด log จับเวลาใน console) — สองตัวนี้ใช้ chunk ชุดเดียวกัน
const ENTRIES = ["scramble/index.js", "search/index.js"];
// แพ็กเกจภายนอกที่ต้องพ่วงไปด้วย: ชื่อที่ import → ไฟล์ต้นทาง (ต้องเป็น ESM ไฟล์เดียว ไม่มี import ต่อ)
const EXTERNAL = { "random-uint-below": "node_modules/random-uint-below/dist/esm/index.js" };

// import ทุกรูปแบบที่ชี้ไปไฟล์อื่น: static, dynamic, import.meta.resolve, new URL(…, import.meta.url)
const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|import\.meta\.resolve\(\s*|new URL\(\s*)"([^"\n]+)"/g;
const stripComments = src => src.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, " ")); // คงเลขบรรทัดไว้

export function vendorCubing(outDir = path.join(ROOT, "public/vendor/cubing")) {
  const files = new Map(); // path สัมพัทธ์ → เนื้อหาที่แก้ import แล้ว
  const unresolved = new Set();
  const visit = rel => {
    if (files.has(rel)) return;
    const abs = path.join(CUBING, rel);
    const source = fs.readFileSync(abs, "utf8");
    files.set(rel, null);
    const code = stripComments(source);
    const edits = [];
    for (const m of code.matchAll(SPECIFIER)) {
      const spec = m[2], at = m.index + m[1].length + 1;
      if (spec.startsWith(".")) {
        visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), spec)));
      } else if (EXTERNAL[spec]) {
        const target = path.posix.relative(path.posix.dirname(rel), `external/${spec}.js`);
        edits.push([at, spec.length, target.startsWith(".") ? target : `./${target}`]);
      } else if (!/^[a-z]+:/i.test(spec)) unresolved.add(`${spec} (ใน ${rel})`); // URL เต็ม (https:…) ไม่ใช่ไฟล์ที่ต้องพ่วง
    }
    let out = source;
    for (const [at, len, text] of edits.reverse()) out = out.slice(0, at) + text + out.slice(at + len);
    files.set(rel, out.replace(/\n\/\/# sourceMappingURL=.*\s*$/, "\n")); // ไม่ได้คัดลอก .map มาด้วย
  };
  ENTRIES.forEach(visit);
  if (unresolved.size) throw new Error(`cubing.js มี import ที่ยังไม่รู้จัก — เพิ่มใน EXTERNAL: ${[...unresolved].join(", ")}`);

  fs.rmSync(outDir, { recursive: true, force: true });
  for (const [rel, text] of files) {
    const dest = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, text);
  }
  for (const [name, src] of Object.entries(EXTERNAL)) {
    const dest = path.join(outDir, "external", `${name}.js`);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(ROOT, src), dest);
  }
  const { version } = JSON.parse(fs.readFileSync(path.join(ROOT, "node_modules/cubing/package.json"), "utf8"));
  fs.writeFileSync(path.join(outDir, "README.txt"),
    `ไฟล์ในโฟลเดอร์นี้สร้างอัตโนมัติจาก cubing.js ${version} (https://js.cubing.net/cubing/) โดย scripts/vendor-cubing.mjs\n` +
    `สัญญาอนุญาต: MPL-2.0 OR GPL-3.0-or-later — แก้ไขเพียงจุดเดียวคือ path ของ import "random-uint-below"\nอย่าแก้ไฟล์ในนี้ด้วยมือ\n`);
  // ให้ Node มองไฟล์ .js ในนี้เป็น ES module ด้วย (เทสต์ import ชุดนี้ตรง ๆ เพื่อยืนยันว่าใช้ได้จริง)
  fs.writeFileSync(path.join(outDir, "package.json"), '{ "type": "module" }\n');
  return { outDir, entries: ENTRIES, files: [...files.keys()], version };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = vendorCubing();
  console.log(`vendor-cubing: คัดลอก ${r.files.length} ไฟล์จาก cubing.js ${r.version} → ${path.relative(ROOT, r.outDir)}`);
}
