import { useState, useEffect, useRef, useCallback } from "react";


// Importing Constants
import {C} from "./constants/theme";
import { MODES } from "./constants/modes";
import { STORAGE_KEYS } from "./constants/storageKeys";


// Importing Utilities
import { load, save } from "./utils/storage";
import { pad, fmt } from "./utils/time";
import { playChime } from "./utils/sound";
import { createCompletionGuard } from "./utils/completionGuard";


// Importing Hook
import { useWindowSize } from "./hooks/useWindowSize";


// Importing Style
import "./styles/index.css"


// Importing Icons
import { CatFace } from "./components/icon/CatFace";
import { PawPrint } from "./components/icon/PawPrint";
import { CoffeeSteam } from "./components/icon/CoffeeSteam";
import { HeartSparkle } from "./components/icon/HeartSparkle";
import { DotPattern } from "./components/icon/DotPattern";


// Importing Timer
import { CircularTimer } from "./components/timer/CircularTimer";


// Importing Modals
import { SettingsModal } from "./components/modals/SettingsModal";


// Importing CLAIM REWARD MODAL
import { ClaimModal } from "./components/modals/ClaimModal";

// Importing REWARD INPUT CARD
import { RewardInput } from "./components/RewardInput";

// Importing SESSION TRACKER CARD
import { SessionTracker } from "./components/SessionTracker";



// ─────────────────────────────────────────────
// GLOBAL CSS
// ─────────────────────────────────────────────

function GlobalStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}


