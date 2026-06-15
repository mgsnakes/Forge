import { DRAGONS } from "../data/codex.js";
import { useLang } from "../context/LangContext.jsx";
import { Reveal } from "../hooks/useReveal.jsx";

export default function DragonsPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("dragons.title")}</h1>
        <p className="page-sub">{t("dragons.sub")}</p>
      </header>

      <div className="codex-grid">
        {DRAGONS.map((d, i) => (
          <Reveal key={d.id} delay={i * 60}>
            <article className="codex-card dragon-card" style={{ "--accent": d.tint }}>
              <div className="codex-head">
                <span className="codex-glyph dragon-glyph">{d.glyph}</span>
                <div>
                  <h3 className="codex-name">{d.name[lang] || d.name.fr}</h3>
                  <span className="codex-sub">{d.element[lang] || d.element.fr}</span>
                </div>
              </div>
              <p className="codex-desc">{d.desc[lang] || d.desc.fr}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="prof-note">{t("dragons.note")}</p>
    </div>
  );
}
