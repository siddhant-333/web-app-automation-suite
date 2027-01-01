# Web App Automation Suite

End-to-end API and UI test automation framework targeting **[Automation Exercise](https://www.automationexercise.com/)**, built with **Postman**, **Newman**, **Playwright (TypeScript)**, and **GitHub Actions**.

This repository combines contract-level REST API verification with browser-based UI automation to validate status codes, response payloads, business logic, and core user workflows in a single structured QA suite.

---

## Tech Stack

| Layer | Tools |
|---|---|
| API Automation | Postman, JavaScript (`pm.test()`), Newman CLI |
| UI Automation | Playwright (`@playwright/test`), TypeScript |
| Reporting | Newman JSON/HTML reports, Playwright HTML report & trace viewer |
| CI/CD & Source Control | Git, GitHub Actions |

---

## Key Capabilities

### API Test Suite (`api-tests/`)
- Validates endpoints against `https://automationexercise.com/api` (documented at `/api_list`) across both positive and negative scenarios (`400` and `405` error handling)
- Asserts beyond HTTP `200` transport codes by checking response times, JSON payload structure, `responseCode` values, and expected error/data fields
- Decouples environment configuration using `AutomationExercise.postman_environment.json` (no hardcoded URLs)
- Executes headlessly via **Newman** with automated JSON/HTML report generation in `api-tests/newman-reports/`

### UI Test Suite (`ui-tests/`)
- Configured with **Playwright** and **TypeScript** using `baseURL: 'https://www.automationexercise.com'`
- Includes trace-on-retry and HTML reporting in `playwright.config.ts`
- Verifies critical frontend entry points, including homepage rendering and navigation to the API Testing (`/api_list`) documentation page

---

## Target API Endpoints

| Endpoint | Methods | Validation Focus |
|---|---|---|
| `/productsList` | `GET` (`POST` → `405`) | Product catalog payload & unsupported method handling |
| `/brandsList` | `GET` (`PUT` → `405`) | Brand list payload & unsupported method handling |
| `/searchProduct` | `POST` (missing param → `400`) | Search results & missing parameter validation |
| `/verifyLogin` | `POST` (`DELETE` → `405`) | Credential validation & unsupported method handling |
| `/createAccount` | `POST` | User creation & response confirmation |
| `/updateAccount` | `PUT` | Account update verification |
| `/deleteAccount` | `DELETE` | Account cleanup & deletion check |
| `/getUserDetailByEmail` | `GET` | User lookup & field-level validation |

---

## Project Structure

```text
web-app-automation-suite/
├── .github/
│   └── workflows/
├── api-tests/
│   ├── Automation Exercise API Tests.postman_collection.json
│   ├── environments/
│   │   └── AutomationExercise.postman_environment.json
│   └── newman-reports/
├── ui-tests/
│   ├── playwright.config.ts
│   ├── package.json
│   └── tests/
│       └── home.spec.ts
├── docs/
└── README.md