/* ============================================================
   CONTENT DATA — พอร์ตจากเวอร์ชัน single-file (สูตรทั้งหมดตรวจกับเอนจิน/แหล่งอ้างอิงแล้ว)
============================================================ */

export const BEGINNER_STEPS = [
  { n: 1, title: 'White Cross', color: 'cyan', alg: null,
    desc: 'เริ่มจากทำ "ดอกเดซี่" (ขอบขาว 4 ชิ้นล้อม Center เหลืองด้านบน) จากนั้นหมุนขอบแต่ละชิ้นให้สีข้างตรงกับ Center แล้วหมุนหน้านั้น 180° พาขอบลงล่าง — จบขั้นนี้กากบาทขาวจะอยู่ด้านล่างโดยสีข้างตรง Center ทุกชิ้น และเราจะถือขาวลงล่างแบบนี้ไปตลอดทุกขั้น',
    cases: [
      { svg: { u: ['x', 'w', 'x', 'w', 'y', 'w', 'x', 'w', 'x'] }, label: '1) ดอกเดซี่',
        sub: 'ขอบขาว 4 ชิ้นล้อมเซ็นเตอร์เหลืองบนหน้าบน (มุมสีอะไรก็ได้)' },
      { cube: { set: { U: { 7: 'w' }, F: { 1: 'g' } } }, label: '2) จัดสีข้างให้ตรงเซ็นเตอร์',
        sub: 'หมุนชั้นบนจนสีข้างของขอบขาวตรงกับเซ็นเตอร์ แล้วหมุนหน้านั้น 180° พาขอบลงล่าง ทำครบทั้ง 4 ชิ้น' },
    ],
    casesNote: 'ช่องสีเทา = ยังไม่ต้องสนใจ' },
  { n: 2, title: 'First Layer Corners', color: 'green', alg: "R U R' U'",
    desc: 'ใส่มุมขาวทั้ง 4 ให้ชั้นล่างเต็ม — หามุมที่มีสีขาวบนชั้นบน เลื่อนมาไว้ตำแหน่งขวา-หน้า เหนือสล็อตเป้าหมาย แล้ววน "Sexy Move" ซ้ำจนมุมหล่นลงถูกที่ถูกด้าน (จะครบใน 1, 3 หรือ 5 รอบ) ถ้ามุมขาวติดอยู่ชั้นล่างแต่บิดผิดด้านหรืออยู่ผิดสล็อต ให้ถือสล็อตนั้นไว้ขวา-หน้าแล้ววน Sexy Move ต่อได้เลย สูตรจะดันขึ้นมาแก้ให้เอง',
    cases: [
      { cube: { base: 1, set: { U: { 8: 'g' }, F: { 2: 'w', 8: 'x' }, R: { 0: 'o', 6: 'x' } } }, label: 'มุมขาวเหนือสล็อต',
        sub: 'ตำแหน่งเริ่มมาตรฐาน — มุมขาวอยู่บนขวา-หน้า เหนือสล็อตว่าง วนสูตรจนหล่นลงถูกด้าน' },
      { cube: { base: 1, set: { U: { 8: 'w' }, F: { 2: 'o', 8: 'x' }, R: { 0: 'g', 6: 'x' } } }, label: 'ขาวหงายขึ้นบน',
        sub: 'ก็วนสูตรเดิมจากตำแหน่งเดียวกันได้เลย เดี๋ยวหล่นลงถูกด้านเอง' },
      { cube: { base: 1, set: { F: { 8: 'w' }, R: { 6: 'g' } } }, label: 'ขาวคาชั้นล่างบิดผิดด้าน',
        sub: 'ถือสล็อตนั้นไว้ขวา-หน้า แล้ววนสูตรเดิม สูตรจะดันมุมขึ้นมาแก้ให้เอง' },
    ],
    casesNote: 'ช่องสีเทา = ยังไม่ต้องสนใจ' },
  { n: 3, title: 'Second Layer Edges', color: 'violet', alg: "U R U' R' U' F' U F",
    desc: "ใส่ขอบชั้นกลาง 4 ชิ้น — หันขอบให้สีหน้าตรงกับ Center แล้วใช้สูตรใส่ไปทางขวา (ทางซ้ายใช้มุมกลับ: U' L' U L U F U' F') ถ้าขอบติดอยู่ในสล็อตแต่ผิดด้านหรือผิดช่อง ให้ทำสูตรกับสล็อตนั้น 1 รอบเพื่อดันขอบขึ้นชั้นบนก่อน แล้วค่อยใส่ใหม่",
    cases: [
      { cube: { base: 1, set: { U: { 7: 'o' }, F: { 1: 'g', 5: 'x' }, R: { 3: 'x' } } }, label: 'ใส่ทางขวา',
        sub: 'สีหน้า (เขียว) ตรงเซ็นเตอร์ สีบนเป็นสีของด้านขวา (ส้ม) → ใช้สูตรหลัก' },
      { cube: { base: 1, set: { U: { 7: 'r' }, F: { 1: 'g', 3: 'x' } } }, label: 'ใส่ทางซ้าย',
        sub: "สีบนเป็นสีของด้านซ้าย (แดง) → ใช้สูตรกระจก U' L' U L U F U' F'" },
      { cube: { base: 1, set: { F: { 5: 'o' }, R: { 3: 'g' } } }, label: 'ขอบคาสล็อตผิดด้าน',
        sub: 'ทำสูตรกับสล็อตนี้ 1 รอบเพื่อดันขอบขึ้นชั้นบน แล้วค่อยใส่ใหม่ให้ถูก' },
    ],
    casesNote: 'ช่องสีเทา = ยังไม่ต้องสนใจ' },
  { n: 4, title: 'Yellow Cross', color: 'yellow', alg: "F R U R' U' F'",
    desc: 'ทำกากบาทเหลืองบนหน้าบน — จากจุด (Dot) → ตัว L → เส้นตรง (Line) → กากบาท ทำสูตรเดิมซ้ำ โดยถือตัว L ไว้มุมซ้าย-หลัง และเส้นตรงแนวนอน',
    cases: [
      { svg: { u: ['x', 'n', 'x', 'n', 'y', 'n', 'x', 'n', 'x'] }, label: 'จุด (Dot)',
        sub: 'ไม่มีขอบเหลืองเลย — ทำสูตร 1 รอบ จะกลายเป็นตัว L' },
      { svg: { u: ['x', 'y', 'x', 'y', 'y', 'n', 'x', 'n', 'x'], hl: ['U1', 'U3'] }, label: 'ตัว L',
        sub: 'ถือให้ตัว L ชี้มุมซ้าย-หลัง แล้วทำสูตร 1 รอบ จะกลายเป็นเส้นตรง' },
      { svg: { u: ['x', 'n', 'x', 'y', 'y', 'y', 'x', 'n', 'x'], hl: ['U3', 'U5'] }, label: 'เส้นตรง (Line)',
        sub: 'ถือเส้นแนวนอน แล้วทำสูตร 1 รอบ ได้กากบาทเหลือง' },
    ],
    casesNote: 'ขั้นนี้ดูแค่ขอบ 4 ชิ้น — มุม (สีเทา) เป็นอะไรก็ได้ · ช่องเทาเข้ม = ไม่ใช่สีเหลืองแน่นอน' },
  { n: 5, title: 'Orient Yellow Corners', color: 'yellow', alg: "R U R' U R U2 R'",
    desc: 'ใช้สูตร "Sune" ทำหน้าเหลืองเต็ม — ถ้าเสร็จแล้ว 1 มุม: ถือมุมนั้นไว้ซ้าย-หน้า / ถ้าเสร็จ 0 หรือ 2 มุม: หมุนชั้นบนให้มุมซ้าย-หน้ามีสีเหลืองหันเข้าหาตัว แล้วทำสูตร ทำซ้ำแบบนี้อย่างมาก 4 รอบเหลืองจะเต็มหน้า',
    cases: [
      { svg: { u: ['n', 'y', 'n', 'y', 'y', 'y', 'y', 'y', 'n'], B: ['y', 'n', 'n'], L: ['n', 'n', 'n'], R: ['y', 'n', 'n'], F: ['n', 'n', 'y'], hl: ['U6'] },
        label: 'เหลืองเสร็จ 1 มุม (เคส Sune)', sub: 'ถือมุมที่เสร็จไว้ซ้าย-หน้า แล้วทำสูตร 1 รอบจบ' },
      { svg: { u: ['x', 'y', 'x', 'y', 'y', 'y', 'n', 'y', 'x'], F: ['y', 'n', 'x'], hl: ['F0'] },
        label: 'เหลืองเสร็จ 0 หรือ 2 มุม', sub: 'หมุนชั้นบน (U) จนมุมซ้าย-หน้ามีเหลืองหันเข้าหาตัว แล้วทำสูตร ทำซ้ำจนเหลืองเต็ม' },
    ],
    casesNote: 'ช่องเทาเข้ม = ไม่ใช่เหลืองแน่นอน · ช่องเทา = อะไรก็ได้' },
  { n: 6, title: 'Permute Corners', color: 'pink', alg: "R U R' F' R U R' U' R' F R2 U' R' U'",
    desc: 'สลับมุมให้ถูกตำแหน่งด้วย Jb-Perm ซึ่งสลับมุมคู่ฝั่งขวา — หาด้านที่มุม 2 ข้างสีเหมือนกัน (Headlights = คู่ที่ถูกแล้ว) หันไปทางซ้าย แล้วทำสูตร ถ้าไม่มี Headlights เลย ทำสูตร 1 รอบก่อน จะเกิด Headlights ขึ้น 1 ด้านเสมอ แล้วค่อยทำอีกรอบ — ครอบคลุมทุกเคสแน่นอน (สูตรนี้พาขอบชั้นบนสลับไปด้วย ไม่เป็นไร เดี๋ยวแก้ในขั้นที่ 7)',
    cases: [
      { svg: { F: ['g', 'x', 'g'], R: ['o', 'x', 'o'], B: ['b', 'x', 'b'], L: ['r', 'x', 'r'] },
        label: 'Headlights ครบ 4 ด้าน', sub: 'มุมครบทุกตัวแล้ว — ข้ามไปขั้นที่ 7 ได้เลย' },
      { svg: { F: ['g', 'x', 'o'], R: ['g', 'x', 'b'], B: ['b', 'x', 'o'], L: ['r', 'x', 'r'], hl: ['L0', 'L2'] },
        label: 'Headlights 1 ด้าน', sub: 'สลับมุมคู่ติดกัน — หมุนลูกให้ Headlights อยู่ซ้าย แล้วทำสูตร 1 รอบ' },
      { svg: { F: ['g', 'x', 'b'], R: ['o', 'x', 'r'], B: ['g', 'x', 'b'], L: ['o', 'x', 'r'] },
        label: 'ไม่มี Headlights เลย', sub: 'สลับมุมทแยง — ทำสูตร 1 รอบจากมุมไหนก็ได้ แล้วจะกลายเป็นแบบกลาง' },
    ],
    casesNote: 'มุมมองจากด้านบน (ด้านหน้าอยู่ล่างของภาพ) — ช่องสีเทาคือขอบที่ยังไม่จัด ไม่ต้องสนใจ มุมออกได้แค่ 3 แบบนี้เท่านั้น' },
  { n: 7, title: 'Permute Edges', color: 'pink', alg: "R U' R U R U R U' R' U' R2",
    desc: 'ขั้นสุดท้าย! สลับขอบ 3 ชิ้นด้วย U-Perm — หมุนชั้นบนให้มุมทุกตัวตรงสีข้างก่อน แล้วหันด้านที่ขอบเสร็จแล้ว (ถ้ามี) ไปด้านหลัง ทำสูตร 1-2 รอบ ลูกจะครบทุกหน้า 🎉 (ถ้าไม่มีขอบเสร็จเลย ทำสูตรจากมุมไหนก็ได้ 1 รอบก่อน จะเกิดขอบเสร็จขึ้นมา)',
    cases: [
      { svg: { F: ['g', 'o', 'g'], R: ['o', 'r', 'o'], B: ['b', 'b', 'b'], L: ['r', 'g', 'r'], arrows: [[3, 7], [5, 3], [7, 5]], hl: ['B1'] },
        label: 'มีขอบเสร็จ 1 ด้าน', sub: 'หันด้านที่เสร็จ (ในภาพคือน้ำเงิน) ไปด้านหลัง แล้วทำสูตร — ขอบ 3 ชิ้นที่เหลือจะวนตามลูกศร' },
      { svg: { F: ['g', 'b', 'g'], R: ['o', 'r', 'o'], B: ['b', 'g', 'b'], L: ['r', 'o', 'r'] },
        label: 'ไม่มีขอบเสร็จเลย', sub: 'ทำสูตรจากมุมไหนก็ได้ 1 รอบ จะเกิดขอบเสร็จ 1 ด้าน แล้วทำแบบซ้าย' },
    ],
    casesNote: 'ก่อนเริ่ม หมุนชั้นบน (U) ให้มุมทุกตัวตรงสีข้างก่อน แล้วค่อยดูขอบ' },
];

