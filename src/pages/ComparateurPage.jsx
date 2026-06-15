import { RACE_COMPARE } from "../data/quiz.js";
import { RACE_LORE } from "../data/lore.js";
import { useLang } from "../context/LangContext.jsx";
import RaceEmblem from "../components/RaceEmblem.jsx";
import { Reveal } from "../hooks/useReveal.jsx";

export default function ComparateurPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("compare.title")}</h1>
        <p className="page-sub">{t("compare.sub")}</p>
      </header>

      <div className="compare-table">
        {RACE_COMPARE.map((c, i) => (
          <Reveal key={c.id} delay={i * 60}>
            <article className="compare-row" style={{ "--accent": RACE_LORE[c.id].color }}>
              <div className="compare-race">
                <RaceEmblem race={c.id} size={52} />
                <span className="compare-race-name">{lang === "en" ? c.idEn : c.id}</span>
              </div>
              <div className="compare-cell">
                <span className="compare-label">{t("compare.home")}</span>
                <span className="compare-value">{c.home[lang] || c.home.fr}</span>
              </div>
              <div className="compare-cell">
                <span className="compare-label">{t("compare.trait")}</span>
                <span className="compare-value">{c.trait[lang] || c.trait.fr}</span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
