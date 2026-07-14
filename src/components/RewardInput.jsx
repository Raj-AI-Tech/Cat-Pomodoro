import { useState } from "react";
import { C } from "../constants/theme";
import { MODES } from "../constants/modes";
import { DotPattern } from "./icon/DotPattern";
import { PawPrint } from "./icon/PawPrint";

export function RewardInput({ rewards, onAdd, onRemove }) {
  const [val, setVal] = useState("");
  const [focused, setFocused] = useState(false);

  function handleAdd() {
    const t = val.trim();
    if (!t) return;
    onAdd({ id:Date.now(), text:t, claimed:false });
    setVal("");
  }

  return (
    <div className="card" style={{ padding:"clamp(16px,4vw,22px)", position:"relative", overflow:"hidden" }}>
      <DotPattern color={C.rosePale}/>

      {/* Header */}
      <div style={{ marginBottom:"14px" }}>
        <h3 style={{
          fontFamily:"'Nunito',sans-serif", fontWeight:900,
          fontSize:"clamp(15px,4vw,17px)", color:C.ink,
        }}>Rewards</h3>
        <p style={{ fontFamily:"'Quicksand',sans-serif", fontSize:"12px", color:C.inkLight, marginTop:"2px" }}>
          Treats to claim after each session
        </p>
      </div>

      {/* Input */}
      <div style={{
        display:"flex", gap:"8px", marginBottom:"12px",
        padding:"4px",
        background: focused ? "#fff" : C.inputBg,
        border:`1.5px solid ${focused ? C.peach : C.border}`,
        borderRadius:"16px",
        transition:"all .2s",
        boxShadow: focused ? `0 0 0 3px rgba(232,134,106,0.1)` : "none",
      }}>
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key==="Enter" && handleAdd()}
          onFocus={() => setFocused(true)}
          onBlur={()  => setFocused(false)}
          placeholder="Add a treat..."
          className="nice-input"
          style={{
            flex:1, padding:"9px 12px",
            fontSize:"clamp(12px,3.5vw,13px)",
            background:"transparent", border:"none",
            minWidth:0, boxShadow:"none",
          }}
        />
        <button onClick={handleAdd} style={{
          padding:"9px 15px", borderRadius:"12px",
          border:"none", cursor:"pointer",
          background: val.trim() ? MODES.WORK.grad : C.cream,
          color: val.trim() ? "white" : C.inkFaint,
          fontSize:"17px", fontWeight:700, flexShrink:0,
          transition:"all .22s cubic-bezier(.2,.8,.4,1)",
          boxShadow: val.trim() ? `0 4px 12px ${MODES.WORK.shadow}` : "none",
        }}>+</button>
      </div>

      {/* List */}
      <div style={{ display:"flex", flexDirection:"column", gap:"6px", maxHeight:"186px", overflowY:"auto" }}>
        {rewards.length === 0 && (
          <div style={{
            textAlign:"center", padding:"22px 10px",
            fontFamily:"'Quicksand',sans-serif", fontSize:"13px",
            color:C.inkFaint, fontStyle:"italic",
          }}>
            <div style={{ marginBottom:"8px" }}>
              <PawPrint size={24} color={C.peach} opacity={0.25}/>
            </div>
            No rewards yet — add something nice!
          </div>
        )}
        {rewards.map(r => (
          <div key={r.id} className="reward-row" style={{
            display:"flex", alignItems:"center", gap:"10px",
            padding:"9px 12px", borderRadius:"12px",
            background: r.claimed ? C.mintPale : C.inputBg,
            border:`1.5px solid ${r.claimed ? `${C.mint}44` : C.border}`,
          }}>
            {/* Dot indicator */}
            <div style={{
              width:"7px", height:"7px", borderRadius:"50%", flexShrink:0,
              background: r.claimed ? C.mint : C.peach,
              opacity: r.claimed ? 0.7 : 1,
            }}/>
            <span style={{
              flex:1, fontFamily:"'Quicksand',sans-serif",
              fontSize:"clamp(12px,3.5vw,13px)", fontWeight:600,
              color: r.claimed ? C.mint : C.ink,
              textDecoration: r.claimed ? "line-through" : "none",
              wordBreak:"break-word", opacity: r.claimed ? 0.75 : 1,
            }}>{r.text}</span>
            {r.claimed ? (
              <span style={{ fontSize:"13px", flexShrink:0 }}>✓</span>
            ) : (
              <button className="del-btn" onClick={() => onRemove(r.id)}>×</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}