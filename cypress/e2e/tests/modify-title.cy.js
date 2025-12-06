// cypress/e2e/tests/modify-title.cy.js

describe('Gov.il modify API title tests', () => {
    it('TC-05: Intercept API response and change title to "office"', () => {
        // Intercept the specific header data request and fully override the response body
        cy.intercept("GET", "**/govilHF/api/GetHeaderMoreData*", (req) => {
            req.reply({
                statusCode: 200,
                body: {
                    title: "office",
                },
            });
        }).as("modifiedHeaderData");

        // Visit the home page (do not fail on non-2xx status codes)
        cy.visit("https://www.gov.il/", { failOnStatusCode: false });

        // Wait for the intercepted request and assert that the title was modified
        cy.wait("@modifiedHeaderData")
            .its("response.body.title")
            .should("eq", "office");
    });
});
