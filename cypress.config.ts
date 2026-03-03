import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "https://marketing-sigma-smoky.vercel.app",
    viewportWidth: 1280,
    viewportHeight: 720,
    specPattern: "cypress/e2e/**/*.cy.ts",
    supportFile: "cypress/support/e2e.ts",
  },
});
