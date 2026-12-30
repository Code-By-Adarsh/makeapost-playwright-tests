import { test, expect } from '../../fixtures/landing-page.fixture.js';

const ROOT_URL = 'https://makeapost.site/';
const FAQ_QUESTIONS = [
  'Do you store my private screenshots, client messages, or generated posts?',
  'How does the Free Plan work, and what are the daily limits on Pro and Advanced?',
  'Can I test the Studio and AI Post Mode without spending my daily credits?',
  'How does 1-click posting work without connecting my X, LinkedIn, or Reddit account?',
  'Can I hide the MakeAPost watermark or use my own brand handle?',
  'How can I hide API keys, emails, or sensitive metrics in my screenshots?',
  'How do billing, upgrades, and refunds/cancellations work?',
];

const FOOTER_LINKS = [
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
];

const AI_PROVIDERS = [
  ['ChatGPT', 'chatgpt.com'],
  ['Claude', 'claude.ai'],
  ['Perplexity', 'www.perplexity.ai'],
  ['Gemini', 'gemini.google.com'],
  ['Copilot', 'copilot.microsoft.com'],
  ['Grok', 'x.com'],
  ['DeepSeek', 'chat.deepseek.com'],
];

const PUBLIC_RESOURCES = [
  '/llms.txt',
  '/llms-full.txt',
  '/ai.txt',
  '/ai-snapshot.json',
  '/openapi.json',
  '/sitemap.xml',
  '/robots.txt',
];

test.beforeEach(async ({ landingPage, browserEvents }) => {
  void browserEvents;
  await landingPage.goto();
});

test('LP-TC-01 — open the landing page as a guest', { tag: '@p0' }, async ({ page, landingPage }) => {
  await expect(page).toHaveTitle('MakeAPost — Screenshot Beautifier & AI Social Post Generator');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign In with Google', exact: true })).toBeVisible();
});

test('LP-TC-02 — check the desktop layout', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await landingPage.goto();

  await expect(landingPage.navigation).toBeVisible();
  for (const heading of [
    'Turn Raw Screenshots Into Viral Social Posts in 10 Seconds.',
    'Old 4-Tab Chaos vs. MakeAPost 1-Tab Flow',
    'Interactive Studio & Multi-Platform Preview',
    'Start Free. Upgrade When You Scale.',
    'Strict Data Minimalism. Honest by Design.',
    'Frequently Asked Questions',
    'Ready to Turn Your Next Screenshot Into a Post?',
  ]) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
  await expect(landingPage.footer).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(1440);
});

test('LP-TC-03 — check the mobile layout', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  await expect(landingPage.mobileMenuButton()).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.footer).toBeVisible();
  await expect(landingPage.studioButton('70% Canvas')).toBeVisible();
  await expect(landingPage.studioButton('30% Studio Controls')).toBeVisible();

  const table = page.getByRole('table');
  await table.scrollIntoViewIfNeeded();
  const tableBox = await table.boundingBox();
  await page.mouse.move(tableBox.x + 120, tableBox.y + 40);
  await page.mouse.wheel(240, 0);
  await expect.poll(() => table.evaluate((element) => element.parentElement.scrollLeft))
    .toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(390);
});

test('LP-TC-04 — use the header links and logo', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await landingPage.goto();

  const destinations = [
    ['The Problem', 'problem'],
    ['Studio & AI', 'features'],
    ['Pricing', 'pricing'],
    ['Privacy', 'privacy-architecture'],
    ['FAQ', 'faq'],
  ];

  for (const [name, id] of destinations) {
    const link = landingPage.sectionLink(name);
    await expect(link).toHaveCount(1);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(landingPage.section(id)).toBeVisible();
  }

  await expect(landingPage.headerLogo()).toHaveCount(1);
  await landingPage.headerLogo().click();
  await expect(page).toHaveURL(ROOT_URL);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('LP-TC-05 — open, use and close the mobile menu', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  const menuButton = landingPage.mobileMenuButton();
  await expect(menuButton).toHaveCount(1);
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');

  for (const name of ['The Problem', 'Studio & AI', 'Pricing', 'Privacy', 'FAQ']) {
    const link = page.getByRole('link', { name, exact: true });
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
  }

  await page.getByRole('link', { name: 'Pricing', exact: true }).click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

  await landingPage.headerLogo().click();
  await expect(page).toHaveURL(ROOT_URL);
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
  await menuButton.click();
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
});

