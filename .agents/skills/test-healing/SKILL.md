---
name: test-healing
description: Diagnose a failed Playwright test run, make at most one evidence-based repair attempt, rerun the same working spec file once, then report unresolved failures and recommendations.
---

# One-Retry Playwright Test Healing

Use this skill only after a Playwright test run has failed, or when the user explicitly asks to heal failing tests. Test planning belongs to `test-planning`; writing approved test cases belongs to `test-implementation`.

## 1. Enforce the run limit

The recovery limit is **one initial run of the working spec file plus one retry of that same file**:

1. Use the initial failure output if it is available and applies to the current code. Do not rerun tests just to rediscover the same failure.
2. If no relevant initial result exists, run the complete working spec file once. Do not run the full feature folder or project suite.
3. Diagnose all failures from that run as one repair pass. Do not launch test runs while diagnosing.
4. Make at most one coherent, evidence-based repair batch.
5. Rerun every test in the same working spec file once, including tests that passed initially. Do not rerun other spec files. This is the sole retry.
6. Stop after that retry regardless of its result. Do not make another change or run more tests unless the user asks.

## 2. Diagnose without repeated test runs

1. Read the approved plan, failed test source, complete initial output, and any trace, screenshot, or error-context artifacts already produced.
2. Classify each failure as a likely test-code defect, application behavior defect, environment/network issue, or unclear expectation.
3. If needed, use the `playwright-cli` skill for a focused read-only browser inspection. Do not launch another `playwright test` command or use `--debug=cli` to replay the failed test before the repair; that would consume the retry budget.
4. Do not interact with live authentication, payment, posting, form submission, or deletion flows unless the user approved that specific action.
5. If the evidence is insufficient or intended behavior is unclear, do not guess. Report the uncertainty and ask the user rather than making a speculative change.

## 3. Make one safe repair attempt

1. Fix only a demonstrated test implementation problem, such as an incorrect locator, an invalid assertion, or setup that does not match the approved preconditions.
2. Preserve the approved test case ID, behavior, and coverage. Never weaken, skip, delete, or rewrite a valid assertion merely to make the test pass.
3. If the failure indicates an application defect, do not edit the assertion to match the defect. Keep the test intact and use the one retry to check whether the observed failure is reproducible.
4. Do not alter the plan's expected behavior unless the user confirms that it should change.
5. Do not change configuration, CI, dependencies, or unrelated code without approval.

## 4. Use the sole retry, then stop

1. After the repair attempt, run the complete working spec file once. Do not narrow the retry to only failed cases or expand it to other spec files.
2. If the retry passes, report the original failure, the repair made, and the retry result.
3. If the retry fails, stop. Do not make a second repair or launch another test run.
4. If no safe code repair was appropriate, the single retry may repeat the failed selection unchanged to confirm the finding; then stop.

## 5. Report actionable findings

Include:

- The initial command and result, and the one-retry command and result.
- Which case IDs failed and their concise error evidence.
- Whether each failure appears to be in the test, the application, the environment, or remains unclear.
- The single repair made, or why no safe repair was appropriate.
- A practical next step for the user to investigate or debug manually.
- Any browsers, cases, or behavior not covered by the initial run and retry.
