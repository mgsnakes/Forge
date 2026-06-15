import { useState } from "react";
import { QUIZ_QUESTIONS } from "../data/quiz.js";
import { RACE_LORE } from "../data/lore.js";
import { PROFESSIONS } from "../data/extra.js";
import { useLang } from "../context/LangContext.jsx";
import { useSound } from "../context/SoundContext.jsx";
import RaceEmblem, { RACE_WIKI } from "../components/RaceEmblem.jsx";

function tally(answers) {
  const races = {}, profs = {};
  answers.forEach((opt) => {
    for (const [r, n] of Object.entries(opt.races || {})) races[r] = (races[r] || 0) + n;
    for (const [p, n] of Object.entries(opt.profs || {})) profs[p] = (profs[p] || 0) + n;
  });
  const top = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
  return { race: top(races), prof: top(profs) };
}

export default function QuizPage() {
  const { t, lang } = useLang();
  const { play } = useSound();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const total = QUIZ_QUESTIONS.length;
  const done = step >= total;

  const choose = (opt) => {
    play("tick");
    const next = [...answers, opt];
    setAnswers(next);
    setStep((s) => s + 1);
  };
  const restart = () => { setAnswers([]); setStep(0); play("forge"); };

  if (done) {
    const { race, prof } = tally(answers);
    const r = race ? RACE_LORE[race] : null;
    const p = prof ? PROFESSIONS.find((x) => x.id === prof) : null;
    const raceName = race && lang === "en" ? r?.idEn : race;
    const profName = p && lang === "en" ? p.idEn : prof;
    return (
      <div>
        <header className="page-head">
          <h1 className="page-title">{t("quiz.resultTitle")}</h1>
        </header>
        <div className="quiz-result" style={{ "--accent": r?.color || "var(--gold)" }}>
          {race && <RaceEmblem race={race} size={110} />}
          <p className="quiz-verdict">
            {t("quiz.youAre")} <strong>{raceName}</strong>
            {prof && <> · <strong>{profName}</strong></>}
          </p>
          {r && <p className="quiz-lore">{r.tagline[lang] || r.tagline.fr} — {r.intro[lang] || r.intro.fr}</p>}
          {p && <p className="quiz-lore"><strong>{profName}</strong> : {p.desc[lang] || p.desc.fr}</p>}
          <div className="quiz-actions">
            <button className="summon-btn" onClick={restart}><span className="ico">⟳</span> {t("quiz.retry")}</button>
            {race && RACE_WIKI[race] && (
              <a className="btn-ghost" href={RACE_WIKI[race]} target="_blank" rel="noopener noreferrer">
                {lang === "en" ? "Learn more ↗" : "En savoir plus ↗"}
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  const question = QUIZ_QUESTIONS[step];
  return (
    <div>
      <header className="page-head">
        <h1 className="page-title">{t("quiz.title")}</h1>
        <p className="page-sub">{t("quiz.sub")}</p>
      </header>

      <div className="quiz-progress">
        <div className="quiz-progress-bar" style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <p className="quiz-step">{step + 1} / {total}</p>

      <div className="quiz-card">
        <h2 className="quiz-q">{question.q[lang] || question.q.fr}</h2>
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button key={i} className="quiz-option" onClick={() => choose(opt)}>
              {opt.label[lang] || opt.label.fr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
