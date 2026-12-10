import React from "react";
import Script from "next/script";
import { setupI18n } from "@lingui/core";
import { t } from "@lingui/core/macro";

import { Provider } from "@/app/_components/ui/provider";
import LinguiProvider from "@/app/_i18n/provider";
import { loadMessages } from "@/app/_i18n/catalogs";
import { LOCALES, localeDir } from "@/app/_i18n/locales";

import { geist } from "@/app/fonts";

export const dynamicParams = false;

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

const i18nFor = (locale) =>
  setupI18n({ locale, messages: { [locale]: loadMessages(locale) } });

export const generateMetadata = async ({ params }) => {
  const { locale } = await params;
  const i18n = i18nFor(locale);

  return {
    metadataBase: new URL("https://bitp.art"),
    title: "Bitpart",
    description: t(
      i18n,
    )`Bitpart is a one-to-many messaging tool that plugs into Signal. It was designed with rights defenders, activists and journalists operating in risky or repressive environments, and is intended for anyone needing to communicate with a large network safely over Signal.`,
  };
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const dir = localeDir(locale);

  return (
    <html
      className={geist.className}
      dir={dir}
      lang={locale}
      suppressHydrationWarning
    >
      <body>
        <Script src="/config.js" strategy="beforeInteractive" />
        <LinguiProvider locale={locale} messages={loadMessages(locale)}>
          <Provider dir={dir} locale={locale}>
            {children}
          </Provider>
        </LinguiProvider>
      </body>
    </html>
  );
}
