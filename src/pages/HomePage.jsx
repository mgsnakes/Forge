import Hero from "../components/Hero.jsx";
import FeatureBand from "../components/FeatureBand.jsx";
import LoreSection from "../components/LoreSection.jsx";
import OfficialConventions from "../components/OfficialConventions.jsx";
import Divider from "../components/Divider.jsx";
import { Reveal } from "../hooks/useReveal.jsx";
import { useLang } from "../context/LangContext.jsx";

const TOOLS = [
  { route: "forge", glyph: "✦", titleKey: "nav.nameGen", descKey: "dash.forge.desc", tint: "#d8a64a" },
  { route: "warbands", glyph: "⚔", titleKey: "nav.warbandsCharr", descKey: "dash.warbands.desc", tint: "#c0563a" },
  { route: "guildes", glyph: "⚑", titleKey: "nav.guildNames", descKey: "dash.guildes.desc", tint: "#5fa0c0" },
  { route: "peuples", glyph: "❧", titleKey: "nav.peoples", descKey: "dash.peuples.desc", tint: "#6fae54" },
];

export default function HomePage({ navigate }) {
  const { t } = useLang();
  return (
    <>
      <Hero navigate={navigate} />

      <section className="dashboard">
        <Reveal><h2 className="dash-title">{t("dash.title")}</h2></Reveal>
        <div className="dash-grid">
          {TOOLS.map((tool, i) => (
            <Reveal key={tool.route} delay={i * 90}>
              <button className="dash-card" style={{ "--tint": tool.tint }} onClick={() => navigate(tool.route)}>
                <span className="dash-glyph">{tool.glyph}</span>
                <span className="dash-card-title">{t(tool.titleKey)}</span>
                <span className="dash-card-desc">{t(tool.descKey)}</span>
                <span className="dash-arrow">→</span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="bands">
        <Reveal><FeatureBand
          kicker={t("band.peoples.kicker")} title={t("band.peoples.title")}
          text={t("band.peoples.text")} cta={t("band.peoples.cta")}
          onCta={() => navigate("peuples")} variant="forest" tint="#6fae54" /></Reveal>
        <Reveal><FeatureBand
          kicker={t("band.warbands.kicker")} title={t("band.warbands.title")}
          text={t("band.warbands.text")} cta={t("band.warbands.cta")}
          onCta={() => navigate("warbands")} variant="city" tint="#c0563a" flip /></Reveal>
        <Reveal><FeatureBand
          kicker={t("band.guildes.kicker")} title={t("band.guildes.title")}
          text={t("band.guildes.text")} cta={t("band.guildes.cta")}
          onCta={() => navigate("guildes")} variant="desert" tint="#d8a64a" /></Reveal>
      </div>

      <div className="shell">
        <Reveal><LoreSection /></Reveal>
        <Divider />
        <Reveal><OfficialConventions /></Reveal>
      </div>
    </>
  );
}
