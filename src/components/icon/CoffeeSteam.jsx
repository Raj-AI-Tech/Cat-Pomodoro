import { C } from "../../constants/theme";

export function CoffeeSteam() {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ display:"flex", gap:"5px", justifyContent:"center", marginBottom:"4px" }}>
        {[
          { cls:"st-a", h:"16px" },
          { cls:"st-b", h:"20px" },
          { cls:"st-c", h:"13px" },
        ].map((s, i) => (
          <div key={i} className={s.cls} style={{
            width: "3.5px", height: s.h, borderRadius: "2px",
            background: `linear-gradient(to top, ${C.peach}, transparent)`,
          }}/>
        ))}
      </div>
      <div style={{
        fontSize: "clamp(28px,7vw,40px)",
        filter: `drop-shadow(0 3px 8px ${C.peachSoft}80)`,
        lineHeight: 1,
      }}>☕</div>
    </div>
  );
}