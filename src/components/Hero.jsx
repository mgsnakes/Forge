import Scenery from "./Scenery.jsx";
import { useVisual } from "../context/VisualContext.jsx";
import { useLang } from "../context/LangContext.jsx";

/** Hero plein écran : titre massif en capitales, accroche, boutons,
 *  arrière-plan paysage SVG (ou dégradé selon la préférence). */
export default function Hero({ navigate }) {
  const { visual, toggle } = useVisual();
  const { t } = useLang();
  const titleLines = t("hero.title").split("\n");
  return (
    <section className="hero-full">
      <div className="hero-bg">
        {visual === "scenery" && <Scenery variant="peaks" tint="var(--red)" height={560} />}
      </div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-kicker">{t("hero.kicker")}</p>
        <h1 className="hero-h1">{titleLines[0]}<br />{titleLines[1]}</h1>
        <p className="hero-lead">{t("hero.lead")}</p>
        <div className="hero-cta-row">
          <button className="btn-primary" onClick={() => navigate("forge")}>{t("hero.start")}</button>
          <button className="btn-ghost" onClick={() => navigate("peuples")}>{t("hero.discover")}</button>
        </div>
        <button className="visual-switch" onClick={toggle}>
          ◳ {visual === "scenery" ? t("hero.bg.scenery") : t("hero.bg.gradient")} · {t("hero.bg.change")}
        </button>
      </div>
      <div className="hero-scroll" aria-hidden>▾</div>
    </section>
  );
}
