import { test, expect } from '../../fixtures/landing-page.fixture.js';

test.beforeEach(async ({ landingPage }) => {
  await landingPage.goto();
});

test('LP-TC-01: landing page opens while logged out', async ({ page, landingPage }) => {
  await expect(page).toHaveTitle(/MakeAPost — Screenshot Beautifier/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign In with Google' })).toBeVisible();
});

test('LP-TC-02: desktop landing page content fits the viewport', async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await landingPage.goto();

  await expect(page.getByRole('navigation', { name: 'Landing sections' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Start Free. Upgrade When You Scale.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Frequently Asked Questions' })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(1440);
});

test('LP-TC-03: mobile landing page content fits the viewport', async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  await expect(landingPage.mobileMenuButton()).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(390);
});

test('LP-TC-06: header links reach their sections and the logo returns home', async ({ page, landingPage }) => {
  const destinations = [
    ['The Problem', 'problem'],
    ['Studio & AI', 'features'],
    ['Pricing', 'pricing'],
    ['Privacy', 'privacy-architecture'],
    ['FAQ', 'faq'],
  ];

  for (const [name, id] of destinations) {
    const link = page.getByRole('navigation', { name: 'Landing sections' })
      .getByRole('link', { name, exact: true });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(landingPage.section(id)).toBeVisible();
  }

  await landingPage.header.getByRole('link', { name: /MakeAPost Logo MakeAPost/ }).click();
  await expect(page).toHaveURL('https://makeapost.site/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('LP-TC-07: mobile menu opens, navigates and closes', async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  const menuButton = landingPage.mobileMenuButton();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');

  for (const name of ['The Problem', 'Studio & AI', 'Pricing', 'Privacy', 'FAQ']) {
    await expect(page.getByRole('link', { name, exact: true })).toBeVisible();
  }

  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('link', { name: 'The Problem', exact: true }).click();
  await expect(page).toHaveURL(/#problem$/);
});

test('LP-TC-08: mobile menu works with the keyboard', async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  const menuButton = landingPage.mobileMenuButton();
  for (let index = 0; index < 12; index += 1) {
    if (await menuButton.evaluate((element) => element === document.activeElement)) {
      break;
    }
    await page.keyboard.press('Tab');
  }

  await expect(menuButton).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'The Problem', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#problem$/);
});

test('LP-TC-09: GET50 button copies the offer code', async ({ page, context, landingPage }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], {
    origin: new URL(page.url()).origin,
  });

  await landingPage.studioButton('GET50').click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe('GET50');
});

test('LP-TC-10: Claim 50% Off moves to pricing', async ({ page, landingPage }) => {
  await landingPage.sectionLink('Claim 50% Off').click();

  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.getByRole('heading', { name: 'Start Free. Upgrade When You Scale.' })).toBeVisible();
});

