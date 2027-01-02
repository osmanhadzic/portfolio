import { useContext } from "react";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { ThemeContext, ThemeContextInterface } from "@/contexts";
import site from "@/seo/site.json";

const languages = [
  { code: "en", label: "EN" },
  { code: "bos", label: "BS" },
] as const;

const sections = ["projects", "experience", "blog", "contact"] as const;

const Header = () => {
  const { darkTheme, toggleTheme } = useContext(
    ThemeContext,
  ) as ThemeContextInterface;
  const { t, i18n } = useTranslation();

  const setLanguage = (lng: "en" | "bos") => {
    i18n.changeLanguage(lng);
    try {
      localStorage.setItem("ocode_language", lng);
    } catch {
      // Ignore.
    }
  };

  return (
    <header className="bg-page">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-7 gap-y-2 px-6 py-4">
        <a href="#top" className="mr-auto py-2 text-lg font-bold">
          {site.author}
        </a>
        <nav
          aria-label={t("nav.label")}
          className="flex flex-wrap gap-x-4 min-[400px]:gap-x-6"
        >
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className="py-2.5 font-medium">
              {t(`nav.${id}`)}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <div
            role="group"
            aria-label={t("nav.language")}
            className="flex overflow-hidden rounded border border-ink"
          >
            {languages.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                aria-pressed={i18n.language === code}
                onClick={() => setLanguage(code)}
                className={clsx(
                  "h-[42px] w-11 text-sm font-semibold focus-visible:![outline-offset:-6px] focus-visible:![outline:2px_solid_currentColor]",
                  i18n.language === code && "bg-btn text-btn-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label={t("nav.theme")}
            aria-pressed={darkTheme}
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded border border-ink"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            >
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
