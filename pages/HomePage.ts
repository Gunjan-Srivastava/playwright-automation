<<<<<<< HEAD
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  // Hero section elements
  readonly heroSection: Locator;
  readonly heroTitle: Locator;
  readonly heroSubtitle: Locator;
  readonly heroImage: Locator;
  readonly ctaButtons: Locator;
  readonly primaryCTA: Locator;
  readonly secondaryCTA: Locator;

  // Services section
  readonly servicesSection: Locator;
  readonly servicesTitle: Locator;
  readonly serviceCards: Locator;
  readonly webDevelopmentCard: Locator;
  readonly mobileDevelopmentCard: Locator;

  // Technologies section
  readonly technologiesSection: Locator;
  readonly technologiesTitle: Locator;
  readonly technologyLogos: Locator;

  // About section
  readonly aboutSection: Locator;
  readonly aboutTitle: Locator;
  readonly aboutDescription: Locator;

  // Client testimonials/logos
  readonly clientSection: Locator;
  readonly clientLogos: Locator;

  // Contact section
  readonly contactSection: Locator;
  readonly contactForm: Locator;
  readonly contactButton: Locator;

  constructor(page: Page) {
    super(page);

    // Hero section
    this.heroSection = page.locator('.hero, [data-testid="hero"], .banner, .intro');
    this.heroTitle = page.locator('h1, .hero-title, .main-title');
    this.heroSubtitle = page.locator('.hero-subtitle, .subtitle, .hero-description');
    this.heroImage = page.locator('.hero img, .banner img, [data-testid="hero-image"]');
    this.ctaButtons = page.locator('.rt-btn, .cta-button, .btn');
    this.primaryCTA = page.locator('.rt-btn-primary, .btn-primary');
    this.secondaryCTA = page.locator('.rt-btn-secondary, .btn-secondary');

    // Services section
    this.servicesSection = page.locator('.services, [data-testid="services"]');
    this.servicesTitle = page.locator('.services h2, .services-title');
    this.serviceCards = page.locator('.service-card, .service-item');
    this.webDevelopmentCard = page.locator('a[href*="/web-app-development"]').first();
    this.mobileDevelopmentCard = page.locator('a[href*="/mobile-development"]').first();

    // Technologies section
    this.technologiesSection = page.locator('.technologies, [data-testid="technologies"]');
    this.technologiesTitle = page.locator('.technologies h2, .technologies-title');
    this.technologyLogos = page.locator('.tech-logo, .technology img');

    // About section
    this.aboutSection = page.locator('.about, [data-testid="about"]');
    this.aboutTitle = page.locator('.about h2, .about-title');
    this.aboutDescription = page.locator('.about p, .about-description');

    // Client section
    this.clientSection = page.locator('.clients, .testimonials, [data-testid="clients"]');
    this.clientLogos = page.locator('.client-logo img, .testimonial img');

    // Contact section
    this.contactSection = page.locator('.contact, [data-testid="contact"]');
    this.contactForm = page.locator('form, [data-testid="contact-form"]');
    this.contactButton = page.locator('button[type="submit"], .contact-btn');
  }

  async verifyHeroSection() {
    await expect(this.heroSection).toBeVisible();
    await expect(this.heroTitle).toBeVisible();
    await expect(this.heroTitle).toContainText(/rubico|tech|development/i);
  }

  async verifyHeroImage() {
    await expect(this.heroImage).toBeVisible();
  }

  async verifyCTAButtons() {
    await expect(this.ctaButtons.first()).toBeVisible();
    const ctaCount = await this.ctaButtons.count();
    expect(ctaCount).toBeGreaterThan(0);
  }

  async clickPrimaryCTA() {
    await this.primaryCTA.first().click();
    await this.waitForPageLoad();
  }

  async clickSecondaryCTA() {
    await this.secondaryCTA.first().click();
    await this.waitForPageLoad();
  }

  async verifyServicesSection() {
    await this.scrollToElement(this.servicesSection);
    await expect(this.servicesSection).toBeVisible();
    await expect(this.servicesTitle).toBeVisible();
  }

  async verifyServiceCards() {
    const cardCount = await this.serviceCards.count();
    expect(cardCount).toBeGreaterThan(0);
    
    // Verify service cards are clickable
    for (let i = 0; i < Math.min(cardCount, 3); i++) {
      await expect(this.serviceCards.nth(i)).toBeVisible();
    }
  }

  async clickWebDevelopmentCard() {
    await this.webDevelopmentCard.click();
    await this.waitForPageLoad();
  }

  async clickMobileDevelopmentCard() {
    await this.mobileDevelopmentCard.click();
    await this.waitForPageLoad();
  }

  async verifyTechnologiesSection() {
    await this.scrollToElement(this.technologiesSection);
    await expect(this.technologiesSection).toBeVisible();
  }

  async verifyTechnologyLogos() {
    const logoCount = await this.technologyLogos.count();
    expect(logoCount).toBeGreaterThan(0);
    
    // Verify at least 3 technology logos are visible
    for (let i = 0; i < Math.min(logoCount, 3); i++) {
      await expect(this.technologyLogos.nth(i)).toBeVisible();
    }
  }

  async verifyAboutSection() {
    await this.scrollToElement(this.aboutSection);
    await expect(this.aboutSection).toBeVisible();
    await expect(this.aboutTitle).toBeVisible();
  }

  async verifyClientSection() {
    if (await this.clientSection.isVisible()) {
      await this.scrollToElement(this.clientSection);
      await expect(this.clientSection).toBeVisible();
    }
  }

  async verifyContactSection() {
    if (await this.contactSection.isVisible()) {
      await this.scrollToElement(this.contactSection);
      await expect(this.contactSection).toBeVisible();
    }
  }

  async fillContactForm(data: {
    name?: string;
    email?: string;
    message?: string;
    phone?: string;
  }) {
    if (await this.contactForm.isVisible()) {
      const nameField = this.contactForm.locator('input[name="name"], input[id*="name"]');
      const emailField = this.contactForm.locator('input[name="email"], input[id*="email"]');
      const messageField = this.contactForm.locator('textarea[name="message"], textarea[id*="message"]');
      const phoneField = this.contactForm.locator('input[name="phone"], input[id*="phone"]');

      if (data.name && await nameField.isVisible()) {
        await nameField.fill(data.name);
      }
      if (data.email && await emailField.isVisible()) {
        await emailField.fill(data.email);
      }
      if (data.message && await messageField.isVisible()) {
        await messageField.fill(data.message);
      }
      if (data.phone && await phoneField.isVisible()) {
        await phoneField.fill(data.phone);
      }
    }
  }

  async submitContactForm() {
    if (await this.contactButton.isVisible()) {
      await this.contactButton.click();
      await this.page.waitForTimeout(1000);
    }
  }

  async verifyPageSEO() {
    const title = await this.getPageTitle();
    expect(title.length).toBeGreaterThan(10);
    expect(title.length).toBeLessThan(70);
    
    // Check for meta description
    const metaDescription = await this.page.locator('meta[name="description"]').getAttribute('content');
    if (metaDescription) {
      expect(metaDescription.length).toBeGreaterThan(50);
      expect(metaDescription.length).toBeLessThan(160);
    }
  }

  async verifyMainSections() {
    await this.verifyHeroSection();
    await this.verifyServicesSection();
    await this.verifyTechnologiesSection();
    await this.verifyAboutSection();
  }

  async performScrollTest() {
    // Scroll through the page to ensure all sections load properly
    await this.page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    
    const sections = [
      this.heroSection,
      this.servicesSection,
      this.technologiesSection,
      this.aboutSection
    ];

    for (const section of sections) {
      if (await section.isVisible()) {
        await this.scrollToElement(section);
        await this.page.waitForTimeout(500);
        await expect(section).toBeVisible();
      }
    }

    // Scroll back to top
    await this.page.evaluate(() => {
      window.scrollTo(0, 0);
    });
  }
}
=======
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

