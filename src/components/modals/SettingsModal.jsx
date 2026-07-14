import { useState } from "react";
import { C } from "../../constants/theme";
import { MODES } from "../../constants/modes";
import { PawPrint } from "../icon/PawPrint";

export function SettingsModal({ settings, onSave, onClose }) {
  const [local, setLocal] = useState({ ...settings });
  const fields = [
    { key:"workMinutes",       label:"Focus Time",          unit:"min" },
    { key:"shortBreakMinutes", label:"Short Break",         unit:"min" },
    { key:"longBreakMinutes",  label:"Long Break",          unit:"min" },
    { key:"longBreakInterval", label:"Cycles until Long Break", unit:"" },
  ];
  return (
    <div className="modal-bg">
      <div className="modal-box" style={{ padding:"clamp(24px,5vw,36px)", width:"100%", maxWidth:"380px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"20px" }}>
          <div>
            <h2 style={{
              fontFamily:"'Nunito',sans-serif", fontWeight:900,
              fontSize:"clamp(18px,5vw,22px)", color:C.ink,
            }}>Settings</h2>
            <p style={{ fontFamily:"'Quicksand',sans-serif", fontSize:"12px", color:C.inkLight, marginTop:"2px" }}>
              Customise your timer
            </p>
          </div>
          <button onClick={onClose} style={{
            background: C.cream, border: `1.5px solid ${C.border}`,
            color: C.inkMid, fontSize:"16px", cursor:"pointer",
            width:"34px", height:"34px", borderRadius:"10px",
            display:"flex", alignItems:"center", justifyContent:"center",
            transition:"all .18s", fontWeight:700, lineHeight:1,
          }}
            onMouseEnter={e => { e.currentTarget.style.background = C.rosePale; e.currentTarget.style.color = C.rose; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.cream;    e.currentTarget.style.color = C.inkMid; }}
          >×</button>
        </div>

        {/* Decorative divider */}
        <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"20px" }}>
          <div style={{ flex:1, height:"1px", background:C.border }}/>
          <PawPrint size={12} color={C.peach} opacity={0.5}/>
          <div style={{ flex:1, height:"1px", background:C.border }}/>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
          {fields.map(({ key, label, unit }) => (
            <div key={key}>
              <label style={{
                display:"block", fontFamily:"'Quicksand',sans-serif",
                fontSize:"12px", fontWeight:700, color:C.inkLight,
                marginBottom:"6px", letterSpacing:".4px", textTransform:"uppercase",
              }}>{label}{unit && <span style={{ color:C.inkFaint }}> ({unit})</span>}</label>
              <input
                type="number" min="1" max="60" value={local[key]}
                onChange={e => setLocal(p => ({ ...p, [key]: Math.max(1, parseInt(e.target.value)||1) }))}
                className="nice-input"
                style={{ width:"100%", padding:"11px 16px", fontSize:"15px", fontWeight:700 }}
              />
            </div>
          ))}
        </div>

        <div style={{ display:"flex", gap:"10px", marginTop:"24px" }}>
          <button onClick={onClose} style={{
            flex:1, padding:"13px", borderRadius:"14px",
            border:`1.5px solid ${C.border}`, background:C.cream,
            fontFamily:"'Quicksand',sans-serif", fontSize:"14px",
            fontWeight:700, color:C.inkMid, cursor:"pointer",
            transition:"all .18s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#f0e4d8"}
            onMouseLeave={e => e.currentTarget.style.background = C.cream}
          >Cancel</button>
          <button onClick={() => { onSave(local); onClose(); }} style={{
            flex:1, padding:"13px", borderRadius:"14px", border:"none",
            background: MODES.WORK.grad,
            fontFamily:"'Quicksand',sans-serif", fontSize:"14px",
            fontWeight:700, color:"white", cursor:"pointer",
            boxShadow:`0 6px 18px ${MODES.WORK.shadow}`,
            transition:"all .18s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >Save changes</button>
        </div>
      </div>
    </div>
  );
}