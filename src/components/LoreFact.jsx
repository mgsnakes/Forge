import { useState } from "react";
import { LORE_FACTS } from "../data/extra.js";
import { useLang } from "../context/LangContext.jsx";

/** Affiche une anecdote de lore, avec bouton pour en tirer une autre. */
export default function LoreFact() {
  const { t, lang } = useLang();
  const [i, setI] = useState(() => Math.floor(Math.random() * LORE_FACTS.length));
  const next = () => setI((p) => (p + 1 + Math.floor(Math.random() * (LORE_FACTS.length - 1))) % LORE_FACTS.length);
  const fact = LORE_FACTS[i];

  return (
    <div className="lore-fact">
      <span className="lore-fact-glyph" aria-hidden>✦</span>
      <p className="lore-fact-text">{fact[lang] || fact.fr}</p>
      <button className="lore-fact-next" onClick={next} title={t("common.otherFact")}>⟳</button>
    </div>
  );
}
