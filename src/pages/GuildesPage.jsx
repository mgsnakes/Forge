import { useState } from "react";
import { generateGuilds, GUILD_THEMES } from "../lib/generator.js";
import { useChest } from "../context/ChestContext.jsx";
import { useLang } from "../context/LangContext.jsx";

const ALPHA = ["__all__", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

// Thèmes : clé interne (FR, sert d'index dans les banques) → libellé affiché
const THEME_LABEL = {
  Martial: { fr: "Martial", en: "Martial" },
  Mystique: { fr: "Mystique", en: "Mystic" },
  Noble: { fr: "Noble", en: "Noble" },
  Sombre: { fr: "Sombre", en: "Dark" },
  Nature: { fr: "Nature", en: "Nature" },
  "Érudit": { fr: "Érudit", en: "Scholarly" },
};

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

export default function GuildesPage() {
  const { toggleSave, isSaved } = useChest();
  const { t, lang } = useLang();
  const [guilds, setGuilds] = useState([]);
  const [count, setCount] = useState(8);
  const [copiedId, setCopiedId] = useState(null);

  const [theme, setTheme] = useState("Aléatoire");
  const [structure, setStructure] = useState("any");
  const [tagLen, setTagLen] = useState(0);
  const [initial, setInitial] = useState("__all__");

  const generate = () => setGuilds(generateGuilds(count, {
    theme, structure, tagLen: Number(tagLen),
    initial: initial === "__all__" ? null : initial,
    lang,
  }));
  const copy = (g) => {
    navigator.clipboard?.writeText(`${g.name} ${g.tag}`);
    setCopiedId(g.id); setTimeout(() => setCopiedId((c) => (c === g.id ? null : c)), 1300);
  };

  const themeOptions = [{ value: "Aléatoire", label: t("opt.random") },
    ...GUILD_THEMES.map((th) => ({ value: th, label: THEME_LABEL[th]?.[lang] || th }))];

  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("guild.title")}</h1>
        <p className="page-sub">{t("guild.sub")}</p>
        <p className="guild-lang-note">{lang === "fr" ? t("guild.langNote.fr") : t("guild.langNote.en")}</p>
      </header>

      <div className="panel controls">
        <Field label={t("field.theme")} value={theme} onChange={setTheme} options={themeOptions} />
        <Field label={t("field.structure")} value={structure} onChange={setStructure}
          options={[
            { value: "any", label: t("opt.random") },
            { value: "two", label: t("guild.struct.two") },
            { value: "of", label: t("guild.struct.of") },
            { value: "single", label: t("guild.struct.single") },
          ]} />
        <Field label={t("field.tag")} value={String(tagLen)} onChange={setTagLen}
          options={[{ value: "0", label: t("guild.tag.random") }, { value: "2", label: `2 ${t("guild.tag.n")}` }, { value: "3", label: `3 ${t("guild.tag.n")}` }, { value: "4", label: `4 ${t("guild.tag.n")}` }]} />
        <Field label={t("field.initial")} value={initial} onChange={setInitial}
          options={[{ value: "__all__", label: t("opt.all") }, ...ALPHA.slice(1).map((l) => ({ value: l, label: l }))]} />
      </div>

      <div className="genbar">
        <label className="count-control">
          <span className="lab">{t("field.number")}</span>
          <input type="range" min={1} max={16} value={count} onChange={(e) => setCount(Number(e.target.value))} />
          <span className="val">{count}</span>
        </label>
        <button className="summon-btn" onClick={generate}>
          <span className="ico">⚑</span> {t("guild.found")}
        </button>
      </div>

      {guilds.length === 0 ? (
        <p className="empty">{t("guild.empty")}</p>
      ) : (
        <ul className="results" aria-live="polite">
          {guilds.map((g, i) => {
            const themeLabel = THEME_LABEL[g.theme]?.[lang] || g.theme;
            const item = { full: `${g.name} ${g.tag}`, race: "Humain", detail: `Guilde · ${themeLabel}`, meaning: `Tag ${g.tag}` };
            return (
              <li key={g.id} className="row" style={{ "--dot-color": "var(--gold)", animationDelay: `${i * 40}ms` }}>
                <span className="dot" />
                <div className="body">
                  <div className="full">{g.name} <span className="guild-tag">{g.tag}</span></div>
                  <div className="meta"><em>{themeLabel}</em></div>
                </div>
                <div className="row-actions">
                  <button className={`icon-btn${copiedId === g.id ? " on" : ""}`} style={{ "--on-bg": "var(--green)" }} title={t("card.copyName")} onClick={() => copy(g)}>
                    {copiedId === g.id ? "✓" : "⧉"}
                  </button>
                  <button className={`icon-btn${isSaved(item) ? " on" : ""}`} style={{ "--on-bg": "var(--gold)" }}
                    title={isSaved(item) ? t("card.unsave") : t("card.save")} onClick={() => toggleSave(item)}>
                    {isSaved(item) ? "★" : "☆"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
