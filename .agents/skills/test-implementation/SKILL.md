---
name: test-implementation
description: Implement user-approved test cases as maintainable Playwright Test code using this repository's JavaScript Page Object Model, then run the focused tests once and report the result.
---

# Approved Playwright Test Implementation

Use this skill only when the user asks to implement or revise Playwright test code and the cases are approved. Test planning belongs to the separate `test-planning` skill. The application is a public, black-box site; do not assume access to its source code.

## 1. Confirm approval and scope

1. Locate and read the user-approved plan. Treat its case IDs, expected results, priorities, exclusions, and unresolved **NEEDS REVIEW** items as the source of truth.
2. If no approved plan exists, the plan is unclear, or the requested code would require an unapproved behavior change, stop and ask the user. Do not silently invent expected behavior.
3. Reconfirm the user state, desktop and mobile viewports, and any actions explicitly excluded from testing.
4. Do not sign in, create an account, start payment, publish a real post, submit a form, or delete data unless the user explicitly approves that specific live-site action. Do not inspect or print secrets or login state.

## 2. Inspect the existing project

1. Read `playwright.config.js`, `package.json`, the approved plan, the relevant page objects, fixtures, specs, and repository instructions before editing.
2. Preserve existing user changes. Do not modify configuration, CI, dependencies, or unrelated files without asking.
3. Reuse existing page objects and fixtures. Create a shared fixture only when it genuinely reduces repeated setup or is useful across tests.
4. Use the `playwright-cli` skill for live browser inspection when needed. Follow the plan's observed behavior; do not perform excluded actions.

## 3. Implement with the repository's POM

- `pages/`: page objects contain locators and reusable user actions.
- `tests/<feature>/`: feature specs contain test cases and assertions.
- `fixtures/`: shared Playwright setup when useful.
- `test-data/`: safe dummy data only when reusable data is needed.

1. Use JavaScript and `@playwright/test`, matching the project.
2. Implement only approved, in-scope cases. Include each case ID in its test title, for example `LP-TC-01: landing page opens while logged out`.
3. Keep tests independent. Each test must establish its own starting state and must not depend on test order or another test's mutations.
4. Prefer semantic locators in this order: `getByRole`, `getByLabel`, `getByText`, then `getByTestId`. Avoid XPath and brittle selectors.
5. Keep assertions in spec files and use Playwright web-first assertions such as `toBeVisible`, `toHaveURL`, `toHaveAttribute`, and `toHaveValue`.
6. Use the configured `baseURL` and relative navigation where possible. Never add fixed sleeps such as `waitForTimeout` or use `networkidle` as a readiness workaround.
7. Keep actions on the live site read-only except for harmless in-page interactions explicitly included in the approved plan.
8. Do not copy generic examples that conflict with repository conventions. Organize cases according to the project's feature-spec and POM structure.

## 4. Validate once

1. Run only the working spec file once after implementation, normally with the Chromium project. This checks all tests in that file, not every spec in the project or feature folder.
2. If all tests pass, report the result and stop.
3. If any tests fail, preserve the complete failure output and stop running tests. The separate `test-healing` skill owns the single permitted repair and retry.
4. Do not debug by launching additional Playwright test runs from this skill. Do not modify tests to hide a failure.

## 5. Report

Summarize:

- Files created or changed.
- Approved case IDs implemented.
- Exact validation command(s) and pass/fail counts.
- Application defects exposed by tests, separated from test-code problems.
- Browsers, viewports, and flows not run or not verified.
- Confirmation that excluded live-site actions were not performed.
