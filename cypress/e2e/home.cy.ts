/**
 * E2E Tests – Home Page (/)
 *
 * Covers:
 *  - Page load and document title
 *  - Header logo and navigation links
 *  - Hero section content (badge, heading, subtitle)
 *  - CTA buttons presence, labels, and hrefs
 *  - Navigation: "Learn about us" → /about
 *  - Navigation: "Read the news"  → /news
 */

describe("Home Page (/)", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  // ── Document & Header ────────────────────────────────────────────────────

  it("has the correct document title", () => {
    cy.title().should("eq", "Google Analytics Demo");
  });

  it("shows the header logo with the correct text", () => {
    cy.get("header").find("a").first().should("contain.text", "Google Analytics Demo");
  });

  it("header logo links back to /", () => {
    cy.get("header").find("a").first().should("have.attr", "href", "/");
  });

  it("shows all three navigation links in the header", () => {
    cy.get("header nav").within(() => {
      cy.contains("a", "About Us").should("be.visible");
      cy.contains("a", "News").should("be.visible");
      cy.contains("a", "Contact Us").should("be.visible");
    });
  });

  it("nav link 'About Us' points to /about", () => {
    cy.get("header nav").contains("a", "About Us").should("have.attr", "href", "/about");
  });

  it("nav link 'News' points to /news", () => {
    cy.get("header nav").contains("a", "News").should("have.attr", "href", "/news");
  });

  it("nav link 'Contact Us' points to /contact", () => {
    cy.get("header nav").contains("a", "Contact Us").should("have.attr", "href", "/contact");
  });

  // ── Hero Section ─────────────────────────────────────────────────────────

  it("shows the 'Analytics Platform' badge", () => {
    cy.contains("Analytics Platform").should("be.visible");
  });

  it("shows the main heading 'Google Analytics Demo'", () => {
    cy.get("h1").should("contain.text", "Google Analytics Demo");
  });

  it("shows the hero subtitle text", () => {
    cy.contains("Explore how to turn raw data into clear, actionable insights").should("be.visible");
  });

  // ── CTA Buttons ───────────────────────────────────────────────────────────

  it("renders the 'Learn about us' CTA button with correct id", () => {
    cy.get("#btn-learn-about-us").should("be.visible").and("contain.text", "Learn about us");
  });

  it("'Learn about us' button href points to /about", () => {
    cy.get("#btn-learn-about-us").should("have.attr", "href", "/about");
  });

  it("renders the 'Read the news' CTA button with correct id", () => {
    cy.get("#btn-read-the-news").should("be.visible").and("contain.text", "Read the news");
  });

  it("'Read the news' button href points to /news", () => {
    cy.get("#btn-read-the-news").should("have.attr", "href", "/news");
  });

  // ── Navigation via CTA Buttons ────────────────────────────────────────────

  it("clicking 'Learn about us' navigates to the About page", () => {
    cy.get("#btn-learn-about-us").click();
    cy.url().should("include", "/about");
    cy.get("h1").should("contain.text", "About Us");
  });

  it("clicking 'Read the news' navigates to the News page", () => {
    cy.get("#btn-read-the-news").click();
    cy.url().should("include", "/news");
    cy.get("h1").should("contain.text", "News");
  });

  // ── Navigation via Header Links ───────────────────────────────────────────

  it("clicking header 'About Us' navigates to the About page", () => {
    cy.get("header nav").contains("a", "About Us").click();
    cy.url().should("include", "/about");
  });

  it("clicking header 'News' navigates to the News page", () => {
    cy.get("header nav").contains("a", "News").click();
    cy.url().should("include", "/news");
  });

  it("clicking header 'Contact Us' navigates to the Contact page", () => {
    cy.get("header nav").contains("a", "Contact Us").click();
    cy.url().should("include", "/contact");
  });
});
