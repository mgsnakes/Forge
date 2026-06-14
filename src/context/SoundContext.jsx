import { createContext, useContext, useEffect, useRef, useState } from "react";

const SoundContext = createContext(null);

/** Sons d'interface discrets générés en Web Audio (aucun fichier externe).
 *  Désactivés par défaut ; l'utilisateur active via un bouton. */
export function SoundProvider({ children }) {
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem("gw2-sound") === "1"; } catch { return false; }
  });
  const ctxRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem("gw2-sound", on ? "1" : "0"); } catch { /* ignore */ }
  }, [on]);

  const ensureCtx = () => {
    if (!ctxRef.current && typeof AudioContext !== "undefined") ctxRef.current = new AudioContext();
    return ctxRef.current;
  };

  /** Petit bip filtré ; type: "tick" (hover), "forge" (génération), "save". */
  const play = (type = "tick") => {
    if (!on) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);

    const presets = {
      tick: { f: 880, dur: 0.05, vol: 0.04, type: "sine" },
      forge: { f: 320, dur: 0.22, vol: 0.10, type: "triangle", sweep: 180 },
      save: { f: 660, dur: 0.14, vol: 0.07, type: "sine", sweep: 990 },
    };
    const p = presets[type] || presets.tick;
    o.type = p.type;
    o.frequency.setValueAtTime(p.f, now);
    if (p.sweep) o.frequency.exponentialRampToValueAtTime(p.sweep, now + p.dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(p.vol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
    o.start(now); o.stop(now + p.dur + 0.02);
  };

  const toggle = () => setOn((v) => !v);

  return (
    <SoundContext.Provider value={{ on, toggle, play }}>
      {children}
    </SoundContext.Provider>
  );
}

export const useSound = () => useContext(SoundContext);
