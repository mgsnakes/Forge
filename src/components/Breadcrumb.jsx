import { useLang } from "../context/LangContext.jsx";

const KEYS = {
  forge: "bc.forge",
  warbands: "bc.warbands",
  guildes: "bc.guildes",
  peuples: "bc.peuples",
  professions: "bc.professions",
  glossaire: "bc.glossaire",
  quiz: "bc.quiz",
  comparateur: "bc.comparateur",
  roster: "bc.roster",
  timeline: "bc.timeline",
  regions: "bc.regions",
  dragons: "bc.dragons",
  pantheon: "bc.pantheon",
  coffre: "bc.coffre",
};

export default function Breadcrumb({ route, navigate }) {
  const { t } = useLang();
  if (route === "accueil") return null;
  return (
    <nav className="breadcrumb" aria-label="Fil d'Ariane">
      <button onClick={() => navigate("accueil")}>{t("nav.home")}</button>
      <span className="bc-sep">›</span>
      <span className="bc-current">{t(KEYS[route] || route)}</span>
    </nav>
  );
}
