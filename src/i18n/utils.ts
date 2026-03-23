import { ui, defaultLang } from "./ui";

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang && lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

export function useTranslations(lang: string | undefined) {
  const validLang =
    lang && lang in ui ? (lang as keyof typeof ui) : defaultLang;
  return function t<K extends keyof typeof ui[typeof defaultLang]>(key: K) {
    return (ui[validLang][key] || ui[defaultLang][key]) as typeof ui[typeof defaultLang][K];
  };
}
