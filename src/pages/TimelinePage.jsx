import { useLang } from "../context/LangContext.jsx";
import { Reveal } from "../hooks/useReveal.jsx";

/* Frise chronologique du lore de Tyrie (avant l'An Exilique = AE).
   Repères factuels paraphrasés ; dates en années de la marque exilique. */
const EVENTS = [
  { year: "≈ -10 000", tint: "#9d7ad0",
    fr: { t: "L'Alchimie Éternelle", d: "Bien avant les races mortelles, les dragons anciens dorment sous Tyrie, régulant la magie du monde." },
    en: { t: "The Eternal Alchemy", d: "Long before the mortal races, the Elder Dragons sleep beneath Tyria, regulating the world's magic." } },
  { year: "≈ -1 000", tint: "#d8a64a",
    fr: { t: "L'âge des humains", d: "Les humains arrivent en Tyrie avec leurs Six Dieux et fondent de puissants royaumes : Ascalon, Kryta, Orr." },
    en: { t: "The age of humans", d: "Humans arrive in Tyria with their Six Gods and found powerful kingdoms: Ascalon, Kryta, Orr." } },
  { year: "1070 AE", tint: "#c0563a",
    fr: { t: "La Catastrophe d'Ascalon", d: "Repoussés par les humains, les charrs déclenchent le Cataclysme, un déluge de feu qui ravage Ascalon." },
    en: { t: "The Searing of Ascalon", d: "Driven back by humans, the charr unleash the Searing, a rain of fire that devastates Ascalon." } },
  { year: "1072 AE", tint: "#6f8e50",
    fr: { t: "La chute d'Orr", d: "Pour stopper les charrs, un roi d'Orr déclenche un cataclysme qui engloutit son propre royaume sous les flots." },
    en: { t: "The fall of Orr", d: "To stop the charr, a king of Orr triggers a cataclysm that sinks his own kingdom beneath the waves." } },
  { year: "1078 AE", tint: "#5fa0c0",
    fr: { t: "Guild Wars premier", d: "Les nations humaines survivantes se déchirent dans les Guerres de Guildes qui donnent son nom à la saga." },
    en: { t: "The first Guild Wars", d: "The surviving human nations tear each other apart in the Guild Wars that give the saga its name." } },
  { year: "1165 AE", tint: "#9d7ad0",
    fr: { t: "Réveil de Primordus", d: "Le dragon ancien du feu s'éveille sous terre, chassant les asuras vers la surface où ils bâtissent Rata Sum." },
    en: { t: "Primordus awakens", d: "The Elder Dragon of fire stirs underground, driving the asura to the surface where they build Rata Sum." } },
  { year: "1219 AE", tint: "#6fae54",
    fr: { t: "Floraison de l'Arbre Pâle", d: "Le premier-né des sylvaris s'éveille du Rêve. Une toute nouvelle race entre dans l'histoire de Tyrie." },
    en: { t: "The Pale Tree blooms", d: "The firstborn sylvari awaken from the Dream. An entirely new race enters Tyria's history." } },
  { year: "1320 AE", tint: "#5fa0c0",
    fr: { t: "Réveil de Zhaitan", d: "Le dragon ancien de la mort soulève Orr des profondeurs ; le Pacte se forme pour l'affronter." },
    en: { t: "Zhaitan awakens", d: "The Elder Dragon of death raises Orr from the deep; the Pact forms to confront it." } },
  { year: "1325 AE", tint: "#d8a64a",
    fr: { t: "L'ère des héros", d: "Un héros se lève parmi toutes les races pour défendre Tyrie — c'est le présent où débute ton aventure." },
    en: { t: "The age of heroes", d: "A hero rises among all races to defend Tyria — the present in which your adventure begins." } },
];

export default function TimelinePage() {
  const { t, lang } = useLang();
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("timeline.title")}</h1>
        <p className="page-sub">{t("timeline.sub")}</p>
      </header>

      <div className="timeline">
        {EVENTS.map((e, i) => {
          const c = lang === "en" ? e.en : e.fr;
          return (
            <Reveal key={i} delay={i * 50}>
              <div className="tl-item" style={{ "--accent": e.tint }}>
                <div className="tl-marker"><span className="tl-dot" /></div>
                <div className="tl-content">
                  <span className="tl-year">{e.year}</span>
                  <h3 className="tl-title">{c.t}</h3>
                  <p className="tl-desc">{c.d}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="prof-note">{t("timeline.note")}</p>
    </div>
  );
}
