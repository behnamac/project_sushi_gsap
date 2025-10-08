import { useLanguage } from "../contexts/LanguageContext";

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      <button
        onClick={() => changeLanguage("en")}
        className={`lang-btn ${language === "en" ? "active" : ""}`}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage("de")}
        className={`lang-btn ${language === "de" ? "active" : ""}`}
        aria-label="Switch to German"
      >
        DE
      </button>
    </div>
  );
};

export default LanguageSwitcher;