// ทางลัดขั้นที่ 5: แยกมุมเหลือง 7 เคส — คอมโบของสูตร 7 (Anti-Sune) + สูตร 8 (Sune) ตามแผ่นคู่มือมาตรฐาน
export const OCLL_SHORTCUTS = [
  { name: 'Anti-Sune', combo: 'สูตร 7', alg: "R U2 R' U' R U' R'" },
  { name: 'Sune', combo: 'สูตร 8', alg: "R U R' U R U2 R'" },
  { name: 'H-Shape', combo: '7 + 7', alg: "R U2 R' U' R U' R' R U2 R' U' R U' R'" },
  { name: 'Pi-Shape', combo: "7 + U' + 7", alg: "R U2 R' U' R U' R' U' R U2 R' U' R U' R'" },
  { name: 'U (Headlights)', combo: "7 + U' + 8", alg: "R U2 R' U' R U' R' U' R U R' U R U2 R'" },
  { name: 'T-Shape', combo: '7 + U + 8', alg: "R U2 R' U' R U' R' U R U R' U R U2 R'" },
  { name: 'Bowtie', combo: '7 + U2 + 8', alg: "R U2 R' U' R U' R' U2 R U R' U R U2 R'" },
];

export const F2L_CASES = [
  { name: 'Pair Made (คู่ติดกัน)', alg: "R U' R'", desc: 'เคสพื้นฐานที่สุด — มุม+ขอบต่อกันเป็นคู่บนชั้นบน (มุมซ้าย-หน้า ขาวหันซ้าย) หมุนใส่สล็อต 3 ท่าจบ · ถ้าคู่อยู่เยื้องไปทางขวา แค่หมุน U ให้มาตำแหน่งนี้ก่อน' },
  { name: 'Basic Insert (หน้า)', alg: "U' F' U F", desc: 'เวอร์ชันกระจก — มุมอยู่บนขวา-หน้า (ขาวหันขวา) ขอบอยู่ช่องหน้า เขียวหันเข้าหาตัว' },
  { name: 'Corner ลงแล้ว เหลือขอบ', alg: "U R U' R' U' F' U F", desc: 'มุมขาวลงสล็อตถูกด้านแล้ว แต่ขอบยังลอยชั้นบน — ดึงมุมขึ้นมาจับคู่แล้วใส่กลับพร้อมกัน' },
  { name: 'Corner ขาวหงายขึ้น', alg: "R U2 R' U' R U R'", desc: 'ขาวหันขึ้นฟ้า (ขอบรออยู่ช่องขวา) — ต้องตั้งมุมลงข้างก่อนแล้วค่อยจับคู่ใส่' },
  { name: 'Corner บิดคาสล็อต', alg: "R U' R' U R U' R'", desc: 'มุมอยู่ในสล็อตแต่บิดผิดด้าน (ขาวหันหน้า) — ดึงขึ้นมาจับคู่กับขอบบนชั้นบนแล้วใส่ใหม่' },
];

