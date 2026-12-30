---
name: test-implementation
description: Implement user-approved test cases as maintainable Playwright Test code with a JavaScript Page Object Model, after verifying each flow in a real browser, then run the focused spec once and report. Use whenever the user asks to write, add or revise Playwright test code for an approved plan.
---

# Approved Playwright Test Implementation

The approved plan comes from the `test-planning` skill. If source code is not available, treat the application as a black box.

## 1. Confirm approval and scope

1. Read the approved plan. Its case IDs, expected results, priorities and exclusions are the source of truth.
2. If there is no approved plan, a case still says **NEEDS REVIEW**, or an expected result is unclear, ask the user. Never invent expected behavior.
3. Do not sign in, create an account, pay, publish, submit, send or delete anything without the user's explicit approval for that action. Do not read or print secrets or login state.

## 2. Inspect the project

1. Read `playwright.config.js`, `package.json`, repository instructions, and existing page objects, fixtures and specs.
2. Reuse what exists and follow its conventions. Preserve user changes. Ask before changing configuration, CI or dependencies.

## 3. Verify in a real browser first

Use the `playwright-cli` skill. Do not write locators from memory or from the plan text alone.

1. Perform the steps of every approved case at its viewport.
2. For each element, find its role and accessible name and confirm the locator matches exactly one element.
3. Note the state before and after each action, so the assertion proves a real change.
4. Note loading, animation and redirect behavior to choose the right web-first assertion.
5. If the page differs from the plan, do not change the expected result. Tell the user whether it looks like an app bug or an outdated plan.

## 4. Write the code

- `pages/`: locators and reusable actions. No test assertions.
- `tests/<feature>/`: specs with assertions.
- `fixtures/`: page objects and shared setup.
- `test-data/`: safe reusable data.

1. Use JavaScript and `@playwright/test`. One test per case, with the ID in the title. Use `test.step` for long flows and tags such as `@p0` for priority.
2. Each test sets up its own state, runs alone and in any order.
3. Locators: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, then `getByTestId`. Use CSS only when nothing else works and explain why. No XPath.
4. Assert what the user sees change, not only that a click happened. Cover every expected result in the case.
5. Use web-first assertions. No `waitForTimeout` and no `networkidle`.
6. Turn repeated checks into a data-driven loop with a clear title for each item.
7. Attach console, page error and request listeners before navigation.
8. For external links, assert the `href`; do not depend on third-party sites.
9. Set permissions and viewport inside the test or describe block that needs them.
10. Use relative URLs with the configured `baseURL`.

## 5. Review before running

1. Every approved case has a test, or a stated reason why it cannot be automated.
2. No test can pass without checking its expected result.
3. No `test.only`, `skip`, `fixme`, `force: true`, `if` logic that hides a check, or `.first()` / `.nth()` used only to silence a duplicate match.
4. No missing `await`.
5. Run `npx playwright test <spec> --list` to confirm the spec loads and titles are correct.

## 6. Run once

1. Run only the working spec, once, normally on Chromium: `npx playwright test <spec> --project=chromium --trace=retain-on-failure`. The trace gives `test-healing` evidence without changing the config.
2. Do not edit and rerun from this skill. If anything fails or is flaky, keep the full output. The `test-healing` skill owns the single repair and retry.
3. Never weaken an assertion to make a test pass. A test that fails because of a real app bug should stay failing.

## 7. Report

1. A table: case ID, test file, result (passed, failed, flaky, not automated).
2. Exact commands and counts.
3. Each failure marked as app bug, test problem or environment problem, with evidence.
4. Files created or changed.
5. Browsers, viewports and flows not verified, and confirmation that excluded actions were not performed.