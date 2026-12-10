"use client";

import { useEffect } from "react";
import { pickLocale } from "@/app/_i18n/locales";

export default function LocaleRedirect() {
  useEffect(() => {
    const locale = pickLocale(navigator.languages ?? [navigator.language]);
    window.location.replace(`/${locale}/${window.location.hash}`);
  }, []);

  return null;
}