// F2L ขั้นสูง — คำอธิบายอิงวิธีถือจริง: เหลืองบน ขาวล่าง
export const F2L_ADV_CASES = [
  { name: 'Sledgehammer', alg: "R' F R F'", desc: 'ทริกเกอร์ 4 ท่าที่ควรฝึกให้ติดมือ — มุมขาวหันเข้าหาตัวบนขวา-หน้า ขอบคู่รออยู่ขวา-บน (สีหน้าหงายขึ้น) เก็บลงสล็อตโดยไม่แตะชั้นบนเลย' },
  { name: 'Hedgehammer (กระจก)', alg: "F R' F' R", desc: 'กระจกของ Sledgehammer — มุมขาวหันขวา ขอบคู่รออยู่หน้า-บน ฝึกคู่กันไว้ใช้ได้ทั้งสองฝั่ง' },
  { name: 'ใส่สล็อตหลัง-ขวา', alg: "R' U' R", desc: 'มุมขาวของสล็อตหลัง (ขาว-ส้ม-น้ำเงิน) อยู่บนหลัง-ขวาโดยขาวหันขวา ขอบอยู่หน้า-บน — 3 ท่าใส่สล็อตหลังตรง ๆ ไม่ต้องหมุนลูก (y) ให้เสียจังหวะ' },
  { name: 'มุมหงายขึ้น + ขอบหนีไปหลัง', alg: "U R U2 R' U R U' R'", desc: 'เคสยาก: ขาวหงายขึ้นฟ้าบนขวา-หน้า ส่วนขอบหนีไปหลัง-บน — สูตร 8 ท่าพาไปจับคู่กันแล้วใส่ โดยไม่หมุนลูก' },
  { name: 'มุม-ขอบติดกันแต่จับคู่ไม่ได้', alg: "U' R U' R' U R U R'", desc: 'มุมขาวหันขวาบนขวา-หน้า ขอบอยู่ขวา-บนแบบสีหน้าหงายขึ้น — ประกบตรง ๆ ไม่ได้ ต้องแยกก่อนแล้วจับคู่ใหม่ใน 8 ท่า' },
  { name: 'ขอบข้ามไปซ้าย-บน', alg: "U' R U R' U R U R'", desc: 'มุมขาวหันขวาบนขวา-หน้า แต่ขอบข้ามไปอยู่ฝั่งซ้าย-บน — ไล่เก็บได้ใน 8 ท่าโดยไม่หมุนลูกเช่นกัน' },
];

export const CROSS_EXAMPLE = { name: 'ตัวอย่าง Cross 5 ท่า', alg: "D' R' D F' D2" };

export const OLL_CASES = [
  { name: 'Dot', cat: 'Edges (Cross)', alg: "F R U R' U' F' f R U R' U' f'", note: 'ไม่มีขอบเหลืองเลย — สูตรยาวสุดของ 2-Look' },
  { name: 'L-Shape', cat: 'Edges (Cross)', alg: "f R U R' U' f'", note: 'ถือตัว L สีเหลืองไว้มุมขวา-หน้า (มุมเปิดชี้ไปซ้าย-หลัง)' },
  { name: 'Line', cat: 'Edges (Cross)', alg: "F R U R' U' F'", note: 'ถือเส้นแนวนอน' },
  { name: 'Sune', cat: 'Corners', alg: "R U R' U R U2 R'", note: 'สูตรที่ใช้บ่อยที่สุดในโลกรูบิค — มุมเหลืองเดียวอยู่ซ้าย-หน้า' },
  { name: 'Anti-Sune', cat: 'Corners', alg: "R U2 R' U' R U' R'", note: 'กระจกของ Sune — มุมเหลืองเดียวอยู่ขวา-หลัง' },
  { name: 'H-Shape', cat: 'Corners', alg: "R U R' U R U' R' U R U2 R'", note: 'เหลืองข้างหันออกซ้าย-ขวาทั้ง 4 มุม (Double Sune)' },
  { name: 'Pi-Shape', cat: 'Corners', alg: "R U2 R2 U' R2 U' R2 U2 R", note: 'หน้าบนเหมือน H แต่สติกเกอร์ข้างต่างกัน — เหลืองคู่หันออกทางซ้าย (อีก 2 มุมฝั่งขวาหันหน้า-หลัง)' },
  { name: 'U-Shape (Headlights)', cat: 'Corners', alg: "R2 D R' U2 R D' R' U2 R'", note: 'มุมเหลืองคู่หลังเสร็จแล้ว — Headlights (เหลืองคู่บนหน้า F) หันเข้าหาตัว' },
  { name: 'T-Shape', cat: 'Corners', alg: "r U R' U' r' F R F'", note: 'มุมเหลือง 2 ตัวเรียงฝั่งขวา' },
  { name: 'Bowtie (L)', cat: 'Corners', alg: "F' r U R' U' r' F R", note: 'มุมเหลืองทแยงกัน — หูโบว์' },
];