test('LP-TC-11: studio links show the logged-out editor gate and return home', async ({ page, landingPage }) => {
  const studioLinks = [
    landingPage.editorLink('Launch Studio Free'),
    landingPage.editorLink('Open Studio Free — No Card Needed').first(),
    landingPage.editorLink('Switch to the 1-Tab Flow'),
    landingPage.editorLink('Open Full Studio'),
  ];

  for (const link of studioLinks) {
    await link.click();
    await expect(page).toHaveURL(/\/editor$/);
    await expect(landingPage.editorGateHeading()).toBeVisible();
    await expect(page.getByText('5 image edits/day', { exact: false })).toBeVisible();
    await expect(page.getByText('1 AI post per platform/day', { exact: false })).toBeVisible();
    await expect(landingPage.backToHomeLink()).toBeVisible();

    await landingPage.backToHomeLink().click();
    await expect(page).toHaveURL('https://makeapost.site/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('LP-TC-12: See Before & After reaches the comparison example', async ({ page, landingPage }) => {
  await landingPage.sectionLink('See Before & After').click();

  await expect(page).toHaveURL(/#before-after$/);
  await expect(page.getByText('BEFORE: RAW UNEDITED SCREENSHOT')).toBeVisible();
  await expect(page.getByText('AFTER: MAKEAPOST 1-TAB OUTPUT')).toBeVisible();
});

test('LP-TC-13: product demo video is present and does not break the page', async ({ page, landingPage }) => {
  const video = landingPage.video();

  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await landingPage.goto();
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute('controls', '');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('LP-TC-15: Undo and Redo start disabled', async ({ landingPage }) => {
  await expect(landingPage.studioButton('Undo')).toBeDisabled();
  await expect(landingPage.studioButton('Redo')).toBeDisabled();
});

test('LP-TC-16: Reset restores the studio demo settings', async ({ page, landingPage }) => {
  const initialCanvasSize = await landingPage.canvas().evaluate((canvas) => ({
    width: canvas.width,
    height: canvas.height,
  }));

  await landingPage.studioButton('9:16').click();
  await landingPage.studioButton('Neobrutal').click();
  await landingPage.slider(0).press('End');
  await landingPage.slider(1).press('End');
  await landingPage.slider(2).press('End');
  await landingPage.studioButton('Blur').click();
  await landingPage.studioButton('Sunset').click();
  await landingPage.studioButton('Reset').click();

  await expect(landingPage.slider(0)).toHaveValue('40');
  await expect(landingPage.slider(1)).toHaveValue('14');
  await expect(landingPage.slider(2)).toHaveValue('24');
  await expect.poll(() => landingPage.canvas().evaluate((canvas) => ({
    width: canvas.width,
    height: canvas.height,
  }))).toEqual(initialCanvasSize);
});

test('LP-TC-17: mobile canvas and controls layout buttons remain usable', async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  await landingPage.studioButton('30% Studio Controls').click();
  await expect(page.getByRole('complementary')).toBeVisible();
  await landingPage.studioButton('70% Canvas').click();
  await expect(landingPage.canvas()).toBeVisible();
  await landingPage.studioButton('30% Studio Controls').click();
  await expect(page.getByRole('complementary')).toBeVisible();
});

test('LP-TC-18: Editor and AI Mode tabs switch the demo view', async ({ page, landingPage }) => {
  await landingPage.studioButton('2. AI Mode').click();
  await expect(page.getByText('Target Platform', { exact: true })).toBeVisible();
  await expect(page.getByText('DEMO • FIXED COPY', { exact: true })).toBeVisible();
  await expect(landingPage.studioButton('Generate Demo Post')).toBeVisible();

  await landingPage.studioButton('1. Editor').click();
  await expect(page.getByText('1. Aspect Ratio', { exact: true })).toBeVisible();
});

test('LP-TC-19: aspect ratio choices update the preview', async ({ landingPage }) => {
  const expectedRatios = [
    ['16:9', 16 / 9],
    ['1:1', 1],
    ['4:5', 4 / 5],
    ['9:16', 9 / 16],
  ];

  for (const [label, ratio] of expectedRatios) {
    await landingPage.studioButton(label).click();
    const actualRatio = await landingPage.canvas().evaluate((canvas) => canvas.width / canvas.height);
    expect(actualRatio).toBeCloseTo(ratio, 1);
  }

  await landingPage.studioButton('auto').click();
  await expect(landingPage.canvas()).toBeVisible();
});

test('LP-TC-20: frame style choices can be selected', async ({ landingPage }) => {
  for (const label of ['None', 'macOS', 'Neobrutal']) {
    const button = landingPage.studioButton(label);
    await button.click();
    await expect(button).toBeVisible();
    await expect.poll(() => button.evaluate((element) =>
      getComputedStyle(element).boxShadow !== 'none')).toBe(true);
  }
});

test('LP-TC-21: sliders use the documented ranges and support keyboard input', async ({ landingPage }) => {
  const expectedRanges = [
    { min: '0', max: '120', initial: '40' },
    { min: '0', max: '32', initial: '14' },
    { min: '0', max: '60', initial: '24' },
  ];

  for (const [index, range] of expectedRanges.entries()) {
    const slider = landingPage.slider(index);
    await expect(slider).toHaveAttribute('min', range.min);
    await expect(slider).toHaveAttribute('max', range.max);

    await slider.press('Home');
    await expect(slider).toHaveValue(range.min);
    await slider.press('End');
    await expect(slider).toHaveValue(range.max);
    await slider.fill(range.initial);
    await expect(slider).toHaveValue(range.initial);
  }
});

test('LP-TC-22: annotation tools update the selected tool label', async ({ page, landingPage }) => {
  for (const label of ['Pointer', 'Box', 'Arrow', 'Text', 'Blur']) {
    await landingPage.studioButton(label).click();
    await expect(page.getByText(`${label}:`, { exact: true })).toBeVisible();
  }
});

test('LP-TC-24: studio backgrounds can be selected repeatedly', async ({ landingPage }) => {
  for (const label of ['Sunset', 'Cyber', 'Aurora', 'Obsidian', 'Pure White', 'Sunset']) {
    const button = landingPage.studioButton(label);
    await button.click();
    await expect(button).toBeVisible();
  }
});

test('LP-TC-25: pricing cards and comparison table are readable on desktop and mobile', async ({ page, landingPage }) => {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await landingPage.goto();

    await expect(page.getByText('$0/month', { exact: true })).toBeVisible();
    await expect(page.getByText('$7/month', { exact: true })).toBeVisible();
    await expect(page.getByText('$15/month', { exact: true })).toBeVisible();

    const table = page.getByRole('table');
    await expect(table).toBeVisible();
    await expect(table.getByRole('columnheader', { name: 'Feature' })).toBeVisible();

    if (width === 390) {
      const overflow = await table.evaluate((element) => {
        const container = element.parentElement;
        return {
          tableWidth: element.scrollWidth,
          containerWidth: container.clientWidth,
          overflowX: getComputedStyle(container).overflowX,
        };
      });
      expect(overflow.tableWidth).toBeGreaterThan(overflow.containerWidth);
      expect(['auto', 'scroll']).toContain(overflow.overflowX);
    }
  }
});

test('LP-TC-26: pricing actions are visible but not activated', async ({ page, landingPage }) => {
  await expect(page.getByRole('button', { name: 'Start Free with Google' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Upgrade for Powerful Experience — \$7\/mo/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /Upgrade for Powerful Experience — \$15\/mo/ })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
});

test('LP-TC-27: GET50 discount details are consistent', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'GET50', exact: true })).toBeVisible();
  await expect(page.getByText('50% OFF Pro & Advanced Plans — Use Code:', { exact: true })).toBeVisible();
  await expect(page.getByText(/Get 50% OFF Pro \(\$3\.50\/mo\) or Advanced \(\$7\.50\/mo\)/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'COPY CODE: GET50' })).toBeVisible();
});