test('LP-TC-06 — use the mobile menu with a keyboard', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  const menuButton = landingPage.mobileMenuButton();
  for (let index = 0; index < 20; index += 1) {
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

  await landingPage.headerLogo().click();
  await expect(page).toHaveURL(ROOT_URL);
  for (let index = 0; index < 20; index += 1) {
    if (await menuButton.evaluate((element) => element === document.activeElement)) {
      break;
    }
    await page.keyboard.press('Tab');
  }
  await expect(menuButton).toBeFocused();
  await page.keyboard.press('Space');
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
});

test('LP-TC-07 — copy the GET50 code', { tag: '@p1' }, async ({ browser, context, page, landingPage }) => {
  const origin = new URL(page.url()).origin;
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });

  await expect(landingPage.studioButton('GET50')).toHaveCount(1);
  await landingPage.studioButton('GET50').click();
  await expect(page.getByText('COPIED!', { exact: true })).toBeVisible();
  await page.evaluate(() => {
    const field = document.createElement('textarea');
    field.setAttribute('aria-label', 'Temporary clipboard check');
    field.style.position = 'fixed';
    field.style.left = '0';
    field.style.top = '0';
    document.body.append(field);
  });
  const temporaryField = page.getByRole('textbox', { name: 'Temporary clipboard check', exact: true });
  await temporaryField.focus();
  await page.keyboard.press('Control+V');
  await expect(temporaryField).toHaveValue('GET50');

  await landingPage.studioButton('COPY CODE: GET50').click();
  await expect(page.getByText('COPIED GET50!', { exact: true })).toBeVisible();

  const deniedContext = await browser.newContext({
    baseURL: 'https://makeapost.site',
    permissions: ['clipboard-read'],
    viewport: { width: 1440, height: 900 },
  });
  try {
    const deniedPage = await deniedContext.newPage();
    await deniedPage.goto('/');
    const writePermission = await deniedPage.evaluate(() =>
      navigator.permissions.query({ name: 'clipboard-write' }).then((permission) => permission.state));
    expect(writePermission).toBe('denied');
    await deniedPage.getByRole('button', { name: 'COPY CODE: GET50', exact: true }).click();
    await expect(deniedPage.getByText('COPIED GET50!', { exact: true })).toBeVisible();
  } finally {
    await deniedContext.close();
  }
});

test('LP-TC-08 — follow Claim 50% Off', { tag: '@p1' }, async ({ page }) => {
  const claimLink = page.getByRole('link', { name: 'Claim 50% Off', exact: true });
  await expect(claimLink).toHaveCount(1);
  await claimLink.click();

  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.getByRole('heading', { name: 'Start Free. Upgrade When You Scale.', exact: true }))
    .toBeVisible();
});

test('LP-TC-09 — follow the studio links to the guest editor gate', { tag: '@p0' }, async ({ page, landingPage }) => {
  const studioLinks = [
    ['Launch Studio Free', () => page.getByRole('banner').getByRole('link', { name: 'Launch Studio Free', exact: true })],
    ['Open Studio Free — No Card Needed', () => landingPage.heroStudioLink()],
    ['Switch to the 1-Tab Flow', () => page.getByRole('link', { name: 'Switch to the 1-Tab Flow', exact: true })],
    ['Open Full Studio', () => page.getByRole('link', { name: 'Open Full Studio', exact: true })],
  ];

  for (const [name, getLink] of studioLinks) {
    await test.step(`Follow ${name}`, async () => {
      const link = getLink();
      await expect(link).toHaveCount(1);
      await link.click();
      await expect(page).toHaveURL(new URL('/editor', ROOT_URL).toString());
      await expect(landingPage.editorGateMessage()).toBeVisible();
      await expect(landingPage.editorSignInPrompt()).toBeVisible();
      await expect(page.getByText(/5 image edits\/day/)).toBeVisible();
      await expect(page.getByText(/1 AI post per platform\/day/)).toBeVisible();
      await expect(page.getByText('Continue with Google', { exact: true })).toBeVisible();
      await expect(landingPage.backToHomeLink()).toBeVisible();

      await landingPage.backToHomeLink().click();
      await expect(page).toHaveURL(ROOT_URL);
    });
  }
});

