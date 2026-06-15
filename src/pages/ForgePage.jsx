import { useEffect, useRef, useState } from "react";
import { generateBatch, generateOne } from "../lib/generator.js";
import { LEGION_PREFIX, HUMAN_ETHNIES, RACES, CONVENTIONS, RACE_COLOR } from "../data/races.js";
import { useChest } from "../context/ChestContext.jsx";
import { useSound } from "../context/SoundContext.jsx";
import { useLang } from "../context/LangContext.jsx";
import RaceSeals from "../components/RaceSeals.jsx";
import NameCard from "../components/NameCard.jsx";
import LoreFact from "../components/LoreFact.jsx";
import { RuneSpinner } from "../components/Loading.jsx";
import Divider from "../components/Divider.jsx";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function Field({ label, value, onChange, options }) {
  return (
    <div className="field">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
      </select>
    </div>
  );
}

// Tri / regroupement appliqué à la volée
function arrange(list, mode) {
  if (mode === "alpha") return [...list].sort((a, b) => a.full.localeCompare(b.full));
  if (mode === "length") return [...list].sort((a, b) => a.full.length - b.full.length);
  if (mode === "race") {
    const order = RACES;
    return [...list].sort((a, b) => order.indexOf(a.race) - order.indexOf(b.race) || a.full.localeCompare(b.full));
  }
  return list;
}

