import { createContext, useContext, useEffect, useState } from "react";

const RosterContext = createContext(null);

/** Liste de personnages de l'utilisateur, persistée localement. */
export function RosterProvider({ children }) {
  const [roster, setRoster] = useState(() => {
    try { return JSON.parse(localStorage.getItem("gw2-roster") || "[]"); } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem("gw2-roster", JSON.stringify(roster)); } catch { /* ignore */ }
  }, [roster]);

  const add = (char) => setRoster((p) => [...p, { ...char, id: Math.random().toString(36).slice(2) }]);
  const remove = (id) => setRoster((p) => p.filter((c) => c.id !== id));
  const clear = () => setRoster([]);

  return (
    <RosterContext.Provider value={{ roster, add, remove, clear }}>
      {children}
    </RosterContext.Provider>
  );
}

export const useRoster = () => useContext(RosterContext);
