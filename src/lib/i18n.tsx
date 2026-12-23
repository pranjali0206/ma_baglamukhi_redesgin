import { useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  getSavedLang,
  LangContext,
  langValue,
  saveLang,
  type Lang,
  type LangContextValue,
} from "./lang";

export type { Bi, Lang } from "./lang";

// --------------------------------------------------------------------------
// Site language: Hindi (default) or English, switched from the navbar.
//
// Text is written next to its translation, where it is used:
//   const { t } = useLang();
//   t("मंदिर तक पहुँचें", "Reach the Temple")
// For data, keep both in one object and pick with `pick`:
//   const title: Bi = { hi: "चोला अर्पण", en: "Chola Arpan" };
//   pick(title)
//
// The choice is kept in a cookie, so the server renders the page in the
// visitor's language from the first byte: no flash of Hindi, and no hydration
// mismatch when lazy sections hydrate after the language is known.
// --------------------------------------------------------------------------

export function LanguageProvider({
  initialLang,
  children,
}: {
  /** From getSavedLang(), read the same way on the server and in the browser. */
  initialLang: Lang;
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    saveLang(next);
  }, []);

  const value = useMemo(() => langValue(lang, setLang), [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

// Without a provider above it (which should not happen), a section still
// renders in the saved language, and switching saves the choice and reloads
// the page instead of breaking it.
const reloadInto = (next: Lang) => {
  saveLang(next);
  window.location.reload();
};

export function useLang(): LangContextValue {
  return useContext(LangContext) ?? langValue(getSavedLang(), reloadInto);
}
