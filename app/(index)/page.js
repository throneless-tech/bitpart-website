import { LOCALES, LOCALE_NAMES } from "@/app/_i18n/locales";
import LocaleRedirect from "./redirect";

export default function Index() {
  return (
    <>
      <LocaleRedirect />
      <noscript>
        <ul>
          {LOCALES.map((locale) => (
            <li key={locale}>
              <a href={`/${locale}/`} hrefLang={locale} lang={locale}>
                {LOCALE_NAMES[locale] ?? locale}
              </a>
            </li>
          ))}
        </ul>
      </noscript>
    </>
  );
}