test('LP-TC-28: Privacy Policy link opens the policy page', async ({ page, landingPage }) => {
  await landingPage.sectionLink('Read Full Privacy Policy').click();

  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('https://makeapost.site/');
});

test('LP-TC-29: landing page explains what data is and is not stored', async ({ page }) => {
  await expect(page.getByText('WHAT WE NEVER STORE', { exact: true })).toBeVisible();
  await expect(page.getByText('WHAT MINIMAL DATA WE STORE', { exact: true })).toBeVisible();
  await expect(page.getByText('Zero uploaded screenshots', { exact: false })).toBeVisible();
  await expect(page.getByText('Google OAuth identity', { exact: false })).toBeVisible();
});

test('LP-TC-30: FAQ answers open one at a time and can be closed', async ({ page, landingPage }) => {
  const questions = [
    'Do you store my private screenshots, client messages, or generated posts?',
    'How does the Free Plan work, and what are the daily limits on Pro and Advanced?',
    'Can I test the Studio and AI Post Mode without spending my daily credits?',
    'How does 1-click posting work without connecting my X, LinkedIn, or Reddit account?',
    'Can I hide the MakeAPost watermark or use my own brand handle?',
    'How can I hide API keys, emails, or sensitive metrics in my screenshots?',
    'How do billing, upgrades, and refunds/cancellations work?',
  ];

  const firstQuestion = landingPage.faqQuestion(questions[0]);
  await expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText(/Never\. All canvas framing/)).toBeVisible();

  for (const question of questions.slice(1)) {
    const current = landingPage.faqQuestion(question);
    await current.click();
    await expect(current).toHaveAttribute('aria-expanded', 'true');
    for (const other of questions.filter((item) => item !== question)) {
      await expect(landingPage.faqQuestion(other)).toHaveAttribute('aria-expanded', 'false');
    }
  }

  await firstQuestion.click();
  await expect(firstQuestion).toHaveAttribute('aria-expanded', 'true');
  await firstQuestion.click();
  await expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
});