test('LP-TC-10 — follow See Before & After', { tag: '@p1' }, async ({ page }) => {
  const link = page.getByRole('link', { name: 'See Before & After', exact: true });
  await expect(link).toHaveCount(1);
  await link.click();

  await expect(page).toHaveURL(/#before-after$/);
  await expect(page.getByText('BEFORE: RAW UNEDITED SCREENSHOT', { exact: true })).toBeVisible();
  await expect(page.getByText('AFTER: MAKEAPOST 1-TAB OUTPUT', { exact: true })).toBeVisible();
});

test('LP-TC-11 — check the demo video area', { tag: '@p1' }, async ({ page, landingPage }) => {
  for (const viewport of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: viewport[0], height: viewport[1] });
    await landingPage.goto();
    await expect(landingPage.video()).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (viewport[0] === 390) {
      await expect(landingPage.mobileMenuButton()).toBeVisible();
    } else {
      await expect(landingPage.navigation).toBeVisible();
    }
  }
});

test('LP-TC-12 — check the initial Undo and Redo state', { tag: '@p1' }, async ({ landingPage }) => {
  await expect(landingPage.studioButton('Undo')).toBeDisabled();
  await expect(landingPage.studioButton('Redo')).toBeDisabled();
});

test('LP-TC-13 — reset all Studio demo changes', { tag: '@p1' }, async ({ page, landingPage }) => {
  const canvas = landingPage.canvas();
  const initialSignature = await landingPage.canvasSignature();
  const initialDimensions = await canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }));
  const initialBackground = await landingPage.backgroundStatus();

  await test.step('Change the ratio, frame, background and slider', async () => {
    await landingPage.studioButton('9:16').click();
    await landingPage.studioButton('Neobrutal').click();
    await landingPage.slider(0).press('End');
    await landingPage.studioButton('Sunset').click();
  });

  await test.step('Add one local annotation and reset the demo', async () => {
    await landingPage.studioButton('Box').click();
    await canvas.scrollIntoViewIfNeeded();
    const bounds = await canvas.boundingBox();
    await page.mouse.move(bounds.x + 80, bounds.y + 80);
    await page.mouse.down();
    await page.mouse.move(bounds.x + 220, bounds.y + 220, { steps: 10 });
    await page.mouse.up();
    await expect(landingPage.annotationCounter()).toHaveText(/Annotations \(1\)/);
    await landingPage.studioButton('Reset').click();
  });

  await expect(landingPage.slider(0)).toHaveValue('40');
  await expect(landingPage.slider(1)).toHaveValue('14');
  await expect(landingPage.slider(2)).toHaveValue('24');
  await expect.poll(() => landingPage.backgroundStatus()).toContain('Cyber');
  await expect(landingPage.annotationCounter()).toHaveText(/Annotations \(0\)/);
  await expect(landingPage.studioButton('Undo')).toBeDisabled();
  await expect(landingPage.studioButton('Redo')).toBeDisabled();
  await expect.poll(() => canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }))).toEqual(initialDimensions);
  await expect.poll(() => landingPage.canvasSignature()).toBe(initialSignature);
  expect(initialBackground).toContain('Cyber');
});

test('LP-TC-14 — switch the mobile Studio layout', { tag: '@p1' }, async ({ page, landingPage }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await landingPage.goto();

  const canvas = landingPage.canvas();
  const controls = page.getByRole('complementary');
  await landingPage.studioButton('70% Canvas').click();
  await expect(canvas).toBeVisible();
  await expect(controls).toBeHidden();

  await landingPage.studioButton('30% Studio Controls').click();
  await expect(controls).toBeVisible();
  await expect(canvas).toBeHidden();
});

