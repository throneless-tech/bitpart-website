const { defineConfig } = require("@lingui/cli");

module.exports = defineConfig({
  sourceLocale: "en",
  locales: ["en", "es", "ar-XB"],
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
