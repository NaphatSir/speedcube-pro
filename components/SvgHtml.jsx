// วาง SVG string ที่สร้างจากเอนจิน (lib/cube.mjs) ลงใน DOM — เนื้อหาสร้างเองฝั่งเรา ไม่ใช่ user input
export default function SvgHtml({ svg, className = "" }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: svg }} />;
}
