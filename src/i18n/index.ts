import de from '../content/de.json';
import es from '../content/es.json';
import en from '../content/en.json';

/** Full translation dictionary shape, derived from the German source of truth. */
export type Dict = typeof de;
export type Lang = 'de' | 'es' | 'en';

export const LANGS = ['de', 'es', 'en'] as const;
export const DEFAULT_LANG: Lang = 'de';

/** BCP-47 tags for <html lang> / hreflang. */
export const HTML_LANG: Record<Lang, string> = {
  de: 'de-DE',
  es: 'es-ES',
  en: 'en-GB',
};

/** Endonyms shown in the language toggle. */
export const LANG_NAME: Record<Lang, string> = {
  de: 'Deutsch',
  es: 'Español',
  en: 'English',
};

const dictionaries: Record<Lang, Dict> = { de, es, en: en as Dict };

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

export function getDict(lang: Lang): Dict {
  return dictionaries[lang];
}

/**
 * Swap the leading `/xx/` locale segment of a pathname to `target`, so the
 * language toggle links to the same page in another language.
 */
export function switchLocalePath(pathname: string, target: Lang): string {
  const parts = pathname.split('/');
  if (parts.length > 1 && isLang(parts[1])) {
    parts[1] = target;
    return parts.join('/');
  }
  return `/${target}/`;
}
