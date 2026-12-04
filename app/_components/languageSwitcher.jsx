"use client";

import { usePathname } from "next/navigation";
import { useLingui } from "@lingui/react/macro";

import { NativeSelect } from "@chakra-ui/react";
import { LOCALES, LOCALE_NAMES } from "@/app/_i18n/locales";

export const switchLocalePath = (pathname, locale) => {
  const parts = String(pathname || "/").split("/");
  parts[1] = locale;
  const path = parts.join("/");
  return path.endsWith("/") ? path : `${path}/`;
};

export default function LanguageSwitcher({ locales = LOCALES }) {
  const { i18n, t } = useLingui();
  const pathname = usePathname();

  if (locales.length < 2) {
    return null;
  }

  return (
    <NativeSelect.Root size="sm" width="auto">
      <NativeSelect.Field
        aria-label={t`Language`}
        onChange={(e) => {
          window.location.assign(switchLocalePath(pathname, e.target.value));
        }}
        value={i18n.locale}
      >
        {locales.map((locale) => (
          <option key={locale} lang={locale} value={locale}>
            {LOCALE_NAMES[locale] ?? locale}
          </option>
        ))}
      </NativeSelect.Field>
    </NativeSelect.Root>
  );
}