test('LP-TC-15 — switch Editor and AI Mode without generating a post', { tag: '@p1' }, async ({ page, landingPage }) => {
  await landingPage.studioButton('2. AI Mode').click();
  await expect(page.getByText('Target Platform', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'LinkedIn Icon LinkedIn', exact: true })).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Viral Hook', exact: true })).toHaveCount(1);

  const platform = page.getByRole('button', { name: 'LinkedIn Icon LinkedIn', exact: true });
  const tone = landingPage.studioButton('Viral Hook');
  await platform.click();
  await tone.click();
  await expect(platform).toHaveClass(/page_platformTabActive/);
  await expect(tone).toHaveClass(/page_miniChipActive/);
  await expect(landingPage.studioButton('Generate Demo Post')).toBeVisible();

  await landingPage.studioButton('1. Editor').click();
  await expect(page.getByText('1. Aspect Ratio', { exact: true })).toBeVisible();
});

test('LP-TC-16 — change every aspect ratio', { tag: '@p1' }, async ({ page, landingPage }) => {
  const canvas = landingPage.canvas();
  const originalDimensions = await canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }));
  const ratios = [
    ['16:9', 16 / 9],
    ['1:1', 1],
    ['4:5', 4 / 5],
    ['9:16', 9 / 16],
  ];

  for (const [name, expectedRatio] of ratios) {
    const button = landingPage.studioButton(name);
    await expect(button).toHaveCount(1);
    await button.click();
    const actualRatio = await canvas.evaluate((element) => element.width / element.height);
    expect(actualRatio).toBeCloseTo(expectedRatio, 1);
    const selectedColor = await button.evaluate((element) => getComputedStyle(element).backgroundColor);
    const otherRatio = landingPage.studioButton(name === 'auto' ? '16:9' : 'auto');
    const otherColor = await otherRatio.evaluate((element) => getComputedStyle(element).backgroundColor);
    expect(selectedColor).not.toBe(otherColor);
  }

  const autoButton = landingPage.studioButton('auto');
  await autoButton.click();
  const autoColor = await autoButton.evaluate((element) => getComputedStyle(element).backgroundColor);
  const inactiveRatioColor = await landingPage.studioButton('16:9')
    .evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(autoColor).not.toBe(inactiveRatioColor);
  await expect.poll(() => canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }))).toEqual(originalDimensions);
  await landingPage.studioButton('9:16').click();
  const portraitDimensions = await canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }));
  await landingPage.studioButton('9:16').click();
  await expect.poll(() => canvas.evaluate((element) => ({
    width: element.width,
    height: element.height,
  }))).toEqual(portraitDimensions);
});

test('LP-TC-17 — change each frame style', { tag: '@p1' }, async ({ landingPage }) => {
  const frameChoices = [
    ['None', 'Neobrutal'],
    ['macOS', 'Neobrutal'],
    ['Neobrutal', 'None'],
  ];

  for (const [name, alternate] of frameChoices) {
    await landingPage.studioButton(alternate).click();
    const before = await landingPage.canvasSignature();
    await landingPage.studioButton(name).click();
    await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);
  }
});

test('LP-TC-18 — move each Studio slider to its limits', { tag: '@p1' }, async ({ landingPage }) => {
  test.setTimeout(60_000);
  const ranges = [
    { name: 'Canvas Padding', min: 0, max: 120, initial: 40 },
    { name: 'Corner Radius', min: 0, max: 32, initial: 14 },
    { name: 'Drop Shadow', min: 0, max: 60, initial: 24 },
  ];

  for (const [index, range] of ranges.entries()) {
    const slider = landingPage.slider(index);
    await expect(slider).toHaveAttribute('min', String(range.min));
    await expect(slider).toHaveAttribute('max', String(range.max));
    await expect(landingPage.sliderLabel(range.name)).toBeVisible();
    await expect.soft(slider).toHaveAccessibleName(range.name, { timeout: 100 });

    let before = await landingPage.canvasSignature();
    await slider.press('Home');
    await expect(slider).toHaveValue(String(range.min));
    await expect.poll(() => landingPage.sliderDisplay(range.name)).toContain(`${range.min}px`);
    await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);

    before = await landingPage.canvasSignature();
    const midpoint = Math.floor((range.max - range.min) / 2);
    const pageStep = Math.max(1, Math.round((range.max - range.min) / 10));
    const pageSteps = Math.floor((midpoint - range.min) / pageStep);
    for (let step = 0; step < pageSteps; step += 1) {
      await slider.press('PageUp');
    }
    const currentValue = Number(await slider.inputValue());
    for (let step = currentValue; step < midpoint; step += 1) {
      await slider.press('ArrowRight');
    }
    await expect(slider).toHaveValue(String(midpoint));
    await expect.poll(() => landingPage.sliderDisplay(range.name)).toContain(`${midpoint}px`);
    await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);

    before = await landingPage.canvasSignature();
    await slider.press('End');
    await expect(slider).toHaveValue(String(range.max));
    await expect.poll(() => landingPage.sliderDisplay(range.name)).toContain(`${range.max}px`);
    await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);
  }
});

