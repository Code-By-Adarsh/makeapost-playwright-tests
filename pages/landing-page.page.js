export class LandingPage {
  constructor(page) {
    this.page = page;
    this.header = page.getByRole('banner');
    this.footer = page.getByRole('contentinfo');
  }

  goto() {
    return this.page.goto('/');
  }

  sectionLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  section(id) {
    return this.page.locator(`#${id}`);
  }

  mobileMenuButton() {
    return this.page.getByRole('button', { name: 'Toggle navigation menu' });
  }

  editorLink(name) {
    return this.page.getByRole('link', { name, exact: true });
  }

  studioButton(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  slider(index) {
    return this.page.getByRole('slider').nth(index);
  }

  faqQuestion(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  footerLink(name) {
    return this.footer.getByRole('link', { name, exact: true });
  }

  video() {
    return this.page.locator('video');
  }

  canvas() {
    return this.page.locator('canvas');
  }

  editorGateHeading() {
    return this.page.getByRole('heading', {
      name: 'Sign In to Open MakeAPost Studio',
      exact: true,
    });
  }

  backToHomeLink() {
    return this.page.getByRole('link', { name: 'Back to Home', exact: true });
  }
}
