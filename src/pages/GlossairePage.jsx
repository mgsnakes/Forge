import { GLOSSARY } from "../data/extra.js";
import { Reveal } from "../hooks/useReveal.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function GlossairePage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("gloss.title")}</h1>
        <p className="page-sub">{t("gloss.sub")}</p>
      </header>

      <dl className="glossary">
        {GLOSSARY.map((g, i) => (
          <Reveal key={g.term} delay={i * 40}>
            <div className="gloss-item">
              <dt>{g.term}</dt>
              <dd>{g.def[lang] || g.def.fr || g.def}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