test('LP-TC-19 — select annotation tools and use Box with Undo and Redo', { tag: '@p1' }, async ({ page, landingPage }) => {
  for (const name of ['Pointer', 'Box', 'Arrow', 'Text', 'Blur']) {
    const tool = landingPage.studioButton(name);
    await tool.click();
    await expect(page.getByText(`${name}:`, { exact: true })).toBeVisible();
    const selectedColor = await tool.evaluate((element) => getComputedStyle(element).backgroundColor);
    const otherTool = landingPage.studioButton(name === 'Pointer' ? 'Box' : 'Pointer');
    const otherColor = await otherTool.evaluate((element) => getComputedStyle(element).backgroundColor);
    expect(selectedColor).not.toBe(otherColor);
  }

  await landingPage.studioButton('Box').click();
  const canvas = landingPage.canvas();
  const before = await landingPage.canvasSignature();
  await canvas.scrollIntoViewIfNeeded();
  const bounds = await canvas.boundingBox();
  await page.mouse.move(bounds.x + 80, bounds.y + 80);
  await page.mouse.down();
  await page.mouse.move(bounds.x + 220, bounds.y + 220, { steps: 10 });
  await page.mouse.up();
  await expect(landingPage.annotationCounter()).toHaveText(/Annotations \(1\)/);
  await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);
  await expect(landingPage.studioButton('Undo')).toBeEnabled();
  await expect(landingPage.studioButton('Redo')).toBeDisabled();

  await landingPage.studioButton('Undo').click();
  await expect(landingPage.annotationCounter()).toHaveText(/Annotations \(0\)/);
  await expect(landingPage.studioButton('Undo')).toBeDisabled();
  await expect(landingPage.studioButton('Redo')).toBeEnabled();

  await landingPage.studioButton('Redo').click();
  await expect(landingPage.annotationCounter()).toHaveText(/Annotations \(1\)/);
  await expect(landingPage.studioButton('Undo')).toBeEnabled();
  await expect(landingPage.studioButton('Redo')).toBeDisabled();
});

test('LP-TC-20 — select every Studio background', { tag: '@p1' }, async ({ landingPage }) => {
  const choices = [
    ['Sunset', 'Sunset'],
    ['Cyber', 'Cyber'],
    ['Aurora', 'Aurora'],
    ['Obsidian', '#09090B'],
    ['Pure White', '#FFFFFF'],
  ];

  for (const [name, displayedValue] of choices) {
    const before = await landingPage.canvasSignature();
    const button = landingPage.studioButton(name);
    await expect(button).toHaveCount(1);
    await button.click();
    await expect.poll(() => landingPage.backgroundStatus()).toContain(displayedValue);
    await expect(button).toHaveAttribute('style', /scale\(1\.05\)/);
    await expect.poll(() => landingPage.canvasSignature()).not.toBe(before);
  }

  const repeatedChoice = landingPage.studioButton('Pure White');
  const selectedSignature = await landingPage.canvasSignature();
  await repeatedChoice.click();
  await expect.poll(() => landingPage.canvasSignature()).toBe(selectedSignature);
});

