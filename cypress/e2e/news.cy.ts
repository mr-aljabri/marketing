/**
 * E2E Tests – News Page (/news)
 *
 * Covers:
 *  - Page load and document title
 *  - Page header: badge, heading, subtitle
 *  - All six news article cards are rendered
 *  - Each article has a visible title, tag, date, and excerpt
 *  - Tag colour-coding (spot-check)
 *  - Header navigation active-link highlight
 */

const ARTICLES = [
  {
    title: "CDF Launches Real-Time Dashboard v3",
    tag: "Product",
    date: "Feb 28, 2026",
    excerpt: "Our biggest update yet brings live data streaming",
  },
  {
    title: "CDF Partners with DataStream Inc.",
    tag: "Partnership",
    date: "Feb 14, 2026",
    excerpt: "strategic partnership with DataStream Inc.",
  },
  {
    title: "CDF Reaches 150 Global Clients",
    tag: "Company",
    date: "Jan 30, 2026",
    excerpt: "CDF now serves over 150 clients across 30 countries",
  },
  {
    title: "How We Achieved 99.9% Uptime in 2025",
    tag: "Engineering",
    date: "Jan 10, 2026",
    excerpt: "infrastructure decisions and on-call practices",
  },
  {
    title: "Introducing Smart Alerts",
    tag: "Product",
    date: "Dec 5, 2025",
    excerpt: "Smart Alerts uses machine learning",
  },
  {
    title: "CDF at Analytics Summit 2025",
    tag: "Community",
    date: "Nov 20, 2025",
    excerpt: "Recap of our talks, demos, and conversations",
  },
];

describe("News Page (/news)", () => {
  beforeEach(() => {
    cy.visit("/news");
  });

  // ── Document Title ────────────────────────────────────────────────────────

  it("has the correct document title", () => {
    cy.title().should("eq", "News & Updates");
  });

  // ── Page Header ───────────────────────────────────────────────────────────

  it("shows the 'Latest Updates' badge", () => {
    cy.contains("Latest Updates").should("be.visible");
  });

  it("shows the main heading 'News'", () => {
    cy.get("h1").should("contain.text", "News");
  });

  it("shows the page subtitle", () => {
    cy.contains("The latest updates from CDF.").should("be.visible");
  });

  // ── Article Cards ─────────────────────────────────────────────────────────

  it("renders exactly six article cards", () => {
    cy.get("article").should("have.length", 6);
  });

  ARTICLES.forEach(({ title, tag, date, excerpt }) => {
    describe(`Article: "${title}"`, () => {
      it("shows the article title", () => {
        cy.contains(title).should("be.visible");
      });

      it(`shows the tag '${tag}'`, () => {
        cy.contains(title)
          .closest("article")
          .within(() => {
            cy.contains(tag).should("be.visible");
          });
      });

      it(`shows the date '${date}'`, () => {
        cy.contains(title)
          .closest("article")
          .within(() => {
            cy.contains(date).should("be.visible");
          });
      });

      it("shows the article excerpt", () => {
        cy.contains(title)
          .closest("article")
          .within(() => {
            cy.contains(excerpt).should("be.visible");
          });
      });
    });
  });

  // ── Tag Colour Spot-checks ────────────────────────────────────────────────

  it("'Product' tag has indigo styling", () => {
    cy.contains("article", "CDF Launches Real-Time Dashboard v3")
      .find("span")
      .first()
      .should("have.class", "bg-indigo-100");
  });

  it("'Partnership' tag has violet styling", () => {
    cy.contains("article", "CDF Partners with DataStream Inc.")
      .find("span")
      .first()
      .should("have.class", "bg-violet-100");
  });

  it("'Engineering' tag has orange styling", () => {
    cy.contains("article", "How We Achieved 99.9% Uptime in 2025")
      .find("span")
      .first()
      .should("have.class", "bg-orange-100");
  });

  it("'Community' tag has sky styling", () => {
    cy.contains("article", "CDF at Analytics Summit 2025")
      .find("span")
      .first()
      .should("have.class", "bg-sky-100");
  });

  // ── Header Navigation ─────────────────────────────────────────────────────

  it("header 'News' link is visually active (has indigo styling)", () => {
    cy.get("header nav").contains("a", "News").should("have.class", "text-indigo-600");
  });

  it("clicking header logo navigates back to home", () => {
    cy.get("header").find("a").first().click();
    cy.url().should("eq", Cypress.config("baseUrl") + "/");
  });
});
