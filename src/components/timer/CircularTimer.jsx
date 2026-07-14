import { C } from "../../constants/theme";
import { MODES } from "../../constants/modes";
import { fmt } from "../../utils/time";
import { CatFace } from "../icon/CatFace";

export function CircularTimer({ timeLeft, totalTime, mode, isRunning, size }) {
  const m      = MODES[mode];
  const cx     = size / 2;
  const R      = size * 0.37;
  const circum = 2 * Math.PI * R;
  const offset = circum * (1 - timeLeft / totalTime);
  const catSz  = Math.round(size * 0.24);
  const timeFz = Math.round(size * 0.175);
  const labFz  = Math.round(size * 0.047);
  const trackW = size * 0.042;
  const arcW   = size * 0.052;

  // Arc tip position
  const prog = timeLeft / totalTime;
  const angle = -Math.PI / 2 + (1 - prog) * 2 * Math.PI;
  const tipX  = cx + R * Math.cos(angle);
  const tipY  = cx + R * Math.sin(angle);

  return (
    <div style={{
      position: "relative", display: "flex",
      alignItems: "center", justifyContent: "center",
      width: size, height: size,
    }}>
      {/* Outer soft shadow ring */}
      <div style={{
        position: "absolute", borderRadius: "50%",
        width: size, height: size,
        boxShadow: `0 8px 40px ${m.shadow}`,
        pointerEvents: "none",
        opacity: isRunning ? 1 : 0.5,
        transition: "opacity .4s",
      }}/>

      {/* Background circle */}
      <div style={{
        position: "absolute", borderRadius: "50%",
        width: size * 0.88, height: size * 0.88,
        background: m.pale,
        border: `1.5px solid ${m.accent}22`,
      }}/>

      <svg
        width={size} height={size}
        style={{ transform: "rotate(-90deg)", position: "absolute" }}
      >
        <defs>
          <linearGradient id={`g-${mode}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%"   stopColor={m.accentS}/>
            <stop offset="100%" stopColor={m.accent}/>
          </linearGradient>
          {/* Soft shadow for track */}
          <filter id="trackShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="rgba(0,0,0,0.06)"/>
          </filter>
        </defs>

        {/* Track */}
        <circle cx={cx} cy={cx} r={R}
          fill="none"
          stroke="white"
          strokeWidth={trackW + 4}
          filter="url(#trackShadow)"
        />
        <circle cx={cx} cy={cx} r={R}
          fill="none"
          stroke={`${m.accent}1a`}
          strokeWidth={trackW}
        />

        {/* Progress arc */}
        <circle cx={cx} cy={cx} r={R}
          fill="none"
          stroke={`url(#g-${mode})`}
          strokeWidth={arcW}
          strokeDasharray={circum}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset .6s cubic-bezier(.4,0,.2,1)",
            filter: `drop-shadow(0 0 ${size * 0.022}px ${m.accent}88)`,
          }}
        />
      </svg>

      {/* Centre content */}
      <div style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: "2px", zIndex: 1,
      }}>
        <CatFace size={catSz} color={m.catColor} sleeping={mode !== "WORK"}/>
        <div style={{
          fontFamily: "'Nunito', sans-serif",
          fontSize: timeFz, fontWeight: 900,
          color: C.ink, lineHeight: 1,
          letterSpacing: "2px",
        }}>
          {fmt(timeLeft)}
        </div>
        <div style={{
          fontFamily: "'Quicksand', sans-serif",
          fontSize: labFz, fontWeight: 700,
          color: m.accent, letterSpacing: "1.5px",
          textTransform: "uppercase",
        }}>
          {m.label}
        </div>
      </div>
    </div>
  );
}