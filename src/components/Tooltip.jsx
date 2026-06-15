import { useState, useRef } from "react";

/** Infobulle légère au survol/focus. Pas de dépendance, position au-dessus. */
export default function Tooltip({ label, children, side = "top" }) {
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  const open = () => { timer.current = setTimeout(() => setShow(true), 120); };
  const close = () => { clearTimeout(timer.current); setShow(false); };

  return (
    <span
      className="tip-wrap"
      onMouseEnter={open} onMouseLeave={close}
      onFocus={open} onBlur={close}
    >
      {children}
      {show && <span className={`tip tip-${side}`} role="tooltip">{label}</span>}
    </span>
  );
}
