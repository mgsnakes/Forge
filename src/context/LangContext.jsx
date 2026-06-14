import { createContext, useContext, useEffect, useState } from "react";
import { STRINGS } from "../data/i18n.js";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("gw2-lang");
      if (saved === "fr" || saved === "en") return saved;
      if (typeof navigator !== "undefined" && navigator.language?.startsWith("en")) return "en";
    } catch { /* ignore */ }
    return "fr";
  });

  useEffect(() => {
    try { localStorage.setItem("gw2-lang", lang); } catch { /* ignore */ }
    if (typeof document !== "undefined") document.documentElement.lang = lang;
  }, [lang]);

  /** t("clé") → chaîne traduite ; renvoie la clé si absente (pour repérer les trous). */
  const t = (key) => {
    const entry = STRINGS[key];
    if (!entry) return key;
    return entry[lang] ?? entry.fr ?? key;
  };

  const toggle = () => setLang((l) => (l === "fr" ? "en" : "fr"));

  return (
    <LangContext.Provider value={{ lang, setLang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
