import { SPIRITS, GODS } from "../data/codex.js";
import { useLang } from "../context/LangContext.jsx";
import { Reveal } from "../hooks/useReveal.jsx";

export default function PantheonPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("pantheon.title")}</h1>
        <p className="page-sub">{t("pantheon.sub")}</p>
      </header>

      <h2 className="section-title">{t("pantheon.spirits")}</h2>
      <div className="codex-grid">
        {SPIRITS.map((s, i) => (
          <Reveal key={s.id} delay={i * 50}>
            <article className="codex-card" style={{ "--accent": s.tint }}>
              <div className="codex-head">
                <span className="codex-glyph">{s.glyph}</span>
                <div>
                  <h3 className="codex-name">{s.name[lang] || s.name.fr}</h3>
                  <span className="codex-sub">{s.domain[lang] || s.domain.fr}</span>
                </div>
              </div>
              <p className="codex-desc">{s.desc[lang] || s.desc.fr}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: 32 }}>{t("pantheon.gods")}</h2>
      <div className="gods-grid">
        {GODS.map((g, i) => (
          <Reveal key={g.id} delay={i * 40}>
            <div className="god-item">
              <span className="god-name">{g.name[lang] || g.name.fr}</span>
              <span className="god-domain">{g.domain[lang] || g.domain.fr}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