test('LP-TC-31: FAQ questions can be opened with the keyboard', async ({ page, landingPage }) => {
  const question = landingPage.faqQuestion(
    'How does the Free Plan work, and what are the daily limits on Pro and Advanced?',
  );

  await question.focus();
  await page.keyboard.press('Enter');
  await expect(question).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(question).toHaveAttribute('aria-expanded', 'false');
});

test('LP-TC-32: final studio link shows the logged-out editor gate', async ({ page, landingPage }) => {
  const links = landingPage.editorLink('Open Studio Free — No Card Needed');
  await links.last().click();

  await expect(page).toHaveURL(/\/editor$/);
  await expect(landingPage.editorGateHeading()).toBeVisible();
  await expect(page.getByText('5 image edits/day', { exact: false })).toBeVisible();
  await expect(landingPage.backToHomeLink()).toBeVisible();
  await landingPage.backToHomeLink().click();
  await expect(page).toHaveURL('https://makeapost.site/');
});

test('LP-TC-33: internal footer links open their matching MakeAPost destinations', async ({ page, landingPage }) => {
  test.setTimeout(120_000);

  const links = [
    ['MakeAPost Logo MakeAPost', '/'],
    ['Studio Editor', '/editor'],
    ['Pricing Plans', '/#pricing'],
    ['Creator Blog (100)', '/blog'],
    ['Account & Settings', '/settings'],
    ['Home', '/'],
    ['vs Shots.so', '/alternatives/shots-so'],
    ['vs Carbon', '/alternatives/carbon'],
    ['vs Ray.so', '/alternatives/ray-so'],
    ['vs Canva', '/alternatives/canva'],
    ['vs Typefully & Buffer', '/alternatives/buffer-typefully'],
    ['About MakeAPost', '/about'],
    ['Founder', '/founder'],
    ['Contact & Support', '/contact'],
    ['Privacy Policy', '/privacy'],
    ['Terms of Service', '/terms'],
    ['No-Refund & Billing', '/refund'],
    ['Data Deletion', '/contact'],
  ];

  for (const [name, href] of links) {
    const link = landingPage.footerLink(name);
    const actualHref = await link.getAttribute('href');
    const destination = new URL(actualHref, page.url());
    const expectedDestination = new URL(href, page.url());
    expect(destination.pathname + destination.hash).toBe(expectedDestination.pathname + expectedDestination.hash);
    await link.click();

    if (expectedDestination.pathname === '/' && !expectedDestination.hash) {
      await expect(page).toHaveURL('https://makeapost.site/');
      continue;
    }

    await expect(page).toHaveURL(expectedDestination.toString());

    if (href === '/editor') {
      await expect(landingPage.editorGateHeading()).toBeVisible();
    } else if (href === '/settings') {
      await expect(page.getByRole('heading', { name: 'Sign In to Open Account & Settings' })).toBeVisible();
      await expect(landingPage.backToHomeLink()).toBeVisible();
    }

    await page.goBack();
    await expect(page).toHaveURL('https://makeapost.site/');
  }
});

