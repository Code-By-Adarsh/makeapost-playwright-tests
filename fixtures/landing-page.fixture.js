import { test as base, expect } from '@playwright/test';
import { LandingPage } from '../pages/landing-page.page.js';

export const test = base.extend({
  browserEvents: async ({ page }, use) => {
    const events = {
      consoleErrors: [],
      pageErrors: [],
      failedRequests: [],
    };

    page.on('console', (message) => {
      if (message.type() === 'error') {
        events.consoleErrors.push(message.type());
      }
    });
    page.on('pageerror', (error) => events.pageErrors.push(error.name));
    page.on('requestfailed', (request) => {
      const requestUrl = new URL(request.url());
      events.failedRequests.push(`${request.method()} ${requestUrl.origin}${requestUrl.pathname}`);
    });

    await use(events);
  },
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect };
