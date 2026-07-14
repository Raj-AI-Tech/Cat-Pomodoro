import { C } from "../../constants/theme";
import { MODES } from "../../constants/modes";
import { CatFace } from "../icon/CatFace";
import { PawPrint } from "../icon/PawPrint";
import { HeartSparkle } from "../icon/HeartSparkle";

export function ClaimModal({ rewards, onClaim, onClose }) {
  const unclaimed = rewards.filter(r => !r.claimed);
  return (
    <div className="modal-bg">
      <div className="modal-box" style={{ padding:"clamp(24px,5vw,40px)", width:"100%", maxWidth:"400px", textAlign:"center" }}>

        {/* Celebration icon */}
        <div style={{
          width:"68px", height:"68px", borderRadius:"50%", margin:"0 auto 16px",
          background:`linear-gradient(135deg, ${C.peachPale}, ${C.rosePale})`,
          border:`2px solid ${C.border}`,
          display:"flex", alignItems:"center", justifyContent:"center",
        }}>
          <CatFace size={48} color={C.peach} sleeping={false}/>
        </div>

        <h2 style={{
          fontFamily:"'Nunito',sans-serif", fontWeight:900,
          fontSize:"clamp(20px,6vw,24px)", color:C.ink, marginBottom:"6px",
        }}>Session complete!</h2>
        <p style={{
          fontFamily:"'Quicksand',sans-serif", fontSize:"14px",
          color:C.inkLight, lineHeight:1.6, marginBottom:"20px",
        }}>
          Great work! Pick a reward you earned.
        </p>

        {/* Divider */}
        <div style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"16px" }}>
          <div style={{ flex:1, height:"1px", background:C.border }}/>
          <PawPrint size={12} color={C.peach} opacity={0.5}/>
          <div style={{ flex:1, height:"1px", background:C.border }}/>
        </div>

        {unclaimed.length > 0 ? (
          <div style={{ display:"flex", flexDirection:"column", gap:"8px", maxHeight:"230px", overflowY:"auto", marginBottom:"16px" }}>
            {unclaimed.map(r => (
              <button key={r.id} className="claim-opt" onClick={() => { onClaim(r.id); onClose(); }}>
                <div style={{
                  width:"32px", height:"32px", borderRadius:"10px", flexShrink:0,
                  background:`linear-gradient(135deg,${C.peachPale},${C.rosePale})`,
                  border:`1.5px solid ${C.border}`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                }}>
                  <HeartSparkle size={15} color={C.rose}/>
                </div>
                <span style={{ flex:1 }}>{r.text}</span>
                <span style={{ color:C.inkFaint, fontSize:"12px", fontWeight:600 }}>claim</span>
              </button>
            ))}
          </div>
        ) : (
          <p style={{ fontFamily:"'Quicksand',sans-serif", color:C.inkFaint, margin:"16px 0 16px", fontStyle:"italic", fontSize:"13px" }}>
            No rewards yet — add some next time!
          </p>
        )}

        <button onClick={onClose} style={{
          width:"100%", padding:"14px", borderRadius:"16px", border:"none",
          background:MODES.WORK.grad,
          fontFamily:"'Quicksand',sans-serif", fontSize:"15px",
          fontWeight:700, color:"white", cursor:"pointer",
          boxShadow:`0 6px 18px ${MODES.WORK.shadow}`,
          transition:"all .18s",
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.02)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >Continue</button>
      </div>
    </div>
  );
}