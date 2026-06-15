import { useState } from "react";
import { useChest } from "../context/ChestContext.jsx";
import { RACE_COLOR } from "../data/races.js";
import { useLang } from "../context/LangContext.jsx";
import Modal from "../components/Modal.jsx";

export default function CoffrePage() {
  const { saved, remove, clear } = useChest();
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const copyAll = () => {
    navigator.clipboard?.writeText(saved.map((x) => x.full).join("\n"));
    setCopied(true); setTimeout(() => setCopied(false), 1400);
  };

  const exportTxt = () => {
    const blob = new Blob([saved.map((x) => `${x.full}${x.detail ? "  —  " + x.detail : ""}`).join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "coffre-tyrie.txt"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("coffre.title")}</h1>
        <p className="page-sub">
          {t("coffre.sub")}
        </p>
      </header>

      {saved.length === 0 ? (
        <p className="empty">{t("coffre.empty")}</p>
      ) : (
        <>
          <div className="chest-bar">
            <span className="chest-count">{saved.length} {saved.length > 1 ? t("coffre.countN") : t("coffre.count1")}</span>
            <div className="chest-actions">
              <button className="mini-btn copy" onClick={copyAll}>{copied ? `✓ ${t("coffre.copied")}` : t("coffre.copyAll")}</button>
              <button className="mini-btn copy" onClick={exportTxt}>{t("coffre.export")}</button>
              <button className="mini-btn clear" onClick={() => setConfirmClear(true)}>{t("coffre.clear")}</button>
            </div>
          </div>

          <ul className="results">
            {saved.map((r, i) => (
              <li key={r.full + i} className="row" style={{ "--dot-color": RACE_COLOR[r.race] || "var(--gold)" }}>
                <span className="dot" />
                <div className="body">
                  <div className="full">{r.full}</div>
                  {r.detail && <div className="meta"><em>{r.detail}</em></div>}
                </div>
                <div className="row-actions">
                  <button className="icon-btn" title="Retirer" onClick={() => remove(r.full)}>×</button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      <Modal
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title={t("coffre.confirmTitle")}
        actions={
          <>
            <button className="mini-btn" onClick={() => setConfirmClear(false)}>{t("coffre.cancel")}</button>
            <button className="summon-btn" onClick={() => { clear(); setConfirmClear(false); }}>
              {t("coffre.confirmYes")}
            </button>
          </>
        }
      >
        {t("coffre.confirmBody")}
      </Modal>
    </div>
  );
}
