import { C } from "../../constants/theme";

export function CatFace({ size = 80, color = C.peach, sleeping = false }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Ears */}
      <path d="M28 50 L18 18 L46 36 Z" fill={color}/>
      <path d="M92 50 L102 18 L74 36 Z" fill={color}/>
      {/* Inner ears */}
      <path d="M30 48 L22 24 L44 38 Z" fill="#fde8df" opacity=".7"/>
      <path d="M90 48 L98 24 L76 38 Z" fill="#fde8df" opacity=".7"/>

      {/* Head */}
      <ellipse cx="60" cy="70" rx="40" ry="38" fill={color}/>

      {/* Face base */}
      <ellipse cx="60" cy="73" rx="30" ry="27" fill="#fff5f0"/>

      {/* Cheek blush */}
      <ellipse cx="40" cy="80" rx="9" ry="6" fill="#f0a0b0" opacity=".22"/>
      <ellipse cx="80" cy="80" rx="9" ry="6" fill="#f0a0b0" opacity=".22"/>

      {sleeping ? (
        <>
          {/* Sleeping curved eyes */}
          <path d="M45 68 Q50 63 55 68" stroke={C.inkMid} strokeWidth="2.8" strokeLinecap="round" fill="none"/>
          <path d="M65 68 Q70 63 75 68" stroke={C.inkMid} strokeWidth="2.8" strokeLinecap="round" fill="none"/>
          {/* Eyelashes */}
          <line x1="46" y1="68" x2="43" y2="65" stroke={C.inkMid} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="54" y1="68" x2="57" y2="65" stroke={C.inkMid} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="66" y1="68" x2="63" y2="65" stroke={C.inkMid} strokeWidth="1.5" strokeLinecap="round"/>
          <line x1="74" y1="68" x2="77" y2="65" stroke={C.inkMid} strokeWidth="1.5" strokeLinecap="round"/>
          {/* Z's */}
          <text x="82" y="52" fontSize="11" fill={color} fontWeight="800" fontFamily="Quicksand" opacity=".9">z</text>
          <text x="89" y="42" fontSize="8"  fill={color} fontWeight="800" fontFamily="Quicksand" opacity=".6">z</text>
        </>
      ) : (
        <>
          {/* Eyes — large sparkly */}
          <ellipse cx="48" cy="69" rx="8" ry="9" fill="white"/>
          <ellipse cx="72" cy="69" rx="8" ry="9" fill="white"/>
          {/* Iris */}
          <ellipse cx="48.5" cy="69.5" rx="5.5" ry="7" fill={C.ink}/>
          <ellipse cx="72.5" cy="69.5" rx="5.5" ry="7" fill={C.ink}/>
          {/* Shine spots */}
          <circle cx="51" cy="66"   r="2.2" fill="white"/>
          <circle cx="50" cy="71.5" r="1"   fill="white" opacity=".6"/>
          <circle cx="75" cy="66"   r="2.2" fill="white"/>
          <circle cx="74" cy="71.5" r="1"   fill="white" opacity=".6"/>
        </>
      )}

      {/* Nose */}
      <path d="M57 80 L60 84 L63 80 Q60 78 57 80Z" fill={C.rose}/>
      {/* Mouth */}
      <path d="M57 84 Q60 89 63 84" stroke={C.rose} strokeWidth="1.8" fill="none" strokeLinecap="round"/>

      {/* Whiskers */}
      <line x1="14" y1="78" x2="50" y2="80" stroke={C.inkFaint} strokeWidth="1.2"/>
      <line x1="14" y1="84" x2="50" y2="83" stroke={C.inkFaint} strokeWidth="1.2"/>
      <line x1="70" y1="80" x2="106" y2="78" stroke={C.inkFaint} strokeWidth="1.2"/>
      <line x1="70" y1="83" x2="106" y2="84" stroke={C.inkFaint} strokeWidth="1.2"/>
    </svg>
  );
}