/* OLL เต็ม 57 เคส (สูตรมาตรฐาน) — ตรวจอัตโนมัติใน tests ว่า (1) ไม่แตะสองชั้นล่าง (2) 57 เคสไม่ซ้ำกันแม้หมุน U */
export const OLL_FULL_CASES = [
  { name: 'OLL 1', cat: 'Dot', alg: "R U2 R2 F R F' U2 R' F R F'" },
  { name: 'OLL 2', cat: 'Dot', alg: "F R U R' U' F' f R U R' U' f'" },
  { name: 'OLL 3', cat: 'Dot', alg: "f R U R' U' f' U' F R U R' U' F'" },
  { name: 'OLL 4', cat: 'Dot', alg: "f R U R' U' f' U F R U R' U' F'" },
  { name: 'OLL 17', cat: 'Dot', alg: "R U R' U R' F R F' U2 R' F R F'" },
  { name: 'OLL 18', cat: 'Dot', alg: "r U R' U R U2 r2 U' R U' R' U2 r" },
  { name: 'OLL 19', cat: 'Dot', alg: "r' R U R U R' U' M' R' F R F'" },
  { name: 'OLL 20', cat: 'Dot', alg: "r U R' U' M2 U R U' R' U' M'" },
  { name: 'OLL 5', cat: 'Square', alg: "r' U2 R U R' U r" },
  { name: 'OLL 6', cat: 'Square', alg: "r U2 R' U' R U' r'" },
  { name: 'OLL 7', cat: 'Lightning', alg: "r U R' U R U2 r'" },
  { name: 'OLL 8', cat: 'Lightning', alg: "r' U' R U' R' U2 r" },
  { name: 'OLL 11', cat: 'Lightning', alg: "r U R' U R' F R F' R U2 r'" },
  { name: 'OLL 12', cat: 'Lightning', alg: "F R U R' U' F' U F R U R' U' F'" },
  { name: 'OLL 39', cat: 'Lightning', alg: "L F' L' U' L U F U' L'" },
  { name: 'OLL 40', cat: 'Lightning', alg: "R' F R U R' U' F' U R" },
  { name: 'OLL 9', cat: 'Fish', alg: "R U R' U' R' F R2 U R' U' F'" },
  { name: 'OLL 10', cat: 'Fish', alg: "R U R' U R' F R F' R U2 R'" },
  { name: 'OLL 35', cat: 'Fish', alg: "R U2 R2 F R F' R U2 R'" },
  { name: 'OLL 37', cat: 'Fish', alg: "F R' F' R U R U' R'" },
  { name: 'OLL 13', cat: 'Knight', alg: "F U R U' R2 F' R U R U' R'" },
  { name: 'OLL 14', cat: 'Knight', alg: "R' F R U R' F' R F U' F'" },
  { name: 'OLL 15', cat: 'Knight', alg: "r' U' r R' U' R U r' U r" },
  { name: 'OLL 16', cat: 'Knight', alg: "r U r' R U R' U' r U' r'" },
  { name: 'OLL 21', cat: 'OCLL (Cross เสร็จ)', alg: "R U R' U R U' R' U R U2 R'" },
  { name: 'OLL 22', cat: 'OCLL (Cross เสร็จ)', alg: "R U2 R2 U' R2 U' R2 U2 R" },
  { name: 'OLL 23', cat: 'OCLL (Cross เสร็จ)', alg: "R2 D R' U2 R D' R' U2 R'" },
  { name: 'OLL 24', cat: 'OCLL (Cross เสร็จ)', alg: "r U R' U' r' F R F'" },
  { name: 'OLL 25', cat: 'OCLL (Cross เสร็จ)', alg: "F' r U R' U' r' F R" },
  { name: 'OLL 26', cat: 'OCLL (Cross เสร็จ)', alg: "R U2 R' U' R U' R'" },
  { name: 'OLL 27', cat: 'OCLL (Cross เสร็จ)', alg: "R U R' U R U2 R'" },
  { name: 'OLL 28', cat: 'ขอบอย่างเดียว', alg: "r U R' U' M U R U' R'" },
  { name: 'OLL 57', cat: 'ขอบอย่างเดียว', alg: "R U R' U' M' U R U' r'" },
  { name: 'OLL 29', cat: 'Awkward', alg: "R U R' U' R U' R' F' U' F R U R'" },
  { name: 'OLL 30', cat: 'Awkward', alg: "F U R U2 R' U' R U2 R' U' F'" },
  { name: 'OLL 41', cat: 'Awkward', alg: "R U R' U R U2 R' F R U R' U' F'" },
  { name: 'OLL 42', cat: 'Awkward', alg: "R' U' R U' R' U2 R F R U R' U' F'" },
  { name: 'OLL 31', cat: 'P', alg: "R' U' F U R U' R' F' R" },
  { name: 'OLL 32', cat: 'P', alg: "L U F' U' L' U L F L'" },
  { name: 'OLL 43', cat: 'P', alg: "F' U' L' U L F" },
  { name: 'OLL 44', cat: 'P', alg: "F U R U' R' F'" },
  { name: 'OLL 33', cat: 'T', alg: "R U R' U' R' F R F'" },
  { name: 'OLL 45', cat: 'T', alg: "F R U R' U' F'" },
  { name: 'OLL 34', cat: 'C', alg: "R U R2 U' R' F R U R U' F'" },
  { name: 'OLL 46', cat: 'C', alg: "R' U' R' F R F' U R" },
  { name: 'OLL 36', cat: 'W', alg: "L' U' L U' L' U L U L F' L' F" },
  { name: 'OLL 38', cat: 'W', alg: "R U R' U R U' R' U' R' F R F'" },
  { name: 'OLL 47', cat: 'L ใหญ่', alg: "F' L' U' L U L' U' L U F" },
  { name: 'OLL 48', cat: 'L ใหญ่', alg: "F R U R' U' R U R' U' F'" },
  { name: 'OLL 49', cat: 'L ใหญ่', alg: "r U' r2 U r2 U r2 U' r" },
  { name: 'OLL 50', cat: 'L ใหญ่', alg: "r' U r2 U' r2 U' r2 U r'" },
  { name: 'OLL 53', cat: 'L ใหญ่', alg: "r' U' R U' R' U R U' R' U2 r" },
  { name: 'OLL 54', cat: 'L ใหญ่', alg: "r U R' U R U' R' U R U2 r'" },
  { name: 'OLL 51', cat: 'Line', alg: "F U R U' R' U R U' R' F'" },
  { name: 'OLL 52', cat: 'Line', alg: "R U R' U R U' B U' B' R'" },
  { name: 'OLL 55', cat: 'Line', alg: "R U2 R2 U' R U' R' U2 F R F'" },
  { name: 'OLL 56', cat: 'Line', alg: "r' U' r U' R' U R U' R' U R r' U r" },
];

