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
  - **Cross & F2L:** เทคนิค Cross ระดับแข่ง และสูตร F2L (ทั้ง Standard และ Advanced ไม่หมุนลูก)
  - **OLL (57 Cases):** ครบทุกเคสพร้อมตัวกรองแยกกลุ่ม (Dot, Line, Cross, Awkward ฯลฯ) และโหมด Flashcard
  - **PLL (21 Cases):** ครบทั้ง 21 เคสมาตรฐาน WCA พร้อมแผนภาพ Vector Arrow แสดงการสลับชิ้น
- 🔮 **Multi-WCA Puzzles Guide:**
  - **2x2:** วิธีแก้แบบ LBL และ Ortega PBL
  - **4x4:** ขั้นตอน Reduction, Center Building, Edge Pairing และสูตรแก้ Parity (OLL/PLL Parity)
  - **Pyraminx & Megaminx:** คู่มือและวิธีแก้แบบเป็นขั้นตอน
- 🎴 **Interactive Flashcard Mode:** โหมดซ้อมจำสูตร (OLL / PLL) สำหรับเปิดการ์ดเพื่อเช็กความถูกต้อง
- ⚡ **Automated Validation Engine:** เอนจิน `lib/cube.mjs` และ `tests/` จำลองลูกรูบิค 3x3 ตรวจสอบสูตรทั้งหมดผ่าน `npm test`
- 🚀 **SEO & Performance Optimized:** Static Site Generation (SSG) แยก Route ชัดเจน พร้อม Dynamic Sitemap และ OpenGraph Meta ในตัว

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **3D Engine:** [cubing.js](https://js.cubing.net/cubing/) (`<twisty-player>`)
- **Custom Logic & Engine:** เอนจิน 3x3 ใน `lib/cube.mjs` คำนวณแผนภาพ SVG และทดสอบความถูกต้องของสูตร
- **Testing:** Node.js native test runner (`npm test`)

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)

```text
speedcube-pro/
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── 2x2/              # คู่มือ 2x2 (LBL / Ortega)
│   ├── 3x3/              # คู่มือ 3x3 (Beginner, F2L, OLL, PLL)
│   ├── 4x4/              # คู่มือ 4x4 (Reduction & Parity)
│   ├── megaminx/         # คู่มือ Megaminx
│   ├── pyraminx/         # คู่มือ Pyraminx
│   ├── globals.css       # Global styles & Tailwind CSS v4 imports
│   ├── layout.jsx        # Root Layout & Navigation
│   ├── page.jsx          # Home / Redirect Handler
│   ├── sitemap.js        # Dynamic Sitemap generator
│   └── robots.js         # Robots.txt configuration
├── components/           # UI Components
│   ├── AlgCard.jsx       # การ์ดแสดงสูตรพร้อม 3D/Diagram
│   ├── CaseBrowser.jsx   # ตัวกรองและค้นหาเคสสูตร
│   ├── Nav.jsx           # Main Navigation Bar
│   ├── SubNav.jsx        # Sub Navigation (3x3 Tabs)
│   └── Twisty.jsx        # Wrapper component สำหรับ cubing.js <twisty-player>
├── lib/                  # Core Utilities & Data
│   ├── cube.mjs          # เอนจินคำนวณ State ของรูบิค 3x3
│   ├── data.mjs          # ข้อมูลสูตรทั้งหมด (F2L, OLL, PLL, 2x2, 4x4 ฯลฯ)
│   └── kdiagram.mjs      # SVG Diagram generator
├── tests/                # Automated Test Suits
│   ├── engine.test.mjs   # ทดสอบ 3x3 Engine Logic
│   └── kpuzzle.test.mjs  # ตรวจสอบสูตรทั้งหมดกับ Engine
└── legacy/               # Single-file HTML (เวอร์ชันดั้งเดิม)
    └── index.html
```

---

## 🗺️ Route Mapping

| Route | รายละเอียดเนื้อหา |
|---|---|
| `/` | Landing page (จำแท็บล่าสุดและ Redirect ไปยังหมวดหมู่ที่ดูล่าสุด) |
| `/3x3` | Beginner 7 Steps + ทางลัด 7 เคสชั้นบนสุด |
| `/3x3/f2l` | Cross Technique & F2L (Standard + Advanced) |
| `/3x3/oll` | OLL ครบ 57 เคส พร้อม Filter & Flashcard Mode |
| `/3x3/pll` | PLL ครบ 21 เคส พร้อม Diagram ลูกศร & Flashcard Mode |
| `/2x2` | คู่มือวิธีแก้ 2x2 (LBL + Ortega PBL) |
| `/4x4` | คู่มือวิธีแก้ 4x4 (Center, Edge Pairing, OLL/PLL Parity) |
| `/pyraminx` | คู่มือวิธีแก้ Pyraminx |
| `/megaminx` | คู่มือวิธีแก้ Megaminx |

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

### 3. ทดสอบสูตรและเอนจิน (Automated Testing)
```bash
npm test
```

### 4. Build สำหรับ Production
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
