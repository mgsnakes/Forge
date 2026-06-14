import { useLang } from "../context/LangContext.jsx";

/** Résumé, reformulé, des conventions de nommage décrites par le wiki officiel.
 *  Texte original (paraphrase), pas une reproduction. */
const C = {
  title: { fr: "Les conventions officielles", en: "The official conventions" },
  note: {
    fr: <>Reformulation des conventions de nommage décrites par la page <em>Character creation</em> du wiki de Guild Wars 2.</>,
    en: <>A paraphrase of the naming conventions described on the Guild Wars 2 wiki's <em>Character creation</em> page.</>,
  },
  charr: {
    fr: <>Les <strong>charrs</strong> portent le plus souvent un prénom d'allure romaine ou grecque. Leur nom de famille combine deux éléments : le nom de leur warband et un mot décrivant leur rôle.</>,
    en: <>The <strong>charr</strong> most often bear a Roman- or Greek-styled first name. Their surname combines two parts: the name of their warband and a word describing their role.</>,
  },
  norn: {
    fr: <>Les <strong>norns</strong> ont des prénoms d'inspiration nord-européenne. Le second nom tient soit du lien de parenté (filiation en -sson ou -sdottir, formes en -kin), soit d'un surnom mérité par un exploit ou un trait marquant.</>,
    en: <>The <strong>norn</strong> have North-European-inspired first names. The second name is either kin-based (filiation in -sson or -sdottir, -kin forms) or a nickname earned through a deed or striking trait.</>,
  },
  human: {
    fr: <>Les <strong>humains</strong> couvrent un large éventail de noms. Ceux de Kryta sont surtout européens ; les autres nations apportent d'autres registres, par exemple est-asiatique chez les Canthans ou moyen-oriental et africain chez les Eloniens.</>,
    en: <>The <strong>humans</strong> span a wide range of names. Those from Kryta are mostly European; other nations add further registers, such as East-Asian among Canthans or Middle-Eastern and African among Elonians.</>,
  },
  asura: {
    fr: <>Les <strong>asuras</strong> ont des noms brefs, souvent marqués par une paire de lettres doublées. Les noms féminins penchent vers une finale vocalique, les masculins vers une consonne. Un éventuel second nom (poste, krewe, honorifique) se place avant le nom personnel.</>,
    en: <>The <strong>asura</strong> have brief names, often marked by a doubled pair of letters. Female names lean toward a vowel ending, male names toward a consonant. Any second name (job, krewe, honorific) sits before the personal name.</>,
  },
  sylvari: {
    fr: <>Les <strong>sylvaris</strong> arborent des noms d'inspiration celtique, souvent sans nom de famille. Beaucoup ajoutent leur cycle d'éveil en second nom, et certains adoptent un schéma à l'asura, avec un intitulé suivi d'un nom personnel.</>,
    en: <>The <strong>sylvari</strong> wear Celtic-inspired names, often without a surname. Many add their awakening cycle as a second name, and some adopt an asura-like scheme, with a title followed by a personal name.</>,
  },
  credit: {
    fr: "D'après wiki.guildwars2.com/wiki/Character_creation (reformulé). Noms générés fictifs ; ils peuvent coïncider avec des PNJ existants. Projet non affilié à ArenaNet / NCSOFT.",
    en: "Based on wiki.guildwars2.com/wiki/Character_creation (paraphrased). Generated names are fictional; they may coincide with existing NPCs. Project not affiliated with ArenaNet / NCSOFT.",
  },
};

export default function OfficialConventions() {
  const { lang } = useLang();
  return (
    <section className="lore">
      <h2>{C.title[lang]}</h2>
      <p className="src-note">{C.note[lang]}</p>
      <p>{C.charr[lang]}</p>
      <p>{C.norn[lang]}</p>
      <p>{C.human[lang]}</p>
      <p>{C.asura[lang]}</p>
      <p>{C.sylvari[lang]}</p>
      <p className="credit">{C.credit[lang]}</p>
    </section>
  );
}
