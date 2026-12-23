import { useLang, type Lang } from "@/lib/i18n";

// The हिंदी | English switch in the navbar. Hindi on the left, English on the
// right; a gold pill slides under whichever is on.
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();

  const option = (value: Lang) =>
    `relative z-10 rounded-full px-3 py-1.5 text-center leading-none transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 ${
      lang === value ? "text-night" : "text-ivory/75 hover:text-ivory"
    }`;

  return (
    <div
      role="group"
      aria-label={t("भाषा चुनें", "Choose language")}
      className={`relative grid shrink-0 grid-cols-2 rounded-full border border-gold/40 bg-night/30 p-0.5 lg:backdrop-blur-md ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gradient-gold shadow-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          lang === "en" ? "translate-x-full" : ""
        }`}
      />
      <button
        type="button"
        lang="hi"
        aria-pressed={lang === "hi"}
        onClick={() => setLang("hi")}
        className={`${option("hi")} font-hindi text-[13px] sm:text-sm`}
      >
        हिंदी
      </button>
      <button
        type="button"
        lang="en"
        aria-pressed={lang === "en"}
        aria-label="English"
        onClick={() => setLang("en")}
        className={`${option("en")} font-display text-[11px] tracking-[0.12em] sm:text-xs`}
      >
        <span aria-hidden="true" className="sm:hidden">
          EN
        </span>
        <span aria-hidden="true" className="hidden sm:inline">
          English
        </span>
      </button>
    </div>
  );
}
