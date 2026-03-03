/**
 * E2E Tests – Contact Page (/contact)
 *
 * Covers:
 *  - Page load and document title
 *  - Page header: badge, heading, subtitle
 *  - Form fields are visible and have correct attributes
 *  - Required-field validation (HTML5 native)
 *  - Successful form submission shows the success state
 *  - Success state content ("Message Sent!", thank-you copy, green card)
 *  - "Send another message" resets the form and brings it back
 *  - GTM dataLayer event is pushed on submission
 *  - Header navigation active-link highlight
 */

describe("Contact Page (/contact)", () => {
  beforeEach(() => {
    cy.visit("/contact");
  });

  // ── Document Title ────────────────────────────────────────────────────────

  it("has the correct document title", () => {
    cy.title().should("eq", "Contact Us");
  });

  // ── Page Header ───────────────────────────────────────────────────────────

  it("shows the 'Get in Touch' badge", () => {
    cy.contains("Get in Touch").should("be.visible");
  });

  it("shows the main heading 'Contact Us'", () => {
    cy.get("h1").should("contain.text", "Contact Us");
  });

  it("shows the page subtitle", () => {
    cy.contains("We'd love to hear from you").should("be.visible");
  });

  // ── Form Fields ───────────────────────────────────────────────────────────

  it("renders the Name label and input", () => {
    cy.get("label[for='name']").should("contain.text", "Name");
    cy.get("#name").should("be.visible");
  });

  it("Name input has the correct placeholder", () => {
    cy.get("#name").should("have.attr", "placeholder", "Your full name");
  });

  it("Name input is required", () => {
    cy.get("#name").should("have.attr", "required");
  });

  it("renders the Email label and input", () => {
    cy.get("label[for='email']").should("contain.text", "Email");
    cy.get("#email").should("be.visible");
  });

  it("Email input type is 'email'", () => {
    cy.get("#email").should("have.attr", "type", "email");
  });

  it("Email input has the correct placeholder", () => {
    cy.get("#email").should("have.attr", "placeholder", "you@example.com");
  });

  it("Email input is required", () => {
    cy.get("#email").should("have.attr", "required");
  });

  it("renders the Message label and textarea", () => {
    cy.get("label[for='message']").should("contain.text", "Message");
    cy.get("#message").should("be.visible");
  });

  it("Message textarea has the correct placeholder", () => {
    cy.get("#message").should("have.attr", "placeholder", "How can we help you?");
  });

  it("Message textarea is required", () => {
    cy.get("#message").should("have.attr", "required");
  });

  it("renders the 'Send Message' submit button", () => {
    cy.get("button[type='submit']").should("be.visible").and("contain.text", "Send Message");
  });

  // ── Form Submission ───────────────────────────────────────────────────────

  it("shows the success state after submitting a valid form", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Hello, I'd like to learn more about your platform.");
    cy.get("button[type='submit']").click();

    cy.contains("Message Sent!").should("be.visible");
  });

  it("success state shows the thank-you message", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Hello from Cypress.");
    cy.get("button[type='submit']").click();

    cy.contains("Thank you for reaching out").should("be.visible");
    cy.contains("We'll get back to you as soon as possible").should("be.visible");
  });

  it("success state renders the green confirmation card", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Test message.");
    cy.get("button[type='submit']").click();

    cy.get("div.bg-emerald-50").should("be.visible");
  });

  it("success state shows the 'Send another message' button", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Test message.");
    cy.get("button[type='submit']").click();

    cy.contains("button", "Send another message").should("be.visible");
  });

  it("'Send another message' resets form and shows it again", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Test message.");
    cy.get("button[type='submit']").click();

    cy.contains("button", "Send another message").click();

    // Form should be visible again with empty fields
    cy.get("#name").should("be.visible").and("have.value", "");
    cy.get("#email").should("be.visible").and("have.value", "");
    cy.get("#message").should("be.visible").and("have.value", "");
    cy.get("button[type='submit']").should("be.visible").and("contain.text", "Send Message");
  });

  it("form is not submitted when the Name field is empty", () => {
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Test message.");
    cy.get("button[type='submit']").click();

    // Success state must NOT appear
    cy.contains("Message Sent!").should("not.exist");
    cy.get("button[type='submit']").should("be.visible");
  });

  it("form is not submitted when the Email field is empty", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#message").type("Test message.");
    cy.get("button[type='submit']").click();

    cy.contains("Message Sent!").should("not.exist");
    cy.get("button[type='submit']").should("be.visible");
  });

  it("form is not submitted when the Message field is empty", () => {
    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("button[type='submit']").click();

    cy.contains("Message Sent!").should("not.exist");
    cy.get("button[type='submit']").should("be.visible");
  });

  // ── GTM dataLayer Event ───────────────────────────────────────────────────

  it("pushes a 'form_success' event to window.dataLayer on submission", () => {
    // Stub dataLayer before the form fires
    cy.window().then((win) => {
      win.dataLayer = win.dataLayer || [];
    });

    cy.get("#name").type("Jane Doe");
    cy.get("#email").type("jane@example.com");
    cy.get("#message").type("Testing GTM event.");
    cy.get("button[type='submit']").click();

    cy.window().then((win) => {
      const event = (win.dataLayer as Record<string, unknown>[]).find(
        (e) => e["event"] === "form_success"
      );
      expect(event).to.exist;
      expect(event!["form_name"]).to.eq("contact");
    });
  });

  // ── Header Navigation ─────────────────────────────────────────────────────

  it("header 'Contact Us' link is visually active (has indigo styling)", () => {
    cy.get("header nav").contains("a", "Contact Us").should("have.class", "text-indigo-600");
  });

  it("clicking header logo navigates back to home", () => {
    cy.get("header").find("a").first().click();
    cy.url().should("eq", Cypress.config("baseUrl") + "/");
  });
});
