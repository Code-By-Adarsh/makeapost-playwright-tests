export class LandingPage {
  constructor(page) {
    this.page = page;
    this.header = page.getByRole('banner');
    this.footer = page.getByRole('contentinfo');
    this.navigation = page.getByRole('navigation', { name: 'Landing sections' });
  }

  goto() {
    return this.page.goto('/');
  }

  sectionLink(name) {
    return this.navigation.getByRole('link', { name, exact: true });
  }

  section(id) {
    return this.page.locator(`#${id}`);
  }

  headerLogo() {
    return this.header.getByRole('link', { name: 'MakeAPost Logo MakeAPost', exact: true });
  }

  footerLogo() {
    return this.footer.getByRole('link', { name: 'MakeAPost Logo MakeAPost', exact: true });
  }

  mobileMenuButton() {
    return this.page.getByRole('button', { name: 'Toggle navigation menu' });
  }

  editorLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  heroSection() {
    return this.page.locator('section').filter({
      has: this.page.getByRole('heading', {
        name: 'Turn Raw Screenshots Into Viral Social Posts in 10 Seconds.',
        exact: true,
      }),
    });
  }

  heroStudioLink() {
    return this.heroSection().getByRole('link', {
      name: 'Open Studio Free — No Card Needed',
      exact: true,
    });
  }

  finalCtaSection() {
    return this.page.locator('section').filter({
      has: this.page.getByRole('heading', {
        name: 'Ready to Turn Your Next Screenshot Into a Post?',
        exact: true,
      }),
    });
  }

  finalStudioLink() {
    return this.finalCtaSection().getByRole('link', {
      name: 'Open Studio Free — No Card Needed',
      exact: true,
    });
  }

  studioButton(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  slider(index) {
    // The site exposes these range inputs without accessible names, so keep their observed order.
    return this.page.getByRole('slider').nth(index);
  }

  sliderLabel(name) {
    return this.page.getByText(name, { exact: true });
  }

  sliderDisplay(name) {
    return this.sliderLabel(name).evaluate((label) => label.parentElement.innerText);
  }

  faqQuestion(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  faqItemText(name) {
    return this.faqQuestion(name).evaluate((button) => button.parentElement.innerText);
  }

  annotationCounter() {
    return this.page.getByText(/Annotations \(\d+\)/);
  }

  backgroundStatus() {
    return this.page.getByText('4. Backgrounds', { exact: true })
      .evaluate((label) => label.parentElement.innerText);
  }

  footerLink(name) {
    return this.footer.getByRole('link', { name, exact: true });
  }

  video() {
    // Video has no accessible role/name on this page.
    return this.page.locator('video');
  }

  canvas() {
    // The sample preview is a canvas without an accessible role/name.
    return this.page.locator('canvas');
  }

  async canvasSignature() {
    return this.canvas().evaluate(async (canvas) => {
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('The Studio preview canvas has no 2D context.');
      }

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const digest = await crypto.subtle.digest('SHA-256', pixels);
      return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
    });
  }

  editorGateMessage() {
    return this.page.getByText('GOOGLE SIGN-IN REQUIRED', { exact: true });
  }

  editorSignInPrompt() {
    return this.page.getByText('Sign In to Open MakeAPost Studio', { exact: true });
  }

  backToHomeLink() {
    return this.page.getByRole('link', { name: 'Back to Home', exact: true });
  }
}