// ─────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────
export default function CatCafePomodoro() {
  const { w }    = useWindowSize();
  const isMobile  = w < 640;
  const isDesktop = w >= 960;

  const timerSize = isMobile ? Math.min(w - 52, 280) : isDesktop ? 306 : 288;

  // ── State ──────────────────────────────────
  const [settings, setSettings] = useState(() => load(STORAGE_KEYS.SETTINGS, {
    workMinutes:25, shortBreakMinutes:5, longBreakMinutes:15, longBreakInterval:4,
  }));
  const [mode,               setMode]               = useState("WORK");
  const [timeLeft,           setTimeLeft]           = useState(settings.workMinutes * 60);
  const [isRunning,          setIsRunning]          = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [cycleCount,         setCycleCount]         = useState(0);
  const [rewards,            setRewards]            = useState(() => load(STORAGE_KEYS.REWARDS,  []));
  const [sessions,           setSessions]           = useState(() => load(STORAGE_KEYS.SESSIONS, []));
  const [showSettings,       setShowSettings]       = useState(false);
  const [showClaim,          setShowClaim]          = useState(false);
  const intervalRef = useRef(null);
  const completionGuardRef = useRef(createCompletionGuard());

  // Persist
  useEffect(() => { save(STORAGE_KEYS.REWARDS,  rewards);  }, [rewards]);
  useEffect(() => { save(STORAGE_KEYS.SESSIONS, sessions); }, [sessions]);
  useEffect(() => { save(STORAGE_KEYS.SETTINGS, settings); }, [settings]);

  const getTotalSecs = useCallback((m=mode, s=settings) => {
    if (m==="WORK")        return s.workMinutes*60;
    if (m==="SHORT_BREAK") return s.shortBreakMinutes*60;
    return s.longBreakMinutes*60;
  }, [mode, settings]);

  // Tab title
  useEffect(() => {
    document.title = isRunning
      ? `${fmt(timeLeft)} — Cat Café`
      : "Cat Café Pomodoro";
  }, [timeLeft, isRunning, mode]);

  // Timer tick
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(intervalRef.current); handleTimerEnd(); return 0; }
          return t - 1;
        });
      }, 1000);
    } else { clearInterval(intervalRef.current); }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  function handleTimerEnd() {
    if (!completionGuardRef.current.tryComplete()) return;

    setIsRunning(false);
    if (mode === "WORK") {
      playChime("break");
      const nc = cycleCount + 1;
      setCycleCount(nc);
      setCompletedPomodoros(p => p + 1);
      setSessions(prev => [...prev, { type:"WORK", completedAt:new Date().toISOString() }]);
      setShowClaim(true);
      const next = nc % settings.longBreakInterval === 0 ? "LONG_BREAK" : "SHORT_BREAK";
      setMode(next);
      setTimeLeft(getTotalSecs(next, settings));
    } else {
      playChime("work");
      setMode("WORK");
      setTimeLeft(getTotalSecs("WORK", settings));
    }
  }

  function switchMode(m) {
    completionGuardRef.current.reset();
    clearInterval(intervalRef.current);
    setIsRunning(false); setMode(m); setTimeLeft(getTotalSecs(m, settings));
  }
  function handleReset() {
    completionGuardRef.current.reset();
    clearInterval(intervalRef.current);
    setIsRunning(false); setTimeLeft(getTotalSecs(mode, settings));
  }
  function handleSaveSettings(ns) {
    completionGuardRef.current.reset();
    clearInterval(intervalRef.current);
    setIsRunning(false); setSettings(ns); setTimeLeft(getTotalSecs(mode, ns));
  }
  function handleToggleRun() {
    if (!isRunning) {
      completionGuardRef.current.reset();
    }
    setIsRunning(r => !r);
  }

  const m         = MODES[mode];
  const totalSecs = getTotalSecs();
  const cyclePos  = cycleCount % settings.longBreakInterval;

  const statusMsg = isRunning
    ? (mode==="WORK" ? "Stay focused — you've got this!" : "Enjoy your break")
    : (timeLeft===totalSecs ? "Ready to start?" : "Paused");

  const outerPad = isMobile ? "16px" : "clamp(20px,4vw,44px)";
  const gridStyle = isDesktop ? {
    display:"grid",
    gridTemplateColumns:"1fr 300px",
    gridTemplateAreas:`"timer sidebar"`,
    gap:"20px", width:"100%", maxWidth:"860px", alignItems:"start",
  } : {
    display:"flex", flexDirection:"column",
    gap:"16px", width:"100%",
    maxWidth: isMobile ? "420px" : "520px",
  };

  return (
    <>
      <GlobalStyles/>

      {/* Page background — soft warm gradient + subtle dot grid */}
      <div style={{
        position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        background:`
          radial-gradient(ellipse 70% 50% at 20% 10%, ${C.peachPale} 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 80% 85%, ${C.rosePale} 0%, transparent 55%),
          radial-gradient(ellipse 50% 60% at 85% 10%, ${C.mintPale} 0%, transparent 50%),
          ${C.pageBg}
        `,
      }}/>

      {/* Subtle dot grid overlay */}
      <div style={{
        position:"fixed", inset:0, zIndex:0, pointerEvents:"none", opacity:.5,
        backgroundImage:`radial-gradient(${C.peachPale} 1.5px, transparent 1.5px)`,
        backgroundSize:"28px 28px",
      }}/>

      {/* Floating decorative paw marks — very subtle */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", overflow:"hidden" }}>
        {[
          { l:"6%",  t:"8%",  sz:32, r:15  },
          { l:"88%", t:"6%",  sz:26, r:-20 },
          { l:"3%",  t:"68%", sz:28, r:10  },
          { l:"90%", t:"72%", sz:30, r:-12 },
          { l:"50%", t:"2%",  sz:22, r:0   },
          { l:"48%", t:"94%", sz:20, r:5   },
        ].map(({ l, t, sz, r }, i) => (
          <div key={i} style={{
            position:"absolute", left:l, top:t, opacity:.07,
            transform:`rotate(${r}deg)`,
          }}>
            <PawPrint size={sz} color={C.peach} opacity={1}/>
          </div>
        ))}
      </div>

      {/* ── SCROLL WRAPPER ── */}
      <div style={{
        position:"relative", zIndex:1, minHeight:"100vh",
        padding:`${outerPad} ${outerPad} 32px`,
        display:"flex", flexDirection:"column", alignItems:"center",
      }}>

        {/* ── HEADER ── */}
        <header className="fade-up" style={{ textAlign:"center", marginBottom:"clamp(18px,4vw,30px)" }}>
          <div className="bobble" style={{ display:"inline-block", marginBottom:"8px" }}>
            <CoffeeSteam/>
          </div>
          <h1 style={{
            fontFamily:"'Nunito',sans-serif", fontWeight:900,
            fontSize:"clamp(24px,7vw,42px)",
            color:C.ink,
            letterSpacing:"-0.5px", lineHeight:1.1,
          }}>
            Cat Café
            <span style={{ color:C.peach }}> Pomodoro</span>
          </h1>
          <p style={{
            fontFamily:"'Quicksand',sans-serif", fontWeight:600,
            fontSize:"clamp(12px,3vw,14px)",
            color:C.inkLight, marginTop:"6px",
          }}>
            Stay Pawsitive , Stay Focused
          </p>
        </header>

        {/* ── MAIN GRID ── */}
        <main style={gridStyle}>

          {/* TIMER CARD */}
          <div className="card fade-up" style={{
            gridArea:"timer",
            padding:"clamp(18px,4vw,28px)",
            display:"flex", flexDirection:"column",
            alignItems:"center", gap:"clamp(14px,3vw,20px)",
            animationDelay:".08s",
            position:"relative", overflow:"hidden",
          }}>

            {/* Decorative corner blob */}
            <div style={{
              position:"absolute", top:"-30px", right:"-30px",
              width:"120px", height:"120px", borderRadius:"50%",
              background:m.pale, opacity:.6, pointerEvents:"none",
              transition:"background .4s",
            }}/>

            {/* Mode tabs */}
            <div style={{
              display:"flex", gap:"4px", width:"100%",
              background:C.cream, borderRadius:"16px", padding:"4px",
              border:`1.5px solid ${C.border}`,
            }}>
              {Object.entries(MODES).map(([key, val]) => {
                const active = mode === key;
                return (
                  <button key={key} className="tab" onClick={() => switchMode(key)} style={{
                    flex:1, padding:"clamp(7px,2vw,10px) 4px", borderRadius:"12px",
                    background: active ? val.grad : "transparent",
                    color: active ? "white" : C.inkLight,
                    fontSize:"clamp(10px,2.5vw,12px)",
                    boxShadow: active ? `0 3px 10px ${val.shadow}` : "none",
                  }}>
                    {val.label}
                  </button>
                );
              })}
            </div>

            {/* Timer circle */}
            <CircularTimer
              timeLeft={timeLeft} totalTime={totalSecs}
              mode={mode} isRunning={isRunning} size={timerSize}
            />

            {/* Controls */}
            <div style={{ display:"flex", gap:"clamp(12px,3.5vw,18px)", alignItems:"center" }}>

              {/* Reset */}
              <button className="btn-icon" onClick={handleReset} style={{
                width:"clamp(46px,12vw,54px)", height:"clamp(46px,12vw,54px)",
                borderRadius:"50%",
                background:C.cream, border:`1.5px solid ${C.border}`,
                fontSize:"clamp(17px,4.5vw,20px)", color:C.inkMid,
              }} title="Reset">↺</button>

              {/* Play / Pause */}
              <button className="btn-play" onClick={handleToggleRun} style={{
                width:"clamp(62px,16vw,74px)", height:"clamp(62px,16vw,74px)",
                borderRadius:"50%", background:m.grad,
                color:"white", fontSize:"clamp(22px,6vw,28px)",
                boxShadow:`0 8px 24px ${m.shadow}, 0 2px 6px rgba(0,0,0,0.1)`,
              }} title={isRunning?"Pause":"Start"}>
                {isRunning ? "⏸" : "▶"}
              </button>

              {/* Settings */}
              <button className="btn-icon" onClick={() => setShowSettings(true)} style={{
                width:"clamp(46px,12vw,54px)", height:"clamp(46px,12vw,54px)",
                borderRadius:"50%",
                background:C.cream, border:`1.5px solid ${C.border}`,
                fontSize:"clamp(16px,4vw,19px)", color:C.inkMid,
              }} title="Settings">⚙</button>
            </div>

            {/* Status text */}
            <p style={{
              fontFamily:"'Quicksand',sans-serif", fontWeight:600,
              fontSize:"clamp(12px,3.5vw,13px)",
              color:C.inkLight, textAlign:"center", minHeight:"18px",
            }}>{statusMsg}</p>

            {/* Cycle tracker — pill bar */}
            <div style={{
              width:"100%", padding:"11px 18px", borderRadius:"16px",
              background:C.cream, border:`1.5px solid ${C.border}`,
              display:"flex", alignItems:"center",
              gap:"clamp(8px,2.5vw,14px)", flexWrap:"wrap", justifyContent:"center",
            }}>
              <span style={{
                fontFamily:"'Quicksand',sans-serif", fontWeight:700,
                fontSize:"clamp(10px,2.5vw,11px)", color:C.inkLight,
                letterSpacing:".5px", textTransform:"uppercase",
              }}>
                Cycle {cyclePos + 1} of {settings.longBreakInterval}
              </span>

              {/* Pip track */}
              <div style={{ display:"flex", gap:"5px", alignItems:"center" }}>
                {Array.from({ length:settings.longBreakInterval }).map((_,i) => (
                  <div key={i} style={{
                    height:"6px",
                    borderRadius:"99px",
                    width: i < cyclePos
                      ? "clamp(18px,5vw,24px)"
                      : "clamp(8px,2.5vw,12px)",
                    background: i < cyclePos ? m.grad : C.border,
                    boxShadow: i < cyclePos ? `0 1px 6px ${m.shadow}` : "none",
                    transition:"all .35s cubic-bezier(.2,.8,.4,1)",
                  }}/>
                ))}
              </div>

              <PawPrint size={12} color={m.accent} opacity={0.55}/>
            </div>
          </div>

          {/* SIDEBAR */}
          <div style={{
            gridArea: isDesktop ? "sidebar" : undefined,
            display:"flex", flexDirection:"column",
            gap:"clamp(14px,3vw,18px)",
          }}>
            <div className="fade-up" style={{ animationDelay:".16s" }}>
              <RewardInput
                rewards={rewards}
                onAdd={r    => setRewards(prev => [...prev, r])}
                onRemove={id => setRewards(prev => prev.filter(r => r.id !== id))}
              />
            </div>
            <div className="fade-up" style={{ animationDelay:".24s" }}>
              <SessionTracker
                sessions={sessions}
                completedPomodoros={completedPomodoros}
                rewards={rewards}
              />
            </div>
          </div>

        </main>

      </div>

      {/* MODALS */}
      {showSettings && (
        <SettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setShowSettings(false)}
        />
      )}
      {showClaim && (
        <ClaimModal
          rewards={rewards}
          onClaim={id => setRewards(prev => prev.map(r => r.id===id ? {...r, claimed:true} : r))}
          onClose={() => setShowClaim(false)}
        />
      )}
    </>
  );
}