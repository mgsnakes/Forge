import { REGIONS } from "../data/codex.js";
import { useLang } from "../context/LangContext.jsx";
import { Reveal } from "../hooks/useReveal.jsx";
import RaceEmblem from "../components/RaceEmblem.jsx";

export default function RegionsPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("regions.title")}</h1>
        <p className="page-sub">{t("regions.sub")}</p>
      </header>

      <div className="codex-grid">
        {REGIONS.map((r, i) => (
          <Reveal key={r.id} delay={i * 60}>
            <article className="codex-card" style={{ "--accent": r.tint }}>
              <div className="codex-head">
                {r.race ? <RaceEmblem race={r.race} size={44} /> : <span className="codex-glyph">{r.glyph}</span>}
                <div>
                  <h3 className="codex-name">{r.name[lang] || r.name.fr}</h3>
                  <span className="codex-sub">{t("regions.capital")} : {r.capital[lang] || r.capital.fr}</span>
                </div>
              </div>
              <p className="codex-desc">{r.desc[lang] || r.desc.fr}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
