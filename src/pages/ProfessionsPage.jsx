import { PROFESSIONS } from "../data/extra.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function ProfessionsPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("prof.title")}</h1>
        <p className="page-sub">{t("prof.sub")}</p>
      </header>

      <div className="prof-grid">
        {PROFESSIONS.map((p, i) => (
          <Reveal key={p.id} delay={i * 60}>
            <article className="prof-card" style={{ "--tint": p.tint }}>
              <div className="prof-head">
                <span className="prof-glyph">{p.glyph}</span>
                <div>
                  <h3 className="prof-name">{lang === "en" ? p.idEn : p.id}</h3>
                  <span className="prof-role">{p.role[lang] || p.role.fr}</span>
                </div>
              </div>
              <p className="prof-desc">{p.desc[lang] || p.desc.fr}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="prof-note">{t("prof.note")}</p>
    </div>
  );
}
