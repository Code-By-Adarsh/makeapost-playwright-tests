---
name: test-healing
description: Diagnose a failed or flaky Playwright run from evidence, make at most one repair batch, rerun the same spec file once, then report what remains. Use after a Playwright test run has failed, or when the user asks to heal, fix or debug failing tests.
---

# One-Retry Playwright Test Healing

Planning belongs to `test-planning`; writing approved cases belongs to `test-implementation`.

## 1. Run limit

1. One initial run plus one retry of the same working spec file. Never the whole suite.
2. If a relevant initial result exists for the current code, use it. Otherwise run the spec once.
3. No other `playwright test` runs, including `--debug`, `--ui`, `--last-failed` or single-test runs.
4. After the retry, stop unless the user asks for more.

## 2. Save the evidence

1. Keep the full output of the initial run.
2. Playwright clears its output folder on the next run, so copy `test-results/` (traces, screenshots, error context) to a new temporary folder before the retry.
3. If you start the initial run, add `--trace=retain-on-failure`. Do not change the config for this.

## 3. Diagnose before editing

1. Read the approved plan, the failing specs, page objects, fixtures, full error and saved artifacts.
2. Group failures that share one root cause.
3. If needed, inspect the page with the `playwright-cli` skill, doing only safe actions the case allows. Check that each failing locator matches exactly one element and compare the real state with the expected one.
4. Classify each failure, with evidence:
   - **Test code:** wrong locator, assertion, setup or missing `await`.
   - **App bug:** the app differs from the approved expected result.
   - **Outdated plan:** the app seems changed on purpose.
   - **Environment:** network, browser install, service downtime.
   - **Flaky:** passes and fails with the same code. Find the cause: shared state, race or animation.
   - **Unclear:** evidence is not enough.

## 4. One repair batch

1. Fix only proven test-code problems, at the root: a shared locator is fixed once in its page object.
2. Never make a test pass by weakening or deleting an assertion, adding `skip`, `fixme`, `force: true`, `waitForTimeout`, retries or longer timeouts, using `.first()` to hide duplicates, or catching errors.
3. Keep case IDs, coverage and expected results. For an app bug or outdated plan, leave the test as it is and ask the user.
4. Do not change config, CI, dependencies or unrelated files without approval.
5. Review the diff before the retry: every change must trace to a diagnosed failure.
6. Do not perform login, payment, publishing, submission or deletion without the user's approval. Do not print secrets or login state.

## 5. Retry once

1. Rerun the whole spec with the same project and flags as the initial run.
2. If nothing was safe to repair, the retry may run unchanged to check that the failure reproduces.
3. Whatever the result, do not edit or run again.

## 6. Report

1. Initial and retry commands with pass, fail and flaky counts.
2. A table: case ID, error in one line, cause type, evidence, fix made, retry result.
3. For each app bug: steps to reproduce, expected, actual, severity.
4. For anything unresolved: the next step and a question for the user if a decision is needed.
5. Files changed, and browsers or cases not verified.