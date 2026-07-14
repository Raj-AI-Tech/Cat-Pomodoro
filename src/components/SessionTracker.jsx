import { C } from "../constants/theme";
import { DotPattern } from "./icon/DotPattern";
import { PawPrint } from "./icon/PawPrint";

export function SessionTracker({ sessions, completedPomodoros, rewards }) {
  const claimed = rewards.filter(r => r.claimed);
  const stats = [
    { label:"Sessions",  value:completedPomodoros, color:C.peach,    bg:C.peachPale },
    { label:"Rewards",   value:claimed.length,     color:C.rose,     bg:C.rosePale  },
    { label:"Logged",    value:sessions.length,    color:C.lavender, bg:C.lavPale   },
  ];

  return (
    <div className="card" style={{ padding:"clamp(16px,4vw,22px)", position:"relative", overflow:"hidden" }}>
      <DotPattern color={C.mintPale}/>

      <div style={{ marginBottom:"14px" }}>
        <h3 style={{
          fontFamily:"'Nunito',sans-serif", fontWeight:900,
          fontSize:"clamp(15px,4vw,17px)", color:C.ink,
        }}>Progress</h3>
        <p style={{ fontFamily:"'Quicksand',sans-serif", fontSize:"12px", color:C.inkLight, marginTop:"2px" }}>
          Keep up the great work
        </p>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"8px", marginBottom:"16px" }}>
        {stats.map(({ label, value, color, bg }) => (
          <div key={label} className="stat-pill" style={{ padding:"12px 8px", textAlign:"center" }}>
            <div style={{
              fontFamily:"'Nunito',sans-serif", fontWeight:900,
              fontSize:"clamp(20px,5vw,26px)", color, lineHeight:1,
            }}>{value}</div>
            <div style={{
              fontFamily:"'Quicksand',sans-serif",
              fontSize:"clamp(9px,2.2vw,10px)", color:C.inkLight,
              marginTop:"3px", fontWeight:700,
              letterSpacing:".4px", textTransform:"uppercase",
            }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Tomato track */}
      <div style={{ marginBottom: claimed.length > 0 ? "14px" : "0" }}>
        <div style={{
          fontFamily:"'Quicksand',sans-serif", fontSize:"10px",
          color:C.inkFaint, fontWeight:700, marginBottom:"8px",
          letterSpacing:".6px", textTransform:"uppercase",
        }}>Today</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"5px" }}>
          {Array.from({ length: Math.max(completedPomodoros, 4) }).map((_, i) => {
            const done = i < completedPomodoros;
            return (
              <div key={i} style={{
                width:"clamp(22px,5.5vw,27px)", height:"clamp(22px,5.5vw,27px)",
                borderRadius:"50%",
                background: done
                  ? `linear-gradient(135deg,${C.peach},${C.rose})`
                  : C.cream,
                border:`1.5px solid ${done ? "transparent" : C.border}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:"clamp(10px,2.8vw,13px)",
                boxShadow: done ? `0 3px 10px ${C.peach}55` : "none",
                transition:"all .3s cubic-bezier(.2,.8,.4,1)",
              }}>
                {done ? "★" : ""}
              </div>
            );
          })}
        </div>
      </div>

      {/* Claimed list */}
      {claimed.length > 0 && (
        <>
          <div style={{ display:"flex", alignItems:"center", gap:"8px", margin:"14px 0 10px" }}>
            <div style={{ flex:1, height:"1px", background:C.border }}/>
            <PawPrint size={11} color={C.mint} opacity={0.5}/>
            <div style={{ flex:1, height:"1px", background:C.border }}/>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"5px", maxHeight:"110px", overflowY:"auto" }}>
            {claimed.map(r => (
              <div key={r.id} style={{
                display:"flex", alignItems:"center", gap:"8px",
                padding:"7px 11px", borderRadius:"10px",
                background:C.mintPale, border:`1px solid ${C.mint}33`,
              }}>
                <span style={{ fontSize:"11px", color:C.mint, fontWeight:700 }}>✓</span>
                <span style={{
                  fontFamily:"'Quicksand',sans-serif", fontSize:"12px",
                  color:C.mint, fontWeight:600, wordBreak:"break-word",
                  textDecoration:"line-through", opacity:.8,
                }}>{r.text}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}