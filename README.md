# MakeAPost Playwright Tests

End-to-end test suite for [makeapost.site](https://makeapost.site), built with Playwright and AI-assisted testing.

> **Status:** Work in progress. Project setup is complete and test scenarios are next.

## Tech Stack
- Playwright Test (JavaScript)
- Playwright CLI
- GitHub Copilot

## Getting Started
Requires Node.js 20 or newer.

```bash
git clone https://github.com/Code-By-Adarsh/makeapost-playwright-tests.git
cd makeapost-playwright-tests
npm ci
npx playwright install
```

## Running Tests
```bash
npx playwright test                      # all browsers
npx playwright test --project=chromium   # Chromium only
npx playwright test --ui                 # UI mode
npx playwright show-report               # open the HTML report
```

## Roadmap
- [x] Project setup
- [ ] Test plan
- [ ] Smoke tests
- [ ] Page Object Model
- [ ] Negative and edge cases
- [ ] CI with GitHub Actions

## Note
Tests run against the live site from the outside. The application source code is not part of this repository.