export default function ForgePage() {
  const { toggleSave, isSaved } = useChest();
  const { play } = useSound();
  const { t } = useLang();

  const [race, setRace] = useState("Aléatoire");
  const [sex, setSex] = useState("Aléatoire");
  const [format, setFormat] = useState("full");
  const [sound, setSound] = useState("Toutes");
  const [legion, setLegion] = useState("Aléatoire");
  const [ethnie, setEthnie] = useState("Aléatoire");
  const [count, setCount] = useState(10);

  const [showAdv, setShowAdv] = useState(false);
  const [initial, setInitial] = useState("Toutes");
  const [maxLen, setMaxLen] = useState(0);
  const [noRepeat, setNoRepeat] = useState(true);

  const [grid, setGrid] = useState(false);
  const [arrangeMode, setArrangeMode] = useState("none");
  const [showInfo, setShowInfo] = useState(false);
  const [results, setResults] = useState([]);

  // Comparateur + historique de session
  const [compare, setCompare] = useState([]);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const seenRef = useRef(new Set());
  const [forging, setForging] = useState(false);

  const opts = () => ({
    race, sex, format, sound,
    legion: legion === "Aléatoire" ? null : LEGION_PREFIX[legion],
    ethnie, initial, maxLen: maxLen > 0 ? maxLen : undefined,
  });

  const pushHistory = (batch) =>
    setHistory((h) => [...batch, ...h].slice(0, 120));

  const generate = () => {
    play("forge");
    setForging(true);
    // brève animation d'invocation avant d'afficher (ressenti premium)
    setTimeout(() => {
      const batch = generateBatch(opts(), count, noRepeat ? seenRef.current : null);
      batch.forEach((n) => seenRef.current.add(n.full));
      setResults(batch);
      pushHistory(batch);
      setForging(false);
    }, 340);
  };

  const regenOne = (id) => {
    let n = null;
    for (let k = 0; k < 60 && !n; k++) {
      const cand = generateOne(opts());
      if (cand && !(noRepeat && seenRef.current.has(cand.full))) n = cand;
    }
    if (n) { seenRef.current.add(n.full); setResults((p) => p.map((x) => (x.id === id ? n : x))); pushHistory([n]); }
  };

  const resetSeen = () => { seenRef.current = new Set(); };

  const toggleCompare = (r) =>
    setCompare((c) => (c.some((x) => x.full === r.full) ? c.filter((x) => x.full !== r.full) : c.length >= 3 ? c : [...c, r]));

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === "SELECT" || tag === "INPUT") return;
      if (e.code === "Space" || e.code === "Enter") { e.preventDefault(); generate(); }
      if (e.key.toLowerCase() === "g") setGrid((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const showLegion = race === "Charr", showEthnie = race === "Humain";
  const arranged = arrange(results, arrangeMode);

  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("forge.title")}</h1>
        <p className="page-sub">{t("forge.sub")}</p>
      </header>

      <RaceSeals value={race} onChange={(v) => { setRace(v); setShowInfo(false); }} />

      <div className="panel controls">
        <Field label={t("field.race")} value={race} onChange={(v) => { setRace(v); setShowInfo(false); }} options={[{ value: "Aléatoire", label: t("opt.random") }, ...RACES]} />
        <Field label={t("field.sex")} value={sex} onChange={setSex} options={["Aléatoire", { value: "M", label: t("opt.male") }, { value: "F", label: t("opt.female") }]} />
        <Field label={t("field.format")} value={format} onChange={setFormat} options={[{ value: "full", label: t("opt.firstLast") }, { value: "first", label: t("opt.firstOnly") }, { value: "last", label: t("opt.lastOnly") }]} />
        <Field label={t("field.sound")} value={sound} onChange={setSound} options={[{ value: "Toutes", label: t("opt.all") }, { value: "Douce", label: t("opt.soft") }, { value: "Dure", label: t("opt.hard") }]} />
        {showLegion && <Field label={t("field.legion")} value={legion} onChange={setLegion} options={[{ value: "Aléatoire", label: t("opt.random") }, ...Object.keys(LEGION_PREFIX)]} />}
        {showEthnie && <Field label={t("field.ethnie")} value={ethnie} onChange={setEthnie} options={[{ value: "Aléatoire", label: t("opt.random") }, ...HUMAN_ETHNIES]} />}
      </div>

      <div className="adv">
        <button className="adv-toggle" onClick={() => setShowAdv((v) => !v)} aria-expanded={showAdv}>
          {showAdv ? "▾" : "▸"} {t("forge.advanced")}
        </button>
        {showAdv && (
          <div className="panel adv-body">
            <Field label={t("field.initial")} value={initial} onChange={setInitial} options={[{ value: "Toutes", label: t("opt.all") }, ...LETTERS]} />
            <Field label={t("field.maxLen")} value={String(maxLen)} onChange={(v) => setMaxLen(Number(v))}
              options={[{ value: "0", label: t("opt.noLimit") }, { value: "6", label: "≤ 6" }, { value: "8", label: "≤ 8" }, { value: "10", label: "≤ 10" }, { value: "12", label: "≤ 12" }]} />
            <Field label={t("field.sort")} value={arrangeMode} onChange={setArrangeMode}
              options={[{ value: "none", label: t("opt.sort.none") }, { value: "race", label: t("opt.sort.race") }, { value: "length", label: t("opt.sort.length") }, { value: "alpha", label: t("opt.sort.alpha") }]} />
            <label className="check">
              <input type="checkbox" checked={noRepeat} onChange={(e) => setNoRepeat(e.target.checked)} />
              {t("forge.noRepeat")}
            </label>
            <button className="mini-btn clear" onClick={resetSeen}>{t("forge.resetHistory")}</button>
          </div>
        )}
      </div>

      {race !== "Aléatoire" && (
        <div className="tradition">
          <button className="tradition-toggle" onClick={() => setShowInfo((v) => !v)}>
            {showInfo ? "▾" : "▸"} {t("forge.tradition")} — {race}
          </button>
          {showInfo && <p className="tradition-body">{CONVENTIONS[race]}</p>}
        </div>
      )}

      <div className="genbar">
        <label className="count-control">
          <span className="lab">Nombre</span>
          <input type="range" min={1} max={20} value={count} onChange={(e) => setCount(Number(e.target.value))} />
          <span className="val">{count}</span>
        </label>
        <button className="view-toggle" onClick={() => setGrid((v) => !v)} title="Basculer grille / liste (G)">
          {grid ? `☰ ${t("forge.list")}` : `▦ ${t("forge.grid")}`}
        </button>
        <button className="summon-btn" onClick={generate}>
          <span className="ico">✦</span> {t("forge.invoke")}
        </button>
      </div>

      <p className="hint">
        <kbd>Espace</kbd> {t("forge.hintSpace")} · <kbd>G</kbd> {t("forge.hintG")} ·
        {history.length > 0 && <> <button className="link-btn" onClick={() => setShowHistory((v) => !v)}>{showHistory ? t("forge.history.hide") : t("forge.history.show")} ({history.length})</button></>}
      </p>

      {/* Comparateur */}
      {compare.length > 0 && (
        <div className="compare">
          <div className="compare-head">
            <span>{t("forge.compare")} ({compare.length}/3)</span>
            <button className="mini-btn clear" onClick={() => setCompare([])}>{t("forge.empty.field")}</button>
          </div>
          <div className="compare-grid">
            {compare.map((r) => (
              <div key={r.full} className="compare-card" style={{ "--dot-color": RACE_COLOR[r.race] || "var(--gold)" }}>
                <div className="compare-name">{r.full}</div>
                <div className="compare-meta">{r.race} · {r.detail}</div>
                <button className="mini-btn" onClick={() => toggleCompare(r)}>{t("forge.remove")}</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Historique de session */}
      {showHistory && history.length > 0 && (
        <div className="panel history">
          <div className="history-head"><strong>{t("forge.history.title")}</strong><button className="mini-btn clear" onClick={() => setHistory([])}>{t("forge.history.clear")}</button></div>
          <div className="history-chips">
            {history.map((r, i) => (
              <span key={r.id + i} className="hist-chip" style={{ "--dot-color": RACE_COLOR[r.race] || "var(--gold)" }}>
                <span className="cdot" />{r.full}
                <button onClick={() => toggleSave(r)} title="Garder">{isSaved(r) ? "★" : "☆"}</button>
              </span>
            ))}
          </div>
        </div>
      )}

      {forging ? (
        <div className="forging-state"><RuneSpinner label={t("forge.forging")} /></div>
      ) : results.length === 0 ? (
        <p className="empty">{t("forge.empty")}</p>
      ) : (
        <>
          <LoreFact />
          <ul className={`results${grid ? " grid" : ""}`} aria-live="polite">
            {arranged.map((r, i) => (
              <NameCard key={r.id} r={r} index={i} grid={grid}
                onRegen={regenOne} onToggleSave={toggleSave} saved={isSaved(r)}
                onCompare={toggleCompare} inCompare={compare.some((x) => x.full === r.full)} />
            ))}
          </ul>
        </>
      )}

      <Divider />
    </div>
  );
}