test('LP-TC-21 — read plans and comparison table on desktop and mobile', { tag: '@p1' }, async ({ page, landingPage }) => {
  for (const viewport of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: viewport[0], height: viewport[1] });
    await landingPage.goto();

    await expect(page.getByText('$0/month', { exact: true })).toBeVisible();
    await expect(page.getByText('$7/month', { exact: true })).toBeVisible();
    await expect(page.getByText('$15/month', { exact: true })).toBeVisible();
    for (const planName of ['Free', 'Pro', 'Advanced']) {
      await expect(page.getByText(planName, { exact: true })).toBeVisible();
    }
    const table = page.getByRole('table');
    await expect(table).toBeVisible();
    for (const name of ['Feature', 'Free ($0/mo)', 'Pro ($7/mo)', 'Advanced ($15/mo)']) {
      await expect(table.getByRole('columnheader', { name, exact: true })).toBeVisible();
    }

    if (viewport[0] === 390) {
      await table.scrollIntoViewIfNeeded();
      const bounds = await table.boundingBox();
      await page.mouse.move(bounds.x + 120, bounds.y + 40);
      await page.mouse.wheel(240, 0);
      await expect.poll(() => table.evaluate((element) => element.parentElement.scrollLeft))
        .toBeGreaterThan(0);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(390);
    }
  }
});

test('LP-TC-22 — inspect plan buttons without starting sign-in or checkout', { tag: '@p1' }, async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Start Free with Google', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Upgrade for Powerful Experience — $7/mo', exact: true }))
    .toBeVisible();
  await expect(page.getByRole('button', { name: 'Upgrade for Powerful Experience — $15/mo', exact: true }))
    .toBeVisible();
});

test('LP-TC-23 — compare the offer details', { tag: '@p1' }, async ({ page }) => {
  await expect(page.getByRole('button', { name: 'GET50', exact: true })).toBeVisible();
  await expect(page.getByText('50% OFF Pro & Advanced Plans — Use Code:', { exact: true })).toBeVisible();
  await expect(page.getByText(/Get 50% OFF Pro \(\$3\.50\/mo\) or Advanced \(\$7\.50\/mo\)/))
    .toBeVisible();
  await expect(page.getByRole('button', { name: 'COPY CODE: GET50', exact: true })).toBeVisible();
});

test('LP-TC-24 — open the full Privacy Policy', { tag: '@p1' }, async ({ page }) => {
  await page.getByRole('link', { name: 'Read Full Privacy Policy', exact: true }).click();

  await expect(page).toHaveURL(new URL('/privacy', ROOT_URL).toString());
  await expect(page.getByRole('heading', { level: 1, name: /Privacy Policy/i })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(ROOT_URL);
});

test('LP-TC-25 — read the landing-page privacy statements', { tag: '@p1' }, async ({ page, landingPage }) => {
  for (const viewport of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: viewport[0], height: viewport[1] });
    await landingPage.goto();
    await expect(page.getByText('WHAT WE NEVER STORE', { exact: true })).toBeVisible();
    await expect(page.getByText('WHAT MINIMAL DATA WE STORE', { exact: true })).toBeVisible();
    await expect(page.getByText('Zero uploaded screenshots', { exact: false })).toBeVisible();
    await expect(page.getByText('Google OAuth identity', { exact: false })).toBeVisible();
  }
});

test('LP-TC-26 — open and close every FAQ answer', { tag: '@p1' }, async ({ landingPage }) => {
  await expect(landingPage.faqQuestion(FAQ_QUESTIONS[0])).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(() => landingPage.faqItemText(FAQ_QUESTIONS[0]))
    .not.toBe(FAQ_QUESTIONS[0]);

  let previouslyOpen = landingPage.faqQuestion(FAQ_QUESTIONS[0]);
  for (const name of FAQ_QUESTIONS.slice(1)) {
    const question = landingPage.faqQuestion(name);
    await question.click();
    await expect(question).toHaveAttribute('aria-expanded', 'true');
    await expect.poll(() => landingPage.faqItemText(name)).not.toBe(name);
    await expect(previouslyOpen).toHaveAttribute('aria-expanded', 'false');
    previouslyOpen = question;
  }

  await previouslyOpen.click();
  await expect(previouslyOpen).toHaveAttribute('aria-expanded', 'false');
});