test('LP-TC-34: featured section title and description are visible', async ({ page, landingPage }) => {
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await landingPage.goto();
    await expect(page.getByText('FEATURED & RECOGNIZED ON', { exact: true })).toBeVisible();
    await expect(page.getByText(
      'Independently verified and listed across premier developer platforms and product launch directories.',
      { exact: true },
    )).toBeVisible();
  }
});

test('LP-TC-35: AI provider links point to their named providers', async ({ landingPage }) => {
  const providers = [
    ['ChatGPT', 'chatgpt.com'],
    ['Claude', 'claude.ai'],
    ['Perplexity', 'perplexity.ai'],
    ['Gemini', 'gemini.google.com'],
    ['Copilot', 'copilot.microsoft.com'],
    ['Grok', 'x.com'],
    ['DeepSeek', 'chat.deepseek.com'],
  ];

  for (const [name, host] of providers) {
    const link = landingPage.footerLink(name);
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    expect(new URL(href).hostname).toContain(host);
  }
});

test('LP-TC-36: AI agent and crawler links return their public resources', async ({ page, landingPage }) => {
  const paths = [
    '/llms.txt',
    '/llms-full.txt',
    '/ai.txt',
    '/ai-snapshot.json',
    '/openapi.json',
    '/sitemap.xml',
    '/robots.txt',
  ];

  for (const path of paths) {
    const link = landingPage.footerLink(path);
    const destination = new URL(await link.getAttribute('href'), page.url());
    expect(destination.pathname).toBe(path);
    const response = await page.request.get(destination.toString(), { maxRetries: 2 });
    expect(response.ok(), `${path} should return a successful response`).toBe(true);
    const body = await response.text();
    expect(body.trim()).not.toBe('');
    expect(body).not.toMatch(/<html[\s>]/i);
  }
});

test('LP-TC-39: keyboard can move through the main page controls', async ({ page, landingPage }) => {
  await landingPage.goto();
  await page.keyboard.press('Tab');
  await expect(landingPage.header.getByRole('link', { name: /MakeAPost Logo MakeAPost/ })).toBeFocused();

  for (let index = 0; index < 35; index += 1) {
    await page.keyboard.press('Tab');
    const activeTag = await page.evaluate(() => document.activeElement?.tagName);
    expect(activeTag).not.toBe('BODY');
  }

  await expect(landingPage.footer).toBeVisible();
});

test('LP-TC-40: page structure and important controls expose accessible names', async ({ page, landingPage }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect.soft(page.getByRole('banner')).toBeVisible();
  await expect.soft(page.getByRole('main')).toHaveCount(1);
  await expect.soft(landingPage.footer).toBeVisible();

  for (let index = 0; index < 3; index += 1) {
    await expect.soft(landingPage.slider(index)).toHaveAccessibleName(/.+/);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await expect.soft(landingPage.mobileMenuButton()).toHaveAccessibleName('Toggle navigation menu');
});

test('LP-TC-43: anchor navigation survives refresh and browser history', async ({ page, landingPage }) => {
  await landingPage.sectionLink('The Problem').click();
  await expect(page).toHaveURL(/#problem$/);
  await page.reload();
  await expect(page).toHaveURL(/#problem$/);

  await page.goBack();
  await expect(page).toHaveURL('https://makeapost.site/');
  await page.goForward();
  await expect(page).toHaveURL(/#problem$/);
});

test('LP-TC-44: landing page stays usable when its demo video is unavailable', async ({ page, landingPage }) => {
  await page.route('**/Demo.mp4', (route) => route.abort());
  await page.reload();

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.video()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Landing sections' })).toBeVisible();
});

test('LP-TC-45: page use does not produce browser errors', async ({ page, landingPage }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });

  await landingPage.goto();
  await landingPage.faqQuestion(
    'Can I test the Studio and AI Post Mode without spending my daily credits?',
  ).click();
  await landingPage.studioButton('Reset').click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});
