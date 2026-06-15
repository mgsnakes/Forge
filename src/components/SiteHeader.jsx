import { useState } from "react";
import Logotype from "./Logotype.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useChest } from "../context/ChestContext.jsx";
import { useSound } from "../context/SoundContext.jsx";
import { useLang } from "../context/LangContext.jsx";

/* Navigation façon guildwars2.com : entrées en capitales, menus déroulants.
   Les libellés passent par t() pour le bilingue FR/EN. */
const MENU = [
  {
    id: "forge", labelKey: "nav.forge",
    items: [
      { key: "nav.nameGen", route: "forge" },
      { key: "nav.warbandsCharr", route: "warbands" },
      { key: "nav.guildNames", route: "guildes" },
    ],
  },
  {
    id: "peuples", labelKey: "nav.peoples",
    items: [
      { key: "nav.overview", route: "peuples" },
      { key: "nav.professions", route: "professions" },
      { key: "nav.regions", route: "regions" },
      { key: "nav.dragons", route: "dragons" },
      { key: "nav.pantheon", route: "pantheon" },
      { key: "nav.glossary", route: "glossaire" },
    ],
  },
  {
    id: "tools", labelKey: "nav.tools",
    items: [
      { key: "nav.quiz", route: "quiz" },
      { key: "nav.compare", route: "comparateur" },
      { key: "nav.timeline", route: "timeline" },
      { key: "nav.roster", route: "roster" },
    ],
  },
  { id: "coffre", labelKey: "nav.coffre", items: [{ key: "nav.coffre", route: "coffre" }] },
];

export default function SiteHeader({ route, navigate }) {
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const { saved } = useChest();
  const { on: soundOn, toggle: toggleSound } = useSound();
  const { t, lang, toggle: toggleLang } = useLang();

  const go = (r) => { navigate(r); setOpen(null); setMobile(false); };

  return (
    <header className="site-header">
      <div className="sh-inner">
        <button className="sh-logo" onClick={() => go("accueil")} aria-label={t("nav.home")}>
          <Logotype height={34} />
        </button>

        <nav className={`sh-nav${mobile ? " open" : ""}`} aria-label="Navigation">
          {MENU.map((m) => (
            <div
              key={m.id}
              className="sh-item"
              onMouseEnter={() => setOpen(m.id)}
              onMouseLeave={() => setOpen(null)}
            >
              <button
                className={`sh-link${m.items.some((i) => i.route === route) ? " active" : ""}`}
                onClick={() => (m.items.length === 1 ? go(m.items[0].route) : setOpen(open === m.id ? null : m.id))}
                aria-expanded={open === m.id}
              >
                {t(m.labelKey)}
                {m.id === "coffre" && saved.length > 0 && <span className="sh-badge">{saved.length}</span>}
                {m.items.length > 1 && <span className="sh-caret">▾</span>}
              </button>
              {m.items.length > 1 && open === m.id && (
                <div className="sh-dropdown">
                  {m.items.map((i) => (
                    <button key={i.key} className="sh-drop-link" onClick={() => go(i.route)}>
                      {t(i.key)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="sh-actions">
          <button className="sh-lang" onClick={toggleLang} aria-label={t("set.lang")}
            title={lang === "fr" ? "Switch to English" : "Passer en français"}>
            {lang.toUpperCase()}
          </button>
          <button className="sh-icon-btn" onClick={toggleSound} aria-label="Sons"
            title={soundOn ? t("set.sound.on") : t("set.sound.off")}>
            {soundOn ? "🔊" : "🔇"}
          </button>
          <ThemeToggle compact />
          <button className="sh-cta" onClick={() => go("forge")}>{t("nav.invoke")}</button>
          <button className="sh-burger" onClick={() => setMobile((v) => !v)} aria-label="Menu" aria-expanded={mobile}>{mobile ? "✕" : "☰"}</button>
        </div>
      </div>
    </header>
  );
}
