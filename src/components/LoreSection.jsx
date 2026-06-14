import { useLang } from "../context/LangContext.jsx";

const T = {
  title: { fr: "Les peuples de Tyrie", en: "The peoples of Tyria" },
  p1: {
    fr: <>Chaque peuple porte sa propre tradition, et cette forge applique leur logique réelle plutôt qu'une simple ambiance. Les <strong>humains</strong>, héritiers de royaumes déchus, tirent prénom et nom d'une même ethnie krytanaise — gréco-italienne, nord-européenne, est-asiatique ou arabo-persane.</>,
    en: <>Each people carries its own tradition, and this forge applies their real logic rather than mere flavor. <strong>Humans</strong>, heirs of fallen kingdoms, draw first and last name from a single Krytan ethnicity — Greco-Italian, North-European, East-Asian or Arabo-Persian.</>,
  },
  p2: {
    fr: <>Les <strong>charrs</strong> se définissent par la légion : un prénom romain, puis un nom forgé en deux temps — la warband, puis le rôle qu'on y tient. Iron, Blood, Ash et Flame trahissent la légion d'appartenance.</>,
    en: <>The <strong>charr</strong> define themselves by legion: a Roman first name, then a surname forged in two parts — the warband, then the role one holds in it. Iron, Blood, Ash and Flame betray one's legion.</>,
  },
  p3: {
    fr: <>Les <strong>norns</strong> réclament de la légende : un prénom nordique suivi d'une filiation (-sson / -sdottir), d'un surnom gagné par un exploit, ou d'un titre crié dans la Grande Loge. Les <strong>asuras</strong> font l'inverse — noms courts, vifs, à double consonne, parfois flanqués d'un honorifique de collège.</>,
    en: <>The <strong>norn</strong> demand legend: a Nordic first name followed by a filiation (-sson / -sdottir), a nickname earned by a deed, or a title shouted in the Great Lodge. The <strong>asura</strong> do the opposite — short, sharp names with a doubled consonant, sometimes flanked by a college honorific.</>,
  },
  p4: {
    fr: <>Les <strong>sylvaris</strong>, enfin, tendent vers le lyrique et le végétal : un nom celte unique, marqué d'éveil plutôt que d'ascendance, souvent complété du cycle — Aube, Midi, Crépuscule ou Nuit — auquel le rêveur appartient.</>,
    en: <>The <strong>sylvari</strong>, finally, lean lyrical and verdant: a single Celtic name, marked by awakening rather than ancestry, often completed by the cycle — Dawn, Noon, Dusk or Night — to which the dreamer belongs.</>,
  },
};

export default function LoreSection() {
  const { lang } = useLang();
  return (
    <section className="lore">
      <h2>{T.title[lang]}</h2>
      <p>{T.p1[lang]}</p>
      <p>{T.p2[lang]}</p>
      <p>{T.p3[lang]}</p>
      <p>{T.p4[lang]}</p>
    </section>
  );
}
