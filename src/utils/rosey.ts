import siteTranslations from "../../data/translations.json";

// Translations for text with no on-page editor. The connector's `write-locales` copies the
// `data-rosey-value*` attributes into the locale files.
export type ByLocale = Record<string, string>;
export type Translations =
  | Record<string, Record<string, string | null | undefined> | null | undefined>
  | null
  | undefined;

/** One field across locales, leaving out blanks: `{ fr: { title: "…" } }` -> `{ fr: "…" }`. */
export function localeValues(translations: Translations, field: string): ByLocale {
  return Object.fromEntries(
    Object.entries(translations ?? {})
      .map(([locale, fields]) => [locale, fields?.[field]])
      .filter(([, value]) => typeof value === "string" && value.trim()),
  );
}

export const siteValues = (field: string): ByLocale => localeValues(siteTranslations, field);

/** Adds each locale's title format to its page title, as Layout does for the English. */
export function titleValues(title: string, titles: ByLocale, defaultFormat: string): ByLocale {
  const formats = siteValues("title_format");
  const locales = new Set([...Object.keys(titles), ...Object.keys(formats)]);
  return Object.fromEntries(
    [...locales].map((locale) => [
      locale,
      (formats[locale] ?? defaultFormat).replace("{title}", () => titles[locale] ?? title),
    ]),
  );
}

// Emitted even when every locale is blank, so clearing a field clears its translation.
export const roseyValue = (values: ByLocale) => ({ "data-rosey-value": JSON.stringify(values) });

export const roseyValueAttrs = (values: Record<string, ByLocale>) => ({
  "data-rosey-value-attrs": JSON.stringify(values),
});
