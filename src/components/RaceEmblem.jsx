/* Emblèmes raciaux recréés en SVG (créations originales inspirées des symboles
   de Guild Wars 2, sans asset propriétaire). Un lien vers le wiki officiel
   accompagne chaque fiche, voir RACE_WIKI plus bas. */

function Asura() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="em-asura-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9b3f0" /><stop offset="100%" stopColor="#8a6fd8" />
        </linearGradient>
        <linearGradient id="em-asura-bot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9d7ad0" /><stop offset="55%" stopColor="#7a4fd0" /><stop offset="100%" stopColor="#5b34b0" />
        </linearGradient>
      </defs>
      <path d="M50 6 L70 24 L50 42 L30 24 Z" fill="url(#em-asura-top)" stroke="#d9caf5" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 40 L82 68 L50 96 L18 68 Z" fill="url(#em-asura-bot)" stroke="#d9caf5" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M50 46 L72 65 L50 70 L33 60 Z" fill="#ffffff" opacity="0.18" />
    </svg>
  );
}

function Charr() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="em-charr" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#e0563f" /><stop offset="60%" stopColor="#c0392a" /><stop offset="100%" stopColor="#7a1f14" />
        </radialGradient>
      </defs>
      <g fill="url(#em-charr)" stroke="#e88a70" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M50 4 L56 9 L62 7 L65 14 L72 14 L73 21 L80 23 L78 30 L84 34 L80 40 L85 46 L79 50 L82 57 L75 59 L75 66 L68 67 L66 74 L59 73 L54 79 L50 73 L46 79 L41 73 L34 74 L32 67 L25 66 L25 59 L18 57 L21 50 L15 46 L20 40 L16 34 L22 30 L20 23 L27 21 L28 14 L35 14 L38 7 L44 9 Z" />
      </g>
      <circle cx="50" cy="42" r="20" fill="#0c0908" />
      <g fill="url(#em-charr)" stroke="#e88a70" strokeWidth="1" strokeLinejoin="round" transform="translate(50 42)">
        <path d="M0 -13 L3 -10 L7 -11 L8 -6 L12 -5 L11 0 L13 4 L9 7 L9 11 L4 11 L2 14 L-2 11 L-6 12 L-8 8 L-12 7 L-11 2 L-13 -2 L-9 -5 L-9 -9 L-4 -9 L-2 -13 Z" />
        <circle cx="0" cy="0" r="4.5" fill="#0c0908" />
      </g>
    </svg>
  );
}

function Humain() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="em-human" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe27a" /><stop offset="55%" stopColor="#f2c640" /><stop offset="100%" stopColor="#d89a28" />
        </linearGradient>
      </defs>
      <path d="M14 42 C14 74 34 90 50 90 C66 90 86 74 86 42 L78 42 C78 54 70 62 62 64 C62 56 57 51 50 51 C43 51 38 56 38 64 C30 62 22 54 22 42 Z"
        fill="url(#em-human)" stroke="#fff0b8" strokeWidth="2" strokeLinejoin="round" />
      <g fill="url(#em-human)" stroke="#fff0b8" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M16 44 L16 30 L21 30 L21 24 L26 24 L26 30 L30 30 L30 38 L36 38 L36 20 L40 16 L44 20 L44 38 L50 38 L50 12 L54 8 L58 12 L58 38 L64 38 L64 22 L68 18 L72 22 L72 38 L78 38 L78 28 L82 28 L82 44 Z" />
      </g>
      <g fill="#0c0908" opacity="0.25">
        <rect x="39" y="24" width="3" height="3" /><rect x="52" y="18" width="3" height="3" />
        <rect x="52" y="26" width="3" height="3" /><rect x="67" y="26" width="3" height="3" />
      </g>
    </svg>
  );
}

function Norn() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="em-norn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2f0ff" /><stop offset="45%" stopColor="#8cc0f0" /><stop offset="100%" stopColor="#3f7fd0" />
        </linearGradient>
      </defs>
      <path d="M14 56 C12 48 15 41 22 39 C30 37 38 38 47 39 C58 40 67 41 76 44 C82 46 87 47 90 50 C92 52 91 55 88 56 C86 57 84 57 82 56 C81 60 78 62 74 63 L74 72 C74 76 72 78 69 78 C66 78 64 76 64 72 L64 64 C59 65 54 65 49 64 L49 72 C49 76 47 78 44 78 C41 78 39 76 39 72 L39 62 C35 61 31 61 28 63 L28 72 C28 76 26 78 23 78 C20 78 18 76 18 72 L18 60 C16 59 14 58 14 56 Z"
        fill="url(#em-norn)" stroke="#2a5fb0" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M82 56 C84 60 86 63 88 64 C90 65 90 62 89 59 C88 57 86 56 82 56 Z" fill="url(#em-norn)" stroke="#2a5fb0" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="80" cy="42" r="5" fill="url(#em-norn)" stroke="#2a5fb0" strokeWidth="3" />
      <path d="M26 43 C40 39 58 40 78 47" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.45" strokeLinecap="round" />
    </svg>
  );
}

function Sylvari() {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="em-syl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfe8b0" /><stop offset="50%" stopColor="#7bb85a" /><stop offset="100%" stopColor="#3f7a30" />
        </linearGradient>
      </defs>
      <g fill="url(#em-syl)" stroke="#2f5a22" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M50 10 C40 10 33 16 32 24 C24 23 16 28 16 37 C16 45 23 50 31 49 C33 55 40 58 47 56 C48 58 52 58 53 56 C60 58 67 55 69 49 C77 50 84 45 84 37 C84 28 76 23 68 24 C67 16 60 10 50 10 Z" />
      </g>
      <g fill="url(#em-syl)" stroke="#2f5a22" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M50 50 C49 60 49 66 50 70 C44 76 38 82 33 88 C37 86 44 82 49 76 C49 80 49 84 50 88 C51 84 51 80 51 76 C56 82 63 86 67 88 C62 82 56 76 50 70 C51 66 51 60 50 50 Z" />
      </g>
      <path d="M44 50 C46 56 54 56 56 50 C54 53 46 53 44 50 Z" fill="#0c0908" opacity="0.55" />
      <path d="M34 22 C42 16 58 16 66 22" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.35" strokeLinecap="round" />
    </svg>
  );
}

const EMBLEMS = { Humain: Humain, Charr: Charr, Norn: Norn, Asura: Asura, Sylvari: Sylvari };

/** Liens vers le wiki officiel (français) de chaque race. */
export const RACE_WIKI = {
  Humain: "https://wiki-fr.guildwars2.com/wiki/Humain",
  Charr: "https://wiki-fr.guildwars2.com/wiki/Charr",
  Norn: "https://wiki-fr.guildwars2.com/wiki/Norn",
  Asura: "https://wiki-fr.guildwars2.com/wiki/Asura",
  Sylvari: "https://wiki-fr.guildwars2.com/wiki/Sylvari",
};

export default function RaceEmblem({ race, size = 96 }) {
  const Emblem = EMBLEMS[race];
  if (!Emblem) return null;
  return (
    <span className="race-emblem" style={{ width: size, height: size }}>
      <Emblem />
    </span>
  );
}
