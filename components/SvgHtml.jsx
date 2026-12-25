// วาง SVG string ที่สร้างจากเอนจิน (lib/cube.mjs) ลงใน DOM — เนื้อหาสร้างเองฝั่งเรา ไม่ใช่ user input
// label = คำอธิบายภาพสำหรับ screen reader (ไม่ใส่ = ภาพประกอบที่ข้อความข้าง ๆ อธิบายอยู่แล้ว จึงซ่อนจาก screen reader)
export default function SvgHtml({ svg, className = "", label = "" }) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return <div className={className} {...a11y} dangerouslySetInnerHTML={{ __html: svg }} />;
}
