import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { createContext } from "react";

// --------------------------------------------------------------------------
// The parts of the site-language switch that are not React components: the
// types, the cookie, and the context object. They live apart from
// i18n.tsx so that a live update of the provider during development does not
// create a second context object, which would leave the page's sections
// unable to find the language.
// --------------------------------------------------------------------------

export type Lang = "hi" | "en";
export type Bi = { hi: string; en: string };

const COOKIE = "site-lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

const asLang = (value: string | undefined): Lang => (value === "en" ? "en" : "hi");

/** The visitor's saved language: from the request on the server, document.cookie in the browser. */
export const getSavedLang = createIsomorphicFn()
  .server((): Lang => asLang(getCookie(COOKIE)))
  .client(
    (): Lang =>
      asLang(
        document.cookie
          .split("; ")
          .find((c) => c.startsWith(`${COOKIE}=`))
          ?.slice(COOKIE.length + 1),
      ),
  );

/** Remembers the visitor's choice for a year. */
export function saveLang(lang: Lang) {
  document.cookie = `${COOKIE}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

export type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** The Hindi or the English text, whichever language is on. */
  t: <T>(hi: T, en: T) => T;
  /** The current language's text from a { hi, en } pair. */
  pick: (text: Bi) => string;
};

export function langValue(lang: Lang, setLang: (lang: Lang) => void): LangContextValue {
  return {
    lang,
    setLang,
    t: (hi, en) => (lang === "en" ? en : hi),
    pick: (text) => (lang === "en" ? text.en : text.hi),
  };
}

export const LangContext = createContext<LangContextValue | null>(null);
