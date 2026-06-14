import { useTheme } from "../context/ThemeContext.jsx";
import { useLang } from "../context/LangContext.jsx";

export default function ThemeToggle({ compact }) {
  const { theme, toggle } = useTheme();
  const { t } = useLang();
  const label = theme === "dark" ? "☀" : "☾";
  const full = theme === "dark" ? `☀ ${t("set.theme.toLight")}` : `☾ ${t("set.theme.toDark")}`;
  return (
    <button
      className={compact ? "sh-icon-btn" : "ghost-btn"}
      onClick={toggle}
      aria-label={theme === "dark" ? t("set.theme.toLight") : t("set.theme.toDark")}
      title={theme === "dark" ? t("set.theme.toLight") : t("set.theme.toDark")}
    >
      {compact ? label : full}
    </button>
  );
}
