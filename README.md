# 🧩 SpeedcubePro — All-in-One Speedcube & WCA Puzzle Guide

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![cubing.js](https://img.shields.io/badge/cubing.js-twisty-22d3ee?style=for-the-badge)](https://js.cubing.net)

ศูนย์รวมคู่มือและสูตรเล่นรูบิคทุกประเภทแบบครบวงจร (All-in-One Speedcube & WCA Puzzle Guide) ออกแบบให้รองรับการเรียนรู้ตั้งแต่มือใหม่จนถึงระดับแข่งขัน พัฒนาด้วย **Next.js 16 (App Router)** และ **cubing.js** พร้อม 3D Interactive Player และเอนจินคำนวณลูกรูบิคอัตโนมัติ

---

## ✨ ฟีเจอร์หลัก (Key Features)

- 🎲 **3D Interactive Simulator:** แสดงผลลูกรูบิค 3D แบบโต้ตอบได้จริงทุกลูกด้วย `<twisty-player>` จาก `cubing.js` พร้อมแอนิเมชันการหมุนตามสูตร
- 🧩 **CFOP Full Master Suite (3x3):**
  - **Beginner 7 Steps:** วิธีแก้พื้นฐานสำหรับผู้เริ่มต้น พร้อมทางลัด 7 เคสแก้หน้าเหลือง-ชั้นบน
  - **Cross & F2L (94 Cases):** เทคนิค Cross ระดับแข่ง และสูตร F2L 3 ชุด — ชุดเริ่มต้น 11 เคส, Full F2L 41 เคส, Advanced + Expert 53 เคส
  - **OLL (57 Cases):** ครบทุกเคสพร้อมตัวกรองแยกกลุ่ม (Dot, Line, Fish, Awkward ฯลฯ) ชุด 2-Look 10 เคสสำหรับเริ่มต้น และโหมด Flashcard
  - **PLL (21 Cases):** ครบทั้ง 21 เคสมาตรฐาน พร้อมแผนภาพ Vector Arrow แสดงการสลับชิ้น
- 🔮 **Multi-WCA Puzzles Guide (11 ลูก):**
  - **2x2:** วิธีแก้แบบ LBL และ Ortega PBL
  - **4x4:** ขั้นตอน Reduction, Center Building, Edge Pairing และสูตรแก้ Parity (OLL/PLL Parity)
  - **5x5, 6x6, 7x7:** Reduction ต่อยอดจาก 4x4 — สลับแท่ง Center, จับคู่ขอบทีละชั้น, สูตรปีกกลับด้าน และ OLL/PLL Parity แบบเพียวของ 6x6
  - **Pyraminx & Megaminx:** คู่มือและวิธีแก้แบบเป็นขั้นตอน
  - **Skewb, Square-1 & Clock:** วิธีแก้ทีละขั้น พร้อมสูตรที่ตรวจกับตัวจำลองแล้ว
- 🎨 **เลือกสีด้านบนได้ 6 สี:** แผนภาพ ข้อความที่อ้างสี และลูก 3D เปลี่ยนตามสีที่เลือก (จำค่าไว้ในเบราว์เซอร์)
- 🎴 **Interactive Flashcard Mode:** โหมดซ้อมจำสูตร (OLL / PLL) สำหรับเปิดการ์ดเพื่อเช็กความถูกต้อง
- 🎲 **โหมดฝึกสุ่มเคส (OLL / PLL):** สุ่มเคสพร้อมสุ่มมุมมอง (AUF) เหมือนเจอเคสจริง กดเฉลยแล้วบอกว่าต้องหมุนชั้นบนก่อนกี่จังหวะ — เคสที่ยังจำไม่ได้จะวนกลับมาบ่อยขึ้น
- ⏱ **Timer + Scramble ทุกลูก:** scramble มาตรฐาน WCA ครบ 11 ลูก (3x3, 2x2, 4x4, Pyraminx, Skewb, Square-1 เป็นแบบ random-state เหมือนสนามแข่ง) จับเวลาด้วย Spacebar หรือแตะจอ คิด ao5 / ao12 แบบ WCA (+2 / DNF) เก็บสถิติแยกตามลูกไว้ในเบราว์เซอร์
- ♿ **ใช้คีย์บอร์ดและ Screen Reader ได้:** การ์ด Flashcard / ตัวกรอง / สวิตช์ทุกตัวกดด้วยคีย์บอร์ดได้ มี `aria-*` ครบ, skip link, กรอบโฟกัส และรองรับ `prefers-reduced-motion`
- ⚡ **Automated Validation:** `npm test` ตรวจสูตร 3x3 ด้วยเอนจิน `lib/cube.mjs`, ตรวจลูกอื่นทุกลูกด้วย KPuzzle ของ `cubing.js` (รวมถึงว่าชื่อเคส/คำอธิบายบนหน้าเว็บตรงกับผลจริง) และตรวจตัวสุ่ม scramble + สถิติของ Timer
- 🚀 **SEO & Performance Optimized:** Static Site Generation (SSG) แยก Route ชัดเจน พร้อม Dynamic Sitemap และ OpenGraph Meta ในตัว

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **3D Engine:** [cubing.js](https://js.cubing.net/cubing/) (`<twisty-player>`)
- **Custom Logic & Engine:** เอนจิน 3x3 ใน `lib/cube.mjs` คำนวณแผนภาพ SVG และทดสอบความถูกต้องของสูตร · `lib/kdiagram.mjs` วาดแผนภาพลูกอื่นฝั่งเซิร์ฟเวอร์จาก KPuzzle · **Scramble:** ตัวสุ่มของ `cubing/scramble` คำนวณใน module worker ซึ่ง bundler ของ Next แพ็กไม่ได้ — `scripts/vendor-cubing.mjs` จึงคัดลอกไฟล์ชุดนั้นไปไว้ที่ `public/vendor/cubing` ให้เบราว์เซอร์โหลดตรง ๆ (`lib/wcaScramble.mjs`) โดยมี `lib/scramble.mjs` (random-move เขียนเอง) เป็นตัวสำรองเมื่อตัวหลักช้าเกินไปหรือโหลดไม่ได้
- **Testing:** สคริปต์ Node.js ธรรมดา 3 ไฟล์ใน `tests/` (`npm test`) · **Lint:** ESLint (`npm run lint`)

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
speedcube-pro/
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── 2x2/              # คู่มือ 2x2 (LBL / Ortega)
│   ├── 3x3/              # คู่มือ 3x3 (Beginner, F2L, OLL, PLL)
│   ├── 4x4/              # คู่มือ 4x4 (Reduction & Parity)
│   ├── 5x5/ 6x6/ 7x7/    # คู่มือลูกใหญ่ (ใช้ BigCubePage ร่วมกัน)
│   ├── megaminx/         # คู่มือ Megaminx
│   ├── pyraminx/         # คู่มือ Pyraminx
│   ├── skewb/            # คู่มือ Skewb
│   ├── square1/          # คู่มือ Square-1
│   ├── clock/            # คู่มือ Rubik's Clock
│   ├── timer/            # ตัวจับเวลา + Scramble (useStopwatch / useScramble / useSessions + หน้าจอ)
│   ├── globals.css       # Global styles & Tailwind CSS v4 imports
│   ├── layout.jsx        # Root Layout & Navigation
│   ├── page.jsx          # Home / Redirect Handler
│   ├── sitemap.js        # Dynamic Sitemap generator
│   └── robots.js         # Robots.txt configuration
├── components/           # UI Components
│   ├── AlgCard.jsx       # การ์ดแสดงสูตรพร้อม 3D/Diagram
│   ├── BigCubePage.jsx   # หน้าคู่มือ 5x5 / 6x6 / 7x7 (โครงเดียว ต่างกันที่ข้อมูล)
│   ├── CaseBrowser.jsx   # ตารางเคส OLL/PLL: ตัวกรองหมวด + Flashcard + ฝึกสุ่มเคส
│   ├── ColorDiagram.jsx  # แผนภาพนิ่งที่สลับตามสีด้านบน
│   ├── HomeRedirect.jsx  # พากลับไปแท็บล่าสุดเมื่อเปิดหน้าแรก
│   ├── MiniCube.jsx      # ลูกจิ๋ว 3D แบบ CSS (เคสตัวอย่าง / เป้าหมายของขั้น)
│   ├── Nav.jsx           # Main Navigation Bar
│   ├── PuzzleLinks.jsx   # แถบลิงก์ไปลูกอื่นท้ายหน้า
│   ├── StepCard.jsx      # การ์ดขั้นตอนแบบมีเลขข้อ
│   ├── SubNav.jsx        # Sub Navigation (3x3 Tabs)
│   ├── SvgHtml.jsx       # วาง SVG ที่เอนจินสร้างลงหน้า
│   ├── TopColor.jsx      # ตัวเลือกสีด้านบน + แปลคำเรียกสีในข้อความ
│   ├── Twisty.jsx        # Wrapper component สำหรับ cubing.js <twisty-player>
│   └── ui.jsx            # ชิ้นส่วนที่ใช้ซ้ำ: ปุ่มกรอง, สวิตช์แถบ, กล่องสูตร, กรอบแผนภาพ/ตัวเล่น 3D
├── lib/                  # Core Utilities & Data
│   ├── cube.mjs          # เอนจินคำนวณ State ของรูบิค 3x3 + ตัววาดแผนภาพ SVG
│   ├── data.mjs          # ข้อมูลสูตรทั้งหมดทุกลูก
│   ├── kdiagram.mjs      # แผนภาพลูกอื่น (KPuzzle + เทมเพลต SVG ของ cubing.js)
│   ├── scramble.mjs      # ตัวสุ่ม scramble สำรองทุกลูก (random-move ทำงานทันที)
│   ├── wcaScramble.mjs   # scramble มาตรฐาน WCA จาก cubing.js (โหลดจาก public/vendor คำนวณล่วงหน้าเข้าคิว)
│   ├── timer.mjs         # สถิติเวลา: ao5 / ao12 / best / mean, +2 / DNF
│   └── site.mjs          # URL ของเว็บ + metadata ต่อหน้า (OG/Twitter)
├── scripts/
│   └── vendor-cubing.mjs # คัดลอกตัวสุ่มของ cubing.js ไป public/vendor/cubing (รันเองตอน dev / build)
└── tests/                # Automated Tests
    ├── engine.test.mjs   # ตรวจสูตร 3x3 ทั้งหมดกับเอนจิน + ข้อความ Beginner ทีละขั้น
    ├── kpuzzle.test.mjs  # ตรวจสูตรลูกอื่นกับ KPuzzle (ลูกจำลองจริง) รวม 5x5-7x7
    └── tools.test.mjs    # ตรวจตัวสุ่ม scramble ทั้งสองตัวทุกลูกกับ KPuzzle + สถิติของ Timer
```

---

## 🗺️ Route Mapping

| Route | รายละเอียดเนื้อหา |
|---|---|
| `/` | Landing page (จำแท็บล่าสุดและ Redirect ไปยังหมวดหมู่ที่ดูล่าสุด) |
| `/3x3` | Beginner 7 Steps + ทางลัด 7 เคสชั้นบนสุด |
| `/3x3/f2l` | Cross Technique & F2L ครบ 94 เคส (ชุดเริ่มต้น 11 + Full 41 + Advanced/Expert 53) |
| `/3x3/oll` | OLL ครบ 57 เคส + ชุด 2-Look 10 เคส พร้อม Filter, Flashcard และโหมดฝึกสุ่มเคส |
| `/3x3/pll` | PLL ครบ 21 เคส พร้อม Diagram ลูกศร, Flashcard และโหมดฝึกสุ่มเคส |
| `/2x2` | คู่มือวิธีแก้ 2x2 (LBL + Ortega PBL) |
| `/4x4` | คู่มือวิธีแก้ 4x4 (Center, Edge Pairing, OLL/PLL Parity) |
| `/5x5` `/6x6` `/7x7` | คู่มือลูกใหญ่แบบ Reduction (Center, จับคู่ขอบ, ปีกกลับด้าน, Parity ของ 6x6) |
| `/pyraminx` | คู่มือวิธีแก้ Pyraminx (Last 3 Edges) |
| `/megaminx` | คู่มือวิธีแก้ Megaminx |
| `/skewb` | คู่มือวิธีแก้ Skewb (หน้าแรก, บิดมุม, วน Centers) |
| `/square1` | คู่มือวิธีแก้ Square-1 (คืนทรง, มุม, ขอบ, Parity) |
| `/clock` | คู่มือวิธีแก้ Rubik's Clock แบบเป็นระบบ |
| `/timer` | ตัวจับเวลา + Scramble ทุกลูก พร้อม ao5 / ao12 |

---

## 💻 การติดตั้งและรันโปรเจกต์ (Getting Started)

### 1. ติดตั้ง Dependencies
```bash
npm install
```

### 2. รันสำหรับ Development
```bash
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

> `npm run dev` และ `npm run build` จะรัน `scripts/vendor-cubing.mjs` ให้ก่อนเสมอ (สร้าง `public/vendor/cubing` ซึ่งไม่เก็บใน git) — ถ้าเรียก `next dev` ตรง ๆ โดยไม่มีโฟลเดอร์นี้ หน้า Timer ยังใช้ได้ แต่จะได้ scramble แบบสำรอง

### 3. ทดสอบสูตรและเอนจิน (Automated Testing)
```bash
npm test
```

### 4. ตรวจโค้ดด้วย ESLint
```bash
npm run lint
```

### 5. Build สำหรับ Production
```bash
npm run build
```

---

## 🚀 การ Deploy

โปรเจกต์รองรับการ Deploy บน **Vercel**, **Netlify**, หรือ **Cloudflare Pages** ได้ทันที

- บน **Vercel**: ระบบจะตรวจพบ Next.js ให้อัตโนมัติ
- **Environment Variables:**
  - `NEXT_PUBLIC_SITE_URL`: ตั้งค่าเป็น URL โดเมนจริง (เช่น `https://speedcubepro.com`) เพื่อให้ระบบสร้าง Sitemap และ OpenGraph Meta Tag ได้สมบูรณ์

---

## 📄 License

MIT License — พัฒนาสำหรับสังคม Speedcubing และผู้ที่สนใจฝึกเล่นรูบิคทุกคน