test('LP-TC-27 — use FAQ questions with Enter and Space', { tag: '@p1' }, async ({ page, landingPage }) => {
  const questions = FAQ_QUESTIONS.map((name) => landingPage.faqQuestion(name));
  const firstQuestion = questions[0];
  for (let index = 0; index < 100; index += 1) {
    if (await firstQuestion.evaluate((element) => element === document.activeElement)) {
      break;
    }
    await page.keyboard.press('Tab');
  }
  await expect(firstQuestion).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(firstQuestion).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Space');
  await expect.soft(firstQuestion).toHaveAttribute('aria-expanded', 'true', { timeout: 100 });

  for (const question of questions.slice(1)) {
    await page.keyboard.press('Tab');
    await expect(question).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(question).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Space');
    await expect.soft(question).toHaveAttribute('aria-expanded', 'false', { timeout: 100 });
  }
});

test('LP-TC-28 — follow the final studio link', { tag: '@p1' }, async ({ page, landingPage }) => {
  const link = landingPage.finalStudioLink();
  await expect(link).toHaveCount(1);
  await link.click();

  await expect(page).toHaveURL(new URL('/editor', ROOT_URL).toString());
  await expect(landingPage.editorGateMessage()).toBeVisible();
  await expect(page.getByText(/5 image edits\/day/)).toBeVisible();
  await expect(page.getByText(/1 AI post per platform\/day/)).toBeVisible();
  await expect(landingPage.backToHomeLink()).toBeVisible();
  await landingPage.backToHomeLink().click();
  await expect(page).toHaveURL(ROOT_URL);
});

test('LP-TC-29 — check footer links and the logged-out Settings page', { tag: '@p1' }, async ({ page, landingPage }) => {
  test.setTimeout(120_000);

  for (const [name, path] of FOOTER_LINKS) {
    await test.step(`Open footer link: ${name}`, async () => {
      const link = landingPage.footerLink(name);
      const expectedUrl = new URL(path, ROOT_URL).toString();
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute('href', path);
      await link.click();
      await expect(page).toHaveURL(expectedUrl);

      if (path === '/editor' || path === '/settings') {
        await expect(landingPage.editorGateMessage()).toBeVisible();
        await expect(page.getByText(/5 image edits\/day/)).toBeVisible();
        await expect(page.getByText(/1 AI post per platform\/day/)).toBeVisible();
        await expect(landingPage.backToHomeLink()).toBeVisible();
      }

      if (expectedUrl !== ROOT_URL) {
        await page.goBack();
        await expect(page).toHaveURL(ROOT_URL);
      }
    });
  }

  const deletionLink = landingPage.footerLink('Data Deletion');
  await expect(deletionLink).toHaveCount(1);
  await expect(deletionLink).toHaveAttribute('href', '/contact');
});

test('LP-TC-30 — check the featured heading and description', { tag: '@p1' }, async ({ page, landingPage }) => {
  for (const viewport of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width: viewport[0], height: viewport[1] });
    await landingPage.goto();
    const title = page.getByText('FEATURED & RECOGNIZED ON', { exact: true });
    const description = page.getByText(
      'Independently verified and listed across premier developer platforms and product launch directories.',
      { exact: true },
    );
    await title.scrollIntoViewIfNeeded();
    await expect(title).toBeVisible();
    await expect(description).toBeVisible();
  }
});

test('LP-TC-31 — check AI provider link destinations without opening them', { tag: '@p2' }, async ({ landingPage }) => {
  for (const [name, hostname] of AI_PROVIDERS) {
    const link = landingPage.footerLink(name);
    await expect(link).toHaveCount(1);
    await expect(link).toBeVisible();
    const destination = new URL(await link.getAttribute('href'));
    expect(destination.hostname).toBe(hostname);
    await expect(link).toHaveAttribute('target', '_blank');
  }
});

test('LP-TC-32 — open the public agent and crawler resources', { tag: '@p2' }, async ({ page, landingPage }) => {
  for (const path of PUBLIC_RESOURCES) {
    await test.step(`GET ${path}`, async () => {
      const link = landingPage.footerLink(path);
      await expect(link).toHaveCount(1);
      const destination = new URL(await link.getAttribute('href'), page.url());
      expect(destination.pathname).toBe(path);

      const response = await page.request.get(destination.toString());
      expect(response.ok(), `${path} should return a successful response`).toBe(true);
      expect(response.headers()['content-type']).toBeTruthy();
      expect((await response.text()).trim()).not.toBe('');
    });
  }
});

