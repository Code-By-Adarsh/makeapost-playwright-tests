import { test as base, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing-page.page.js';

export const test = base.extend({
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect };
