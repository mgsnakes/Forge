import Logotype from "./Logotype.jsx";
import { useLang } from "../context/LangContext.jsx";

const COLS = [
  { titleKey: "footer.col.forge", links: [["nav.nameGen", "forge"], ["nav.warbandsCharr", "warbands"], ["nav.guildNames", "guildes"]] },
  { titleKey: "footer.col.universe", links: [["nav.peoples", "peuples"], ["footer.conventions", "peuples"]] },
  { titleKey: "footer.col.data", links: [["nav.coffre", "coffre"]] },
];

export default function SiteFooter({ navigate }) {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="sf-inner">
        <div className="sf-brand">
          <Logotype height={40} />
          <p className="sf-tagline">{t("footer.tagline")}</p>
          <p className="sf-follow">{t("footer.follow")}</p>
          <div className="sf-social" aria-label="Réseaux">
            {["✦", "❧", "⚔", "◈", "❄"].map((g, i) => <span key={i} className="sf-soc">{g}</span>)}
          </div>
        </div>

        <div className="sf-cols">
          {COLS.map((c) => (
            <div key={c.titleKey} className="sf-col">
              <h4>{t(c.titleKey)}</h4>
              {c.links.map(([labelKey, route]) => (
                <button key={labelKey} className="sf-link" onClick={() => navigate(route)}>{t(labelKey)}</button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="sf-legal">
        <span>{t("footer.legal")}</span>
      </div>
    </footer>
  );
}
