import { useState } from "react";
import { RACE_LORE, LORE_RACES } from "../data/lore.js";
import { useLang } from "../context/LangContext.jsx";
import RaceEmblem, { RACE_WIKI } from "../components/RaceEmblem.jsx";

export default function PeuplesPage() {
  const { t, lang } = useLang();
  const [active, setActive] = useState("Humain");
  const r = RACE_LORE[active];
  const raceName = (id) => (lang === "en" ? RACE_LORE[id].idEn : id);

  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("peoples.title")}</h1>
        <p className="page-sub">{t("peoples.sub")}</p>
      </header>

      <div className="people-tabs">
        {LORE_RACES.map((id) => (
          <button
            key={id}
            className={`people-tab${active === id ? " active" : ""}`}
            style={{ "--accent": RACE_LORE[id].color }}
            onClick={() => setActive(id)}
            aria-pressed={active === id}
          >
            <span className="people-glyph"><RaceEmblem race={id} size={22} /></span>
            {raceName(id)}
          </button>
        ))}
      </div>

      <article className="people-card" style={{ "--accent": r.color }}>
        <div className="people-header">
          <RaceEmblem race={active} size={92} />
          <div>
            <h2 className="people-name">{raceName(active)}</h2>
            <p className="people-tagline">{r.tagline[lang] || r.tagline.fr} · {r.home}</p>
            {RACE_WIKI[active] && (
              <a className="people-wiki" href={RACE_WIKI[active]} target="_blank" rel="noopener noreferrer">
                {lang === "en" ? "See the official emblem on the wiki ↗" : "Voir l'emblème officiel sur le wiki ↗"}
              </a>
            )}
          </div>
        </div>

        <p className="people-intro">{r.intro[lang] || r.intro.fr}</p>

        <h3 className="people-h3">{t("peoples.convention")}</h3>
        <p className="people-convention">{r.convention[lang] || r.convention.fr}</p>

        <h3 className="people-h3">{t("peoples.examples")}</h3>
        <div className="people-examples">
          {r.examples.map((ex) => <span key={ex} className="example-chip">{ex}</span>)}
        </div>
      </article>
    </div>
  );
}
