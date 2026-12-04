import { LOCALES } from "@/app/_i18n/locales";

export const dynamic = "force-static";

const PAGES = [
  ["", "yearly", 1],
  ["about/", "yearly", 0.9],
  ["faq/", "monthly", 0.8],
  ["tou-and-privacy/", "monthly", 0.7],
];

export default function sitemap() {
  return LOCALES.flatMap((locale) =>
    PAGES.map(([path, changeFrequency, priority]) => ({
      url: `https://bitp.art/${locale}/${path}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    })),
  );
}
