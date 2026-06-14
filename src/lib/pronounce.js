/* Donne une prononciation approximative, syllabée, pour un lecteur francophone.
   Ce n'est pas de l'API phonétique stricte : un découpage lisible « PApa-ZIZ ».
   Heuristique simple, suffisante pour aider à lire un nom fantasy. */

const VOWELS = "aeiouyàâäéèêëîïôöûü";

function isVowel(c) { return VOWELS.includes(c.toLowerCase()); }

/** Découpe un mot en syllabes approximatives (V / CV / CVC). */
function syllables(word) {
  const w = word.toLowerCase();
  const out = [];
  let cur = "";
  for (let i = 0; i < w.length; i++) {
    const c = w[i];
    cur += c;
    const next = w[i + 1];
    // coupe après une voyelle si la lettre suivante est une consonne suivie d'une voyelle
    if (isVowel(c) && next && !isVowel(next) && w[i + 2] && isVowel(w[i + 2])) {
      out.push(cur); cur = "";
    }
  }
  if (cur) out.push(cur);
  return out.length ? out : [w];
}

/** Met en forme : syllabes séparées par des tirets, syllabe accentuée en MAJ. */
export function pronounce(name) {
  return name
    .split(/\s+/)
    .map((word) => {
      if (word.startsWith("[")) return word; // tag de guilde
      const syl = syllables(word.replace(/[^a-zàâäéèêëîïôöûüç]/gi, ""));
      if (!syl.length) return word;
      // accentue la première syllabe (tendance des noms courts) ou l'avant-dernière si long
      const stress = syl.length > 2 ? syl.length - 2 : 0;
      return syl.map((s, i) => (i === stress ? s.toUpperCase() : s)).join("-");
    })
    .join(" · ");
}

/** Lit le nom à voix haute via la synthèse vocale du navigateur, si dispo. */
export function speak(name) {
  if (typeof speechSynthesis === "undefined") return false;
  const u = new SpeechSynthesisUtterance(name);
  u.rate = 0.85; u.pitch = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
  return true;
}