export const PLL_CASES = [
  { name: 'Aa-Perm', cat: 'Corners Only', alg: "x R' U R' D2 R U' R' D2 R2 x'" },
  { name: 'Ab-Perm', cat: 'Corners Only', alg: "x R2 D2 R U R' D2 R U' R x'" },
  { name: 'E-Perm', cat: 'Corners Only', alg: "x' R U' R' D R U R' D' R U R' D R U' R' D' x" },
  { name: 'Ua-Perm', cat: 'Edges Only', alg: "M2 U M U2 M' U M2" },
  { name: 'Ub-Perm', cat: 'Edges Only', alg: "M2 U' M U2 M' U' M2" },
  { name: 'H-Perm', cat: 'Edges Only', alg: "M2 U M2 U2 M2 U M2" },
  { name: 'Z-Perm', cat: 'Edges Only', alg: "M' U M2 U M2 U M' U2 M2 U'" },
  { name: 'T-Perm', cat: 'Adjacent Swap', alg: "R U R' U' R' F R2 U' R' U' R U R' F'" },
  { name: 'Ja-Perm', cat: 'Adjacent Swap', alg: "x R2 F R F' R U2 r' U r U2 x'" },
  { name: 'Jb-Perm', cat: 'Adjacent Swap', alg: "R U R' F' R U R' U' R' F R2 U' R' U'" },
  { name: 'F-Perm', cat: 'Adjacent Swap', alg: "R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R" },
  { name: 'Ra-Perm', cat: 'Adjacent Swap', alg: "R U' R' U' R U R D R' U' R D' R' U2 R' U'" },
  { name: 'Rb-Perm', cat: 'Adjacent Swap', alg: "U R2 F R U R U' R' F' R U2 R' U2 R" },
  { name: 'Ga-Perm', cat: 'G-Perms', alg: "R2 U R' U R' U' R U' R2 U' D R' U R D' U" },
  { name: 'Gb-Perm', cat: 'G-Perms', alg: "U' R' U' R U D' R2 U R' U R U' R U' R2 D" },
  { name: 'Gc-Perm', cat: 'G-Perms', alg: "R2 U' R U' R U R' U R2 U D' R U' R' D U" },
  { name: 'Gd-Perm', cat: 'G-Perms', alg: "U' R U R' U' D R2 U' R U' R' U R' U R2 D'" },
  { name: 'V-Perm', cat: 'Diagonal Swap', alg: "R' U R' U' y R' F' R2 U' R' U R' F R F" },
  { name: 'Y-Perm', cat: 'Diagonal Swap', alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'" },
  { name: 'Na-Perm', cat: 'Diagonal Swap', alg: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'" },
  { name: 'Nb-Perm', cat: 'Diagonal Swap', alg: "R' U R U' R' F' U' F R U R' F R' F' R U' R" },
];

export const CFOP_DEMO = [
  { label: 'CROSS', alg: "D' R' D F' D2" },
  { label: 'F2L', alg: "U R U' R' U' F' U F U2 L' U' L U F U' F' U R U' R'" },
  { label: 'OLL', alg: "R U R' U R U2 R'" },
  { label: 'PLL', alg: "R U R' U' R' F R2 U' R' U' R U R' F'" },
];

export const CAT_COLORS = {
  'Edges (Cross)': 'cyan', 'Corners': 'yellow',
  'Corners Only': 'violet', 'Edges Only': 'cyan', 'Adjacent Swap': 'green', 'G-Perms': 'yellow', 'Diagonal Swap': 'pink',
  // หมวดของ OLL เต็ม 57
  'Dot': 'violet', 'Square': 'cyan', 'Lightning': 'yellow', 'Fish': 'cyan', 'Knight': 'green',
  'OCLL (Cross เสร็จ)': 'yellow', 'ขอบอย่างเดียว': 'green', 'Awkward': 'pink', 'P': 'cyan',
  'T': 'yellow', 'C': 'green', 'W': 'violet', 'L ใหญ่': 'pink', 'Line': 'cyan',
};

export const COLOR_CLASS = {
  cyan:   { border: 'border-neon-cyan/50',   text: 'text-neon-cyan',   badge: 'bg-cyan-500/10 border-neon-cyan text-neon-cyan' },
  yellow: { border: 'border-neon-yellow/50', text: 'text-neon-yellow', badge: 'bg-yellow-500/10 border-neon-yellow text-neon-yellow' },
  green:  { border: 'border-neon-green/50',  text: 'text-neon-green',  badge: 'bg-green-500/10 border-neon-green text-neon-green' },
  pink:   { border: 'border-neon-pink/50',   text: 'text-neon-pink',   badge: 'bg-pink-500/10 border-neon-pink text-neon-pink' },
  violet: { border: 'border-violet-400/50',  text: 'text-violet-400',  badge: 'bg-violet-500/10 border-violet-400 text-violet-400' },
};

/* ---------- 2x2 ---------- */
export const PBL_CASES = [
  { name: 'บนสลับข้าง · ล่างเสร็จ', alg: "R U R' U' R' F R2 U' R' U' R U R' F'", note: 'T-Perm' },
  { name: 'บนสลับทแยง · ล่างเสร็จ', alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'", note: 'Y-Perm' },
  { name: 'บนข้าง · ล่างข้าง', alg: "R2 U' B2 U2 R2 U' R2" },
  { name: 'บนทแยง · ล่างทแยง', alg: 'R2 F2 R2' },
  { name: 'บนทแยง · ล่างข้าง', alg: "R2 U R2 U' R2 U R2 U' R2", note: 'ถือด้านทแยงไว้บน' },
];

/* ---------- 4x4 ---------- */
// ตรวจกับ KPuzzle (ลูก 4x4 จำลองจริง) แล้ว: OLL parity กระทบเฉพาะชั้นบน, PLL parity สลับ wings 2 คู่เพียว ๆ,
// sandwich จับคู่ขอบไม่ขยับ center แม้แต่ชิ้นเดียว
export const PARITY_4X4 = {
  pairing: "Uw' (R U R' F R' F' R) Uw",
  oll: "Rw U2 x Rw U2 Rw U2 Rw' U2 Lw U2 Rw' U2 Rw U2 Rw' U2 Rw'",
  pll: '2R2 U2 2R2 Uw2 2R2 2U2',
};

/* ---------- ลูกใหญ่ 5x5 / 6x6 / 7x7 (Reduction ต่อยอดจาก 4x4) ---------- */
// ตรวจกับ KPuzzle ทุกสูตร ทุกขนาด (tests/kpuzzle.test.mjs) โดยดู "หน้าตาที่เห็นจริง" ไม่ใช่เลขชิ้น:
// center = ทุกชิ้นยังอยู่บนหน้าสีตัวเอง, ขอบ = ชิ้นส่วนของขอบเดียวกันยังเกาะกันเป็นแท่งเดียวหรือไม่
//  - centerBars: เปลี่ยนเฉพาะ center ของหน้า F กับ U (อีก 4 หน้าคงเดิม) — ใช้สลับแท่งตอนเหลือ 2 หน้าสุดท้าย
//  - pairing: ไม่พัง center แม้แต่ชิ้นเดียว และการจับคู่เปลี่ยนเฉพาะขอบ FL กับ FR (ขอบอื่นยังเป็นแท่งครบ)
//    ผลจริง = ปีกของ FL ในชั้นที่ระบุ (นับจากบน) ↔ ปีกของ FR ในชั้นเดียวกันแต่นับจากล่าง (FR ถูกพลิกกลางสูตร)
//  - edgeFlips: สลับปีกคู่เดียวของขอบ FU เพียว ๆ — center/มุม/ขอบอื่นไม่ขยับเลย
//  - ollParity (ลูกคู่): พลิกขอบ FU ทั้งแท่งเพียว ๆ · pllParity (ลูกคู่): สลับขอบ FU↔BU ทั้งแท่งเพียว ๆ
// สัญลักษณ์: Rw = 2 ชั้นนอก, 3Rw = 3 ชั้นนอก, 2R / 3R = ชั้นที่ 2 / 3 ชั้นเดียว, 2-3Rw = ชั้นที่ 2 ถึง 3 พร้อมกัน
const wingFlip = (r, l) => `${r}2 B2 U2 ${l} U2 ${r}' U2 ${r} U2 F2 ${r} F2 ${l}' B2 ${r}2`;
const BAR_2 = { label: 'สลับแท่งชั้นที่ 2', alg: "Rw U2 Rw'" };
const BAR_23 = { label: 'สลับแท่งชั้นที่ 2-3 พร้อมกัน', alg: "3Rw U2 3Rw'" };
const PAIR_2 = { label: 'สลับปีกชั้นที่ 2', layers: [2], alg: "Uw' (R U R' F R' F' R) Uw" };
const PAIR_3 = { label: 'สลับปีกชั้นที่ 3 ชั้นเดียว', layers: [3], alg: "3U' (R U R' F R' F' R) 3U" };
const PAIR_23 = { label: 'สลับปีกชั้นที่ 2-3 พร้อมกัน', layers: [2, 3], alg: "3Uw' (R U R' F R' F' R) 3Uw" };
export const BIG_CUBES = {
  '5x5': {
    n: 5, twisty: '5x5x5', nick: "Professor's Cube", even: false,
    centerBars: [BAR_2],
    pairing: [PAIR_2],
    edgeFlips: [{ label: 'ปีกคู่ (ชั้นที่ 2) กลับด้าน', alg: wingFlip('2R', '2L') }],
  },
  '6x6': {
    n: 6, twisty: '6x6x6', nick: 'V-Cube 6', even: true,
    centerBars: [BAR_2, BAR_23],
    pairing: [PAIR_2, PAIR_3, PAIR_23],
    edgeFlips: [
      { label: 'ปีกคู่นอก (ชั้นที่ 2) กลับด้าน', alg: wingFlip('2R', '2L') },
      { label: 'ปีกคู่ใน (ชั้นที่ 3) กลับด้าน', alg: wingFlip('3R', '3L') },
    ],
    ollParity: wingFlip('2-3Rw', '2-3Lw'),
    pllParity: '2-3Rw2 U2 2-3Rw2 3Uw2 2-3Rw2 2-3Uw2',
  },
  '7x7': {
    n: 7, twisty: '7x7x7', nick: 'V-Cube 7', even: false,
    centerBars: [BAR_2, BAR_23],
    pairing: [PAIR_2, PAIR_3, PAIR_23],
    edgeFlips: [
      { label: 'ปีกคู่นอก (ชั้นที่ 2) กลับด้าน', alg: wingFlip('2R', '2L') },
      { label: 'ปีกคู่ใน (ชั้นที่ 3) กลับด้าน', alg: wingFlip('3R', '3L') },
    ],
  },
};

/* ---------- Pyraminx ---------- */
export const PYRAMINX_L3E = [
  { name: 'วน 3 ขอบตามเข็ม', alg: "R U' R' U' R U' R'" },
  { name: 'วน 3 ขอบทวนเข็ม', alg: "R U R' U R U R'" },
  { name: 'พลิก 2 ขอบ', alg: "L R' L' R U' R U R'" },
];

/* ---------- Megaminx ---------- */
// ตรวจกับ KPuzzle (Megaminx จำลองจริง) แล้ว: insert = สูตรขั้น 3 ของ 3x3 ใช้ได้ตรง ๆ (ไม่บิดหน้า center ค้าง),
// EP วนขอบ 3 ชิ้น ขวา → หลัง-ขวา → หลัง-ซ้าย (มุมอาจสลับด้วย — ไม่เป็นไร ขั้นถัดไปจัดมุมอยู่แล้ว),
// CP วนมุม 3 ชิ้น หน้า-ซ้าย → ซ้าย → หลัง เพียว ๆ ไม่แตะขอบ · epCCW/cpCCW = inverse แท้ของตัว CW (วนชิ้นชุดเดิมกลับทาง)
// CO: FR = หน้าล่างที่ติดทั้ง F และ R (ชื่อหน้าตาม cubing.js) — ห้ามใช้ D เพราะ D ไม่มีชิ้นร่วมกับ R สูตรจะไม่เกิดผลอะไรเลย
// ทำ 2 รอบ = บิดมุมบนขวา-หน้าอยู่กับที่ 1 จังหวะ, ครบ 6 รอบ = กลับ solved
export const MEGAMINX_ALGS = {
  insertLeft: "U' L' U L U F U' F'",
  insertRight: "U R U' R' U' F' U F",
  eoAdjacent: "F U R U' R' F'",
  eoLine: "F R U R' U' F'",
  epCW: "R U R' U R U3 R'",
  epCCW: "R U2 R' U' R U' R'",
  cpCW: "L' U2 R U2' L U2 R' U2'",
  cpCCW: "U2 R U2' L' U2 R' U2' L",
  co: "R' FR' R FR",
};

/* ---------- Puzzle registry (แท็บหลัก + twisty player) ---------- */
export const PUZZLES = [
  { slug: '2x2', label: '2x2', twisty: '2x2x2', event: '222' },
  { slug: '3x3', label: '3x3', twisty: '3x3x3', event: '333' },
  { slug: '4x4', label: '4x4', twisty: '4x4x4', event: '444' },
  { slug: '5x5', label: '5x5', twisty: '5x5x5', event: '555' },
  { slug: '6x6', label: '6x6', twisty: '6x6x6', event: '666' },
  { slug: '7x7', label: '7x7', twisty: '7x7x7', event: '777' },
  { slug: 'pyraminx', label: 'Pyraminx', twisty: 'pyraminx', event: 'pyram' },
  { slug: 'megaminx', label: 'Megaminx', twisty: 'megaminx', event: 'minx' },
  { slug: 'skewb', label: 'Skewb', twisty: 'skewb', event: 'skewb' },
  { slug: 'square1', label: 'Square-1', twisty: 'square1', event: 'sq1' },
  { slug: 'clock', label: 'Clock', twisty: 'clock', event: 'clock' },
];

// ลูกทรงลูกบาศก์ (NxN) — มีมุมมองกางแบน 2D และหมุนทั้งลูกตามสีด้านบนที่เลือกได้
export const isCubePuzzle = twistyId => /^(\d)x\1x\1$/.test(twistyId);

/* ---------- Skewb ---------- */
// ตรวจกับ KPuzzle จริงทุกสูตร + brute-force search ยืนยัน: มุม Skewb "ย้ายตำแหน่งไม่ได้" (หน้าแรกเสร็จ = ตำแหน่งมุมที่เหลือถูกเสมอ)
// และบิดได้เฉพาะ "คู่ทแยง" ของหน้าบนเท่านั้น (ผลรวม twist แยกราย tetrad ต้อง ≡ 0 mod 3) — เคสมุมจึงมีแค่นี้จริง ๆ
// สูตรมุม: บิดคู่ทแยงโดยหน้าล่าง (เหลือง) คงเดิมทั้งหน้า / สูตร centers: 3-cycle เพียว ๆ มุมทั้ง 8 ไม่ขยับเลย
export const SKEWB_CORNER_CASES = [
  { name: 'คู่ทแยง A (หน้า-ซ้าย + หลัง-ขวา)', alg: "R L R B' U' L B" },
  { name: 'คู่ทแยง A กลับทิศ', alg: "R' L' R' U L R' U'" },
  { name: 'คู่ทแยง B (หน้า-ขวา + หลัง-ซ้าย)', alg: "R L' U' R L F R" },
  { name: 'คู่ทแยง B กลับทิศ', alg: "R U L R F' L' R" },
];
export const SKEWB_CENTER_ALGS = [
  { name: 'วน 3 centers ข้าง ทวนเข็ม (หน้า→ขวา→หลัง)', alg: "R U R' U' L B R' B'" },
  { name: 'วน 3 centers ข้าง ตามเข็ม (หน้า→หลัง→ขวา)', alg: "B R B' L' U R U' R'" },
  { name: 'วนแนวตั้ง (หน้า→หลัง→บน)', alg: "R L U' B' R B R' L'" },
];

/* ---------- Square-1 ---------- */
// ตรวจกับ KPuzzle จริง: ทุกสูตรผ่านการเช็คว่า slash ทุกจังหวะไม่ตัดผ่ามุม (ถูกกติกาแน่นอน)
// และถอด effect จริงราย slot — คำอธิบายแต่ละสูตรเขียนตามผลที่วัดได้ ไม่ใช่ตามแหล่งอ้างอิง
export const SQ1_ALGS = {
  cornersSwapLayer: "(0,-4) / (0,3) / (0,1)",
  cornersPosition: "(1,0) / (0,-3) / (0,3) / (0,-3) / (0,-3) / (0,6) / (-1,0)",
  edgesSwapLayer: "(1,0) / (0,-3) / (0,-3) / (-1,-1) / (1,4) / (0,3) / (-1,0)",
  edgesPermute: "(0,2) / (0,-3) / (1,1) / (-1,2) / (0,-2)",
  parity: "/ (3,3) / (1,0) / (-2,-2) / (2,0) / (2,2) / (-1,0) / (-3,-3) / (-2,0) / (3,3) / (3,0) / (-1,-1) / (-3,0) / (1,1) / (-4,-3)",
  middleFix: "(0,-1) / (6,0) / (6,0) / (0,1)",
};

/* ---------- Clock ---------- */
// วิธีทั้งกระบวนการพิสูจน์ด้วยการจำลองบน KPuzzle: แก้ scramble สุ่ม 200 ชุดสำเร็จ 100%
// หลักฟิสิกส์ของลูก: เข็มมุมหน้า-หลังอยู่แกนเดียวกัน (หน้า +1 = หลัง -1) → แก้มุมฝั่งหน้าครบ มุมฝั่งหลังจะตรงเองเสมอ
export const CLOCK_CROSS_STEPS = [
  { pin: 'ดันหมุด "บน-ซ้าย" ขึ้น (อีก 3 ตัวลง)', action: 'หมุน dial บน-ซ้าย จนเข็ม "กลาง" ชี้ตรงกับเข็ม "ขอบขวา"' },
  { pin: 'ดันหมุด "บน-ขวา" ขึ้น (อีก 3 ตัวลง)', action: 'หมุน dial บน-ขวา จนเข็ม "กลาง+ขอบขวา" ตรงกับเข็ม "ขอบล่าง"' },
  { pin: 'ดันหมุด "ล่าง-ขวา" ขึ้น (อีก 3 ตัวลง)', action: 'หมุน dial ล่าง-ขวา จนเข็ม "กลาง+ขวา+ล่าง" ตรงกับเข็ม "ขอบซ้าย"' },
  { pin: 'ดันหมุดล่าง "ทั้งสอง" ขึ้น (บนสองตัวลง)', action: 'หมุน dial ล่างตัวไหนก็ได้ จนเข็มทั้งชุดตรงกับเข็ม "ขอบบน"' },
  { pin: 'ดันหมุดขึ้น "ทั้ง 4"', action: 'หมุน dial ใดก็ได้ให้เข็มทุกอันชี้ 12 นาฬิกาพร้อมกัน' },
];
export const CLOCK_DEMO = {
  scramble: "UR4+ DR3- DL2+ UL5+ U3+ R2- D4+ L1- ALL3+ y2 UR2- DR5+ DL3- UL1+ U4- R3+ D2- L5+ ALL2-",
  solution: "UL3- UR4- DR2- D2+ ALL6+ y2 UL6+ UR6+ DR5- D2+ DRw5- ALL5+ DLw1- ALL1+ ULw5+ ALL5-",
};

/* ---------- F2L Full 41 — สูตรชุดแนะนำจาก JPerm (Best F2L Algorithms PDF) ---------- */
// ตรวจด้วย engine ครบทุกสูตร: (1) เคสแตะเฉพาะชั้นบน + สล็อต FR (Cross และสล็อตอื่นสมบูรณ์)
// (2) ทำสูตรจากเคสแล้วจบ solved จริง (3) 41 เคสไม่ซ้ำกันเลย mod AUF
// สูตรที่ขึ้น y'/d = หมุนลูกก่อนแล้วเก็บสล็อตซึ่งย้ายไปข้างหลังด้วยมือขวา — แผนภาพคำนวณเผื่อ rotation ให้แล้ว
export const F2L_FULL_CASES = [
  { name: 'F2L 1', cat: 'ใส่พื้นฐาน', alg: "U (R U' R')" },
  { name: 'F2L 2', cat: 'ใส่พื้นฐาน', alg: "y U' (L' U L)" },
  { name: 'F2L 3', cat: 'ใส่พื้นฐาน', alg: "y (L' U' L)" },
  { name: 'F2L 4', cat: 'ใส่พื้นฐาน', alg: "(R U R')" },
  { name: 'F2L 5', cat: 'ย้ายขอบก่อนใส่', alg: "U' (R U R') U2 (R U' R')" },
  { name: 'F2L 6', cat: 'ย้ายขอบก่อนใส่', alg: "y U (L' U' L) U2 (L' U L)" },
  { name: 'F2L 7', cat: 'ย้ายขอบก่อนใส่', alg: "U' (R U2 R') U2 (R U' R')" },
  { name: 'F2L 8', cat: 'ย้ายขอบก่อนใส่', alg: "y U (L' U2 L) U2 (L' U L)" },
  { name: 'F2L 9', cat: 'ย้ายขอบ + กลับมุม', alg: "y U (L' U' L) U' (L' U' L)" },
  { name: 'F2L 10', cat: 'ย้ายขอบ + กลับมุม', alg: "U' (R U R') U (R U R')" },
  { name: 'F2L 11', cat: 'ย้ายขอบ + กลับมุม', alg: "y L U2 L2' U' L2 U' L'" },
  { name: 'F2L 12', cat: 'ย้ายขอบ + กลับมุม', alg: "R' U2 R2 U R2' U R" },
  { name: 'F2L 13', cat: 'ย้ายขอบ + กลับมุม', alg: "y U (L' U L) U' (L' U' L)" },
  { name: 'F2L 14', cat: 'ย้ายขอบ + กลับมุม', alg: "U' (R U' R') U (R U R')" },
  { name: 'F2L 15', cat: 'แยกคู่ข้ามหัว', alg: "M U (L F' L') U' M'" },
  { name: 'F2L 16', cat: 'แยกคู่ข้ามหัว', alg: "y M U' (R' F R) U M'" },
  { name: 'F2L 17', cat: 'แยกคู่ข้ามหัว', alg: "(R U2 R') U' (R U R')" },
  { name: 'F2L 18', cat: 'แยกคู่ข้ามหัว', alg: "y (L' U2 L) U (L' U' L)" },
  { name: 'F2L 19', cat: 'คู่ติดกันข้างลูก', alg: "U (R U2 R') U (R U' R')" },
  { name: 'F2L 20', cat: 'คู่ติดกันข้างลูก', alg: "y U' (L' U2 L) U' (L' U L)" },
  { name: 'F2L 21', cat: 'คู่ติดกันข้างลูก', alg: "U2 (R U R') U (R U' R')" },
  { name: 'F2L 22', cat: 'คู่ติดกันข้างลูก', alg: "y U2 (L' U' L) U' (L' U L)" },
  { name: 'F2L 23', cat: 'เคสแปลก', alg: "U (R U' R') U' (R U' R' U R U' R')" },
  { name: 'F2L 24', cat: 'เคสแปลก', alg: "y U' (L' U L) U (L' U L U' L' U L)" },
  { name: 'F2L 25', cat: 'มุมลงแล้ว ขอบลอย', alg: "U' (R' F R F') (R U R')" },
  { name: 'F2L 26', cat: 'มุมลงแล้ว ขอบลอย', alg: "y U (L F' L' F) (L' U' L)" },
  { name: 'F2L 27', cat: 'มุมลงแล้ว ขอบลอย', alg: "(R U' R') U (R U' R')" },
  { name: 'F2L 28', cat: 'มุมลงแล้ว ขอบลอย', alg: "y (L' U L) U' (L' U L)" },
  { name: 'F2L 29', cat: 'มุมลงแล้ว ขอบลอย', alg: "y (L' U' L) U (L' U' L)" },
  { name: 'F2L 30', cat: 'มุมลงแล้ว ขอบลอย', alg: "(R U R') U' (R U R')" },
  { name: 'F2L 31', cat: 'ขอบลงแล้ว มุมลอย', alg: "U' (R' F R F') (R U' R')" },
  { name: 'F2L 32', cat: 'ขอบลงแล้ว มุมลอย', alg: "(U R U' R') (U R U' R') (U R U' R')" },
  { name: 'F2L 33', cat: 'ขอบลงแล้ว มุมลอย', alg: "y U' (L' U' L) U2 (L' U' L)" },
  { name: 'F2L 34', cat: 'ขอบลงแล้ว มุมลอย', alg: "U (R U R') U2 (R U R')" },
  { name: 'F2L 35', cat: 'ขอบลงแล้ว มุมลอย', alg: "y U' (F U F') U (L' U' L)" },
  { name: 'F2L 36', cat: 'ขอบลงแล้ว มุมลอย', alg: "U (F' U' F) U' (R U R')" },
  { name: 'F2L 37', cat: 'อยู่ในสล็อตแต่ผิด', alg: "R2' U2' F R2 F' U2' R' U R'" },
  { name: 'F2L 38', cat: 'อยู่ในสล็อตแต่ผิด', alg: "(R U' R') U' (R U R' U2 R U' R')" },
  { name: 'F2L 39', cat: 'อยู่ในสล็อตแต่ผิด', alg: "(R U' R') U (R U2 R' U R U' R')" },
  { name: 'F2L 40', cat: 'อยู่ในสล็อตแต่ผิด', alg: "y (L' U L) (F R U2' R' F')" },
  { name: 'F2L 41', cat: 'อยู่ในสล็อตแต่ผิด', alg: "(R U' R') (F' L' U2 L F)" },
];

/* ---------- F2L Advanced 36 + Expert 17 (JPerm Best F2L Algorithms — Section 2, 3) ---------- */
// เคสที่มีชิ้นคาผิดสล็อต / ทั้งคู่อยู่ในสล็อต — ตรวจด้วย engine ทุกสูตร:
// ทำสูตรจากเคสแล้วจบ solved จริง + ไม่แตะ Cross/center และสล็อตอื่นนอกเหนือจากที่เคสเกี่ยวข้อง (≤2 สล็อต)
// หมายเหตุ: ชิ้นสีเทาในแผนภาพ (ชิ้นที่ถูกดันหลุด/ชิ้นในสล็อตที่ยังไม่เสร็จ) ตำแหน่งจริงตอนเล่นเป็นอะไรก็ได้
export const F2L_XTRA_CASES = [
  { name: 'ADV 1', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "U' R' U R2 U' R'" },
  { name: 'ADV 2', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "y U L U' L2' U L" },
  { name: 'ADV 3', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "U2 (R' U R) U' (S R S')" },
  { name: 'ADV 4', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "y U2 (L U' L') U (S' L' S)" },
  { name: 'ADV 5', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "U2 L2' u L2 u' L2'" },
  { name: 'ADV 6', cat: 'ขอบผิดสล็อต · มุมขาวหงายบน', alg: "L F' U F L'" },
  { name: 'ADV 7', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "R' U' R2 U R'" },
  { name: 'ADV 8', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "y L U L2' U' L" },
  { name: 'ADV 9', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "F D R D' F'" },
  { name: 'ADV 10', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "y F' D' L' D F" },
  { name: 'ADV 11', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "U' (L' U' L) (R U' R')" },
  { name: 'ADV 12', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "U (R U R') (L' U L)" },
  { name: 'ADV 13', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "(F U2 F') (R U R')" },
  { name: 'ADV 14', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "y (F' U2 F) (L' U' L)" },
  { name: 'ADV 15', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "U (R U R') (L U L')" },
  { name: 'ADV 16', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "y U' (L' U' L) (R' U' R)" },
  { name: 'ADV 17', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "U2 F' (L U L') F" },
  { name: 'ADV 18', cat: 'ขอบผิดสล็อต · มุมขาวหันข้าง', alg: "y U2' F (R' U' R) F'" },
  { name: 'ADV 19', cat: 'มุมผิดสล็อต · Right Slot', alg: "U (R U' R') (L' U L)" },
  { name: 'ADV 20', cat: 'มุมผิดสล็อต · Right Slot', alg: "y (L' U2 L) U' (L U L')" },
  { name: 'ADV 21', cat: 'มุมผิดสล็อต · Right Slot', alg: "U2 (R U' R') U (L' U' L)" },
  { name: 'ADV 22', cat: 'มุมผิดสล็อต · Right Slot', alg: "y U' L' U' L2 U2 L'" },
  { name: 'ADV 23', cat: 'มุมผิดสล็อต · Right Slot', alg: "(R U R') U' (L' U L)" },
  { name: 'ADV 24', cat: 'มุมผิดสล็อต · Right Slot', alg: "U' (R U R') (F U F')" },
  { name: 'ADV 25', cat: 'มุมผิดสล็อต · Left Slot', alg: "y U' (L' U L) (R U' R')" },
  { name: 'ADV 26', cat: 'มุมผิดสล็อต · Left Slot', alg: "(R U2 R') U (R' U' R)" },
  { name: 'ADV 27', cat: 'มุมผิดสล็อต · Left Slot', alg: "(F R' F' R) U (R' U2 R)" },
  { name: 'ADV 28', cat: 'มุมผิดสล็อต · Left Slot', alg: "U R U R2' U2 R" },
  { name: 'ADV 29', cat: 'มุมผิดสล็อต · Left Slot', alg: "(S R' S')" },
  { name: 'ADV 30', cat: 'มุมผิดสล็อต · Left Slot', alg: "U (F U' F') (R' U' R)" },
  { name: 'ADV 31', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "U' (F' U F) (L U2 L')" },
  { name: 'ADV 32', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "U (R U' R') U (f' L f)" },
  { name: 'ADV 33', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "(R U' R') (L U2 L')" },
  { name: 'ADV 34', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "(R U R') (f' L f)" },
  { name: 'ADV 35', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "(R U' R') U (L U L')" },
  { name: 'ADV 36', cat: 'มุมผิดสล็อต · Opposite Slot', alg: "(R' F R F') (L U2 L')" },
  { name: 'EXP 1', cat: 'Expert · Corner เข้าแล้ว', alg: "R2 U' R2' U R2" },
  { name: 'EXP 2', cat: 'Expert · Corner เข้าแล้ว', alg: "f' R' U R f" },
  { name: 'EXP 3', cat: 'Expert · Corner เข้าแล้ว', alg: "y L2' U L2 U' L2'" },
  { name: 'EXP 4', cat: 'Expert · Corner เข้าแล้ว', alg: "y f L U' L' f'" },
  { name: 'EXP 5', cat: 'Expert · Corner เข้าแล้ว', alg: "L2' u' L2 u L2'" },
  { name: 'EXP 6', cat: 'Expert · Corner เข้าแล้ว', alg: "(L' u' L) U (L' u L)" },
  { name: 'EXP 7', cat: 'Expert · คู่ผิดสล็อต', alg: "R' F R2 U' R2' F' R" },
  { name: 'EXP 8', cat: 'Expert · คู่ผิดสล็อต', alg: "y L F' L2' U L2 F L'" },
  { name: 'EXP 9', cat: 'Expert · คู่ผิดสล็อต', alg: "R (L U2 L') R'" },
  { name: 'EXP 10', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "L F2' L' F U' F" },
  { name: 'EXP 11', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "y R' F2 R F' U F'" },
  { name: 'EXP 12', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "(R' F R U' F') (R U' R')" },
  { name: 'EXP 13', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "y (L F' L' U F) (L' U L)" },
  { name: 'EXP 14', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "(L' U L) (M' U R U' r') (R U' R')" },
  { name: 'EXP 15', cat: 'Expert · ขอบพลิกในสล็อตข้าง', alg: "y (R U' R') (M' U' L' U l) (L' U L)" },
  { name: 'EXP 16', cat: 'Expert · เคสง่ายอื่น ๆ', alg: "(R' F R U' F') U (R U' R')" },
  { name: 'EXP 17', cat: 'Expert · เคสง่ายอื่น ๆ', alg: "y (L F' L' U F) U' (L' U L)" },
];