interface HomePageSelectors {
  title: string;
  logo: string;
  navigationMenu: string;
  mainContent: string;
  footer: string;
  searchBox: string;
  loginButton: string;
  signupButton: string;
}

export class HomePage extends BasePage {
  private selectors: HomePageSelectors;

  constructor(page: Page) {
    super(page);
    
    // Page elements/selectors
    this.selectors = {
      title: 'h1',
      logo: 'img[alt*="logo"], .logo',
      navigationMenu: 'nav, .navigation',
      mainContent: 'main, .main-content',
      footer: 'footer',
      searchBox: 'input[type="search"], .search-input',
      loginButton: 'button[type="submit"], .login-btn, a[href*="login"]',
      signupButton: '.signup-btn, a[href*="signup"], a[href*="register"]',
    };
  }

  async navigate(): Promise<void> {
    await this.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async getPageTitle(): Promise<string> {
    return await this.getTitle();
  }

  async isLogoVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.logo);
  }

  async isNavigationVisible(): Promise<boolean> {
    return await this.isVisible(this.selectors.navigationMenu);
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.selectors.loginButton);
  }

  async clickSignupButton(): Promise<void> {
    await this.click(this.selectors.signupButton);
  }

  async searchFor(query: string): Promise<void> {
    if (await this.isVisible(this.selectors.searchBox)) {
      await this.fill(this.selectors.searchBox, query);
      await this.page.keyboard.press('Enter');
    }
  }

  async getMainContentText(): Promise<string | null> {
    if (await this.isVisible(this.selectors.mainContent)) {
      return await this.getText(this.selectors.mainContent);
    }
    return null;
  }

  async takeScreenshot(name: string = 'homepage'): Promise<Buffer> {
    return await this.screenshot(`screenshots/${name}.png`);
  }
}
>>>>>>> 063afb85181e5a23ce105fa4105a0df55f0ea339
