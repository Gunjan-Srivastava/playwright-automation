import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class TechnologiesPage extends BasePage {
  readonly pageTitle: Locator;
  readonly heroSection: Locator;
  readonly technologyList: Locator;
  readonly techCategories: Locator;
  readonly techCards: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle = page.locator('h1, .page-title');
    this.heroSection = page.locator('.hero, .banner, .intro');
    this.technologyList = page.locator('.technology-list, .stack, .tech-grid');
    this.techCategories = page.locator('.tech-category, .category');
    this.techCards = page.locator('.tech-card, .technology');
  }

  async goto() {
    await super.goto('/technologies/');
  }

  async verifyPageContent() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.technologyList.first()).toBeVisible();
    const count = await this.techCards.count();
    expect(count).toBeGreaterThan(0);
  }
}