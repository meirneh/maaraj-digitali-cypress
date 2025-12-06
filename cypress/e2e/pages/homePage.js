// cypress/e2e/pages/homePage.js

class HomePage {
  visit() {
    cy.visit("https://www.gov.il/", { failOnStatusCode: false });
  }

  openHeaderSearch() {
    // Try to click header search button if it exists.
    // If not found, do nothing (main search bar on the page is already visible).
    cy.get("body").then(($body) => {
      const headerSearchButton = $body.find(
        'button[aria-label*="חיפוש"], button[aria-label*="Search"]'
      );

      if (headerSearchButton.length > 0) {
        cy.wrap(headerSearchButton.first()).click();
      }
    });
  }

  // Escribe en el campo de búsqueda del header
  // submitWithEnter = true => escribe y envía con Enter
 typeInHeaderSearch(query, submitWithEnter = true) {
    // Wait for the main search input to be visible
    cy.get("#freeText")
        .should("be.visible")
        .clear()
        .type(submitWithEnter ? `${query}{enter}` : query);
}
  // Click on the search button (if you don't use Enter)
  clickSearchSubmitButton() {
    cy.get('button[type="submit"]').filter(":visible").first().click();
  }

  // Returns the search results (generic selector, we'll fine-tune it later if needed)
  getSearchResults() {
    return cy.get(
      'a.result-title, .result-item, [data-testid="search-result"]'
    );
  }

  //"No results" message (Hebrew or English)
  getNoResultsMessage() {
    return cy.contains(/לא נמצאו תוצאות|No results/i);
  }
}

export default new HomePage();
