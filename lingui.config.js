const { defineConfig } = require("@lingui/cli");

module.exports = defineConfig({
  sourceLocale: "en",
  locales: [
    "en",
    "es",
    "fr",
    "pt-BR",
    "ar",
    "sr-Cyrl",
    "sr-Latn",
    "my",
    "ar-XB",
  ],
  pseudoLocale: "ar-XB",
  fallbackLocales: { default: "en" },
  catalogs: [
    {
      path: "<rootDir>/locales/{locale}/messages",
      include: ["<rootDir>/app"],
    },
  ],
  format: "po",
  compileNamespace: "json",
});
