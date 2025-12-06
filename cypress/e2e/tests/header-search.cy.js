import homePage from "../pages/homePage";

describe("Header Search Tests", () => {
  it("TC-01: Valid search query should navigate to results page", () => {
    // Step 1: Navigate to the homepage
    homePage.visit();

    // Step 2: Type a valid search term and submit
    homePage.typeInHeaderSearch("passport");

    // Step 3: Validate that the URL is the results page with the query parameter
    cy.url()
      .should("include", "/government-service-branches")
      .and("include", "freeText=passport");
  });

  it("TC-02: Another valid query should navigate to results page with correct query parameter", () => {
    const query = "photo";

    // Step 1: Navigate to the homepage
    homePage.visit();

    // Step 2: Type a different valid search term and submit
    homePage.typeInHeaderSearch(query);

    // Step 3: Validate that the URL is the results page with the new query parameter
    cy.url()
      .should("include", "/government-service-branches")
      .and("include", `freeText=${query}`);
  });

  it("TC-03: Search query should be reflected in the URL search parameters", () => {
    const query = "office";

    // Step 1: Navigate to the homepage
    homePage.visit();

    // Step 2: Type a valid search term and submit
    homePage.typeInHeaderSearch(query);

    // Step 3: Validate that the query is present in the URL search string
    cy.location("search").should("include", `freeText=${query}`);
  });
});
