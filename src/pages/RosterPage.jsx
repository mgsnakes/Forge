import { useState } from "react";
import { useRoster } from "../context/RosterContext.jsx";
import { useLang } from "../context/LangContext.jsx";
import { RACES, RACE_COLOR } from "../data/races.js";
import { PROFESSIONS } from "../data/extra.js";
import RaceEmblem from "../components/RaceEmblem.jsx";

export default function RosterPage() {
  const { roster, add, remove } = useRoster();
  const { t, lang } = useLang();
  const [name, setName] = useState("");
  const [race, setRace] = useState(RACES[0]);
  const [prof, setProf] = useState(PROFESSIONS[0].id);
  const [note, setNote] = useState("");

  const submit = () => {
    if (!name.trim()) return;
    add({ name: name.trim(), race, prof, note: note.trim() });
    setName(""); setNote("");
  };

  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("roster.title")}</h1>
        <p className="page-sub">{t("roster.sub")}</p>
      </header>

      <div className="panel roster-form">
        <div className="field">
          <label>{t("roster.name")}</label>
          <input className="roster-input" value={name} onChange={(e) => setName(e.target.value)}
            placeholder={t("roster.namePh")} onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>
        <div className="field">
          <label>{t("field.race")}</label>
          <select value={race} onChange={(e) => setRace(e.target.value)}>
            {RACES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div className="field">
          <label>{t("roster.prof")}</label>
          <select value={prof} onChange={(e) => setProf(e.target.value)}>
            {PROFESSIONS.map((p) => <option key={p.id} value={p.id}>{lang === "en" ? p.idEn : p.id}</option>)}
          </select>
        </div>
        <div className="field roster-note-field">
          <label>{t("roster.note")}</label>
          <input className="roster-input" value={note} onChange={(e) => setNote(e.target.value)}
            placeholder={t("roster.notePh")} onKeyDown={(e) => e.key === "Enter" && submit()} />
        </div>
        <button className="summon-btn roster-add" onClick={submit}>
          <span className="ico">+</span> {t("roster.add")}
        </button>
      </div>

      {roster.length === 0 ? (
        <p className="empty">{t("roster.empty")}</p>
      ) : (
        <ul className="roster-list">
          {roster.map((c) => {
            const profName = lang === "en" ? (PROFESSIONS.find((p) => p.id === c.prof)?.idEn || c.prof) : c.prof;
            return (
              <li key={c.id} className="roster-card" style={{ "--dot-color": RACE_COLOR[c.race] || "var(--gold)" }}>
                <RaceEmblem race={c.race} size={44} />
                <div className="roster-body">
                  <div className="roster-name">{c.name}</div>
                  <div className="roster-meta">{c.race} · {profName}{c.note ? ` — ${c.note}` : ""}</div>
                </div>
                <button className="icon-btn" title={t("roster.remove")} onClick={() => remove(c.id)}>×</button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
