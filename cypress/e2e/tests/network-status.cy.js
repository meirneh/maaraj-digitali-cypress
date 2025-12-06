// cypress/e2e/tests/network-status.cy.js

describe("Gov.il network status tests", () => {it("TC-04: Intercept home page API calls and validate status codes", () => {
        // Intercept key API calls from the home page
        cy.intercept("GET", "**/govilHF/api/GetChatResource*").as("getChatResource");
        cy.intercept("GET", "**/govilHF/api/GetServices*").as("getServices");
        cy.intercept("GET", "**/govilHF/api/GetHeaderMoreData*").as("getHeaderMoreData");

        // Visit gov.il (do not fail the test if status code is not 2xx)
        cy.visit("https://www.gov.il/", { failOnStatusCode: false });

        // Wait for each request and assert on the response status code
        cy.wait("@getChatResource")
            .its("response.statusCode")
            .should("eq", 200);

        cy.wait("@getServices")
            .its("response.statusCode")
            .should("eq", 200);

        cy.wait("@getHeaderMoreData")
            .its("response.statusCode")
            .should("eq", 200);
    });
});
