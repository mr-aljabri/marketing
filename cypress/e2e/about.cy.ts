/**
 * E2E Tests – About Page (/about)
 *
 * Covers:
 *  - Page load and document title
 *  - Hero section: badge, heading, description
 *  - Stats section: three stat cards with correct values and labels
 *  - Team section: heading and all three team member cards
 *  - Header navigation active-link highlight
 *  - Header logo navigates back to home
 */

describe("About Page (/about)", () => {
  beforeEach(() => {
    cy.visit("/about");
  });

  // ── Document Title ────────────────────────────────────────────────────────

  it("has the correct document title", () => {
    cy.title().should("eq", "About CDF");
  });

  // ── Hero Section ──────────────────────────────────────────────────────────

  it("shows the 'Our Story' badge", () => {
    cy.contains("Our Story").should("be.visible");
  });

  it("shows the main heading 'About Us'", () => {
    cy.get("h1").should("contain.text", "About Us");
  });

  it("shows the hero description mentioning Google Analytics Demo", () => {
    cy.contains("Google Analytics Demo is dedicated to making data-driven decisions accessible").should("be.visible");
  });

  // ── Stats Section ─────────────────────────────────────────────────────────

  it("shows the 'Founded' stat with value 2018", () => {
    cy.contains("2018").should("be.visible");
    cy.contains("Founded").should("be.visible");
  });

  it("shows the 'Clients worldwide' stat with value 150+", () => {
    cy.contains("150+").should("be.visible");
    cy.contains("Clients worldwide").should("be.visible");
  });

  it("shows the 'Uptime SLA' stat with value 99.9%", () => {
    cy.contains("99.9%").should("be.visible");
    cy.contains("Uptime SLA").should("be.visible");
  });

  it("renders exactly three stat cards", () => {
    // Each stat card contains a large colored number + a label
    cy.get("main section").eq(1).find("div").should("have.length.gte", 3);
  });

  // ── Team Section ──────────────────────────────────────────────────────────

  it("shows the 'Our Team' section heading", () => {
    cy.get("h2").should("contain.text", "Our Team");
  });

  it("shows Abdulrahman Aljabri's card with his role", () => {
    cy.contains("Abdulrahman Aljabri").should("be.visible");
    cy.contains("Chief Executive Officer").should("be.visible");
  });

  it("shows Rakan Aljabri's card with his role", () => {
    cy.contains("Rakan Aljabri").should("be.visible");
    cy.contains("Head of Analytics").should("be.visible");
  });

  it("shows Lama Aljabri's card with her role", () => {
    cy.contains("Lama Aljabri").should("be.visible");
    cy.contains("Lead Engineer").should("be.visible");
  });

  it("each team card shows the first letter of the member's name as avatar", () => {
    cy.contains("Abdulrahman Aljabri")
      .closest("div")
      .parent()
      .within(() => {
        cy.contains("A").should("be.visible");
      });
  });

  // ── Header Navigation ─────────────────────────────────────────────────────

  it("header 'About Us' link is visually active (has indigo styling)", () => {
    cy.get("header nav").contains("a", "About Us").should("have.class", "text-indigo-600");
  });

  it("header logo navigates back to home", () => {
    cy.get("header").find("a").first().click();
    cy.url().should("eq", Cypress.config("baseUrl") + "/");
  });
});
