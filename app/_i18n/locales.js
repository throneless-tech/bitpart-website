export const SOURCE_LOCALE = "en";

export const PSEUDO_LOCALE = "ar-XB";

export const SHIPPED_LOCALES = ["en", "es"];

const RTL = ["ar", "fa", "he", "ur", "ps", "ku-arab", "yi", "dv"];

export const LOCALES =
  process.env.NODE_ENV === "production"
    ? SHIPPED_LOCALES
    : [...SHIPPED_LOCALES, PSEUDO_LOCALE];

export const LOCALE_NAMES = {
  en: "English",
  es: "Español",
  "ar-XB": "RTL test (pseudo)",
};

export const localeDir = (locale) => {
  const lower = String(locale ?? "").toLowerCase();
  return RTL.some((code) => lower === code || lower.startsWith(`${code}-`))
    ? "rtl"
    : "ltr";
};

export const pickLocale = (preferred = [], locales = LOCALES) => {
  for (const tag of preferred) {
    const lower = String(tag).toLowerCase();
    const match =
      locales.find((l) => l.toLowerCase() === lower) ??
      locales.find((l) => l.toLowerCase() === lower.split("-")[0]);
    if (match) return match;
  }
  return SOURCE_LOCALE;
};
