# Maaraj Digitali – Cypress Automation Project

## Project Overview
This project contains the Cypress automated tests developed as part of the Maaraj Digitali QA exam.  
The tests cover navigation, header search functionality, service filtering, and network validation scenarios on gov.il.

The project follows a simple and clean structure using Page Objects for maintainability.

---

## How to Install
npm install

---

## How to Run Tests

### Open Cypress UI
npx cypress open

### Run all tests in headless mode
npx cypress run

---

## Project Structure
cypress/
  e2e/
    tests/        # All test specs created for the exam
    pages/        # Simple Page Object files for reusable locators/actions
cypress.config.js
package.json
README.md

---

## Important Note – Cloudflare Blocking Issue
During execution, **TC-02 (Header Search Test)** may fail due to **Cloudflare security protection** on https://www.gov.il/.

In some runs, instead of loading the actual homepage, the site redirects to a Cloudflare challenge page:

https://challenges.cloudflare.com/cdn-cgi/challenge-platform/...

When this happens, the search input `#freeText` does **not** exist in the DOM, causing Cypress to fail with:

Expected to find element: #freeText, but never found it.

This behavior is **external**, related to Cloudflare’s anti-bot mechanism,  
and **not caused by the test code or by the application logic**.

---

## Candidate
**Meir Nehamkin**  
Cypress Automation – Maaraj Digitali QA Exam
