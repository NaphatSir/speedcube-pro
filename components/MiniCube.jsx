import { CUBE_FACES, FACE_COLORS } from "@/lib/cube.mjs";

// mini cube 3D แบบ CSS (การ์ด Beginner) — view 'bottom' = เอียงให้เห็นหน้าล่าง
export default function MiniCube({ state, size = 48, view = "top", title = "" }) {
  const wrap = Math.round(size * 1.9);
  const tf = view === "bottom" ? { transform: "rotateX(28deg) rotateY(-40deg)" } : {};
  return (
    <div className="cube-scene shrink-0" style={{ width: wrap, height: wrap }} title={title}
      role="img" aria-label={title || "ภาพคิวบ์ประกอบ"}>
      <div className="cube" style={{ "--half": `${size / 2}px`, width: size, height: size, ...tf }}>
        {CUBE_FACES.map(f => (
          <div key={f} className={`pface cube-face face-${f}`}>
            {state[f].map((col, i) => (
              <div key={i} className="sticker" style={{ background: FACE_COLORS[col] }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
