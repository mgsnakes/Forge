/** États de chargement, esthétique reliquaire. */

export function RuneSpinner({ size = 34, label = "Invocation…" }) {
  return (
    <div className="rune-spinner-wrap" role="status" aria-live="polite">
      <svg className="rune-spinner" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="16" className="rs-track" />
        <path d="M20 4 a16 16 0 0 1 16 16" className="rs-arc" />
        <path d="M20 12 L26 20 L20 28 L14 20 Z" className="rs-core" />
      </svg>
      {label && <span className="rune-spinner-label">{label}</span>}
    </div>
  );
}

/** Lignes squelette pour le chargement de listes. */
export function Skeleton({ rows = 3 }) {
  return (
    <div className="skeleton" aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="sk-row">
          <div className="sk-dot" />
          <div className="sk-lines">
            <div className="sk-bar" style={{ width: `${60 + (i % 3) * 12}%` }} />
            <div className="sk-bar sk-bar-sm" style={{ width: `${40 + (i % 2) * 18}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