test('LP-TC-33 — navigate the page using only a keyboard', { tag: '@p1' }, async ({ page }) => {
  test.setTimeout(60_000);
  const focusedNames = [];
  let reachedFooter = false;

  for (let index = 0; index < 100; index += 1) {
    await page.keyboard.press('Tab');
    if (index === 0) {
      await expect(page.locator(':focus-visible')).toHaveCount(1);
    }
    const focus = await page.evaluate(() => {
      const active = document.activeElement;
      return {
        name: (active.getAttribute('aria-label') || active.innerText || active.getAttribute('type') || '').trim(),
        isBody: active === document.body,
        inFooter: active.closest('footer') !== null,
      };
    });
    expect(focus.isBody).toBe(false);
    focusedNames.push(focus.name);
    if (focus.inFooter) {
      reachedFooter = true;
      break;
    }
  }

  expect(reachedFooter).toBe(true);
  expect(focusedNames).toContain('Reset');
  expect(focusedNames).toContain(FAQ_QUESTIONS[0]);
});

test('LP-TC-34 — check page landmarks and control names', { tag: '@p1' }, async ({ page, landingPage }) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('banner')).toBeVisible();
  await expect.soft(page.getByRole('main')).toHaveCount(1);
  await expect(page.getByRole('contentinfo')).toBeVisible();
  await expect(landingPage.studioButton('1. Editor')).toHaveAccessibleName('1. Editor');
  await expect(landingPage.studioButton('2. AI Mode')).toHaveAccessibleName('2. AI Mode');

  const sliderNames = ['Canvas Padding', 'Corner Radius', 'Drop Shadow'];
  for (const [index, name] of sliderNames.entries()) {
    await expect.soft(landingPage.slider(index)).toHaveAccessibleName(name);
  }
  for (const name of FAQ_QUESTIONS) {
    await expect(landingPage.faqQuestion(name)).toHaveAccessibleName(name);
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(landingPage.mobileMenuButton()).toHaveAccessibleName('Toggle navigation menu');
});

test('LP-TC-35 — refresh and use browser Back and Forward', { tag: '@p2' }, async ({ page, landingPage }) => {
  await landingPage.sectionLink('The Problem').click();
  await expect(page).toHaveURL(/#problem$/);
  await landingPage.sectionLink('Pricing').click();
  await expect(page).toHaveURL(/#pricing$/);
  await page.reload();
  await expect(page).toHaveURL(/#pricing$/);

  await page.goBack();
  await expect(page).toHaveURL(/#problem$/);
  await page.goBack();
  await expect(page).toHaveURL(ROOT_URL);
  await page.goForward();
  await expect(page).toHaveURL(/#problem$/);
  await page.goForward();
  await expect(page).toHaveURL(/#pricing$/);
});

test('LP-TC-36 — check that missing video does not break the page', { tag: '@p2' }, async ({ page, landingPage }) => {
  let blockedVideo = false;
  await page.route('**/*.mp4', async (route) => {
    blockedVideo = true;
    await route.abort();
  });
  await page.reload();

  expect(blockedVideo).toBe(true);
  await expect(landingPage.video()).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(landingPage.navigation).toBeVisible();
});

test('LP-TC-37 — check for page-breaking browser errors', { tag: '@p2' }, async ({ page, landingPage, browserEvents }, testInfo) => {
  const faq = landingPage.faqQuestion(FAQ_QUESTIONS[2]);
  await faq.click();
  await expect(faq).toHaveAttribute('aria-expanded', 'true');
  await landingPage.studioButton('Reset').click();
  await expect(landingPage.studioButton('Undo')).toBeDisabled();
  await landingPage.sectionLink('Pricing').click();
  await expect(page).toHaveURL(/#pricing$/);
  await expect(page.getByRole('heading', { name: 'Start Free. Upgrade When You Scale.', exact: true }))
    .toBeVisible();
  expect(browserEvents.pageErrors).toEqual([]);

  await testInfo.attach('browser-diagnostics', {
    body: Buffer.from(JSON.stringify({
      consoleErrorCount: browserEvents.consoleErrors.length,
      pageErrors: browserEvents.pageErrors,
      failedRequestPaths: browserEvents.failedRequests,
    }, null, 2)),
    contentType: 'application/json',
  });
});
