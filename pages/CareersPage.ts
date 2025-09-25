import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CareersPage extends BasePage {
  readonly pageTitle: Locator;
  readonly heroSection: Locator;
  readonly jobListings: Locator;
  readonly jobCards: Locator;
  readonly applyButtons: Locator;
  readonly benefitsSection: Locator;
  readonly cultureSection: Locator;
  readonly applicationForm: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle = page.locator('h1, .page-title');
    this.heroSection = page.locator('.hero, .banner, .intro');
    this.jobListings = page.locator('.job-listings, .openings, .positions');
    this.jobCards = page.locator('.job-card, .position, .opening');
    this.applyButtons = page.locator('.apply-btn, .rt-btn-yellow, [aria-label="See Open Roles"]');
    this.benefitsSection = page.locator('.benefits, .perks');
    this.cultureSection = page.locator('.culture, .work-environment');
    this.applicationForm = page.locator('form, .application-form');
  }

  async goto() {
    await super.goto('/careers/');
  }

  async verifyPageContent() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.pageTitle).toContainText(/careers|jobs|join/i);
  }

  async verifyJobListings() {
    if (await this.jobCards.first().isVisible()) {
      const jobCount = await this.jobCards.count();
      expect(jobCount).toBeGreaterThan(0);
    }
  }

  async clickFirstApplyButton() {
    if (await this.applyButtons.first().isVisible()) {
      await this.applyButtons.first().click();
      await this.waitForPageLoad();
    }
  }

  async verifyBenefitsSection() {
    if (await this.benefitsSection.isVisible()) {
      await this.scrollToElement(this.benefitsSection);
      await expect(this.benefitsSection).toBeVisible();
    }
  }
}