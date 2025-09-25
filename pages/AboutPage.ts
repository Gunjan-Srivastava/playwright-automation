import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AboutPage extends BasePage {
  readonly pageTitle: Locator;
  readonly heroSection: Locator;
  readonly companyDescription: Locator;
  readonly missionSection: Locator;
  readonly visionSection: Locator;
  readonly valuesSection: Locator;
  readonly teamSection: Locator;
  readonly teamMembers: Locator;
  readonly historySection: Locator;
  readonly achievementsSection: Locator;
  readonly ctaSection: Locator;

  constructor(page: Page) {
    super(page);
    
    this.pageTitle = page.locator('h1, .page-title');
    this.heroSection = page.locator('.hero, .banner, .intro');
    this.companyDescription = page.locator('.company-description, .about-content p').first();
    this.missionSection = page.locator('.mission, [data-testid="mission"]');
    this.visionSection = page.locator('.vision, [data-testid="vision"]');
    this.valuesSection = page.locator('.values, [data-testid="values"]');
    this.teamSection = page.locator('.team, .our-team, [data-testid="team"]');
    this.teamMembers = page.locator('.team-member, .member');
    this.historySection = page.locator('.history, .our-history');
    this.achievementsSection = page.locator('.achievements, .milestones');
    this.ctaSection = page.locator('.cta, .call-to-action');
  }

  async goto() {
    await super.goto('/about-us/');
  }

  async verifyPageTitle() {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.pageTitle).toContainText(/about/i);
  }

  async verifyCompanyDescription() {
    await expect(this.companyDescription).toBeVisible();
    const text = await this.companyDescription.textContent();
    expect(text?.length || 0).toBeGreaterThan(50);
  }

  async verifyMissionSection() {
    if (await this.missionSection.isVisible()) {
      await this.scrollToElement(this.missionSection);
      await expect(this.missionSection).toBeVisible();
    }
  }

  async verifyVisionSection() {
    if (await this.visionSection.isVisible()) {
      await this.scrollToElement(this.visionSection);
      await expect(this.visionSection).toBeVisible();
    }
  }

  async verifyValuesSection() {
    if (await this.valuesSection.isVisible()) {
      await this.scrollToElement(this.valuesSection);
      await expect(this.valuesSection).toBeVisible();
    }
  }

  async verifyTeamSection() {
    if (await this.teamSection.isVisible()) {
      await this.scrollToElement(this.teamSection);
      await expect(this.teamSection).toBeVisible();
    }
  }

  async verifyTeamMembers() {
    if (await this.teamMembers.first().isVisible()) {
      const memberCount = await this.teamMembers.count();
      expect(memberCount).toBeGreaterThanOrEqual(1);
      
      for (let i = 0; i < Math.min(memberCount, 3); i++) {
        await expect(this.teamMembers.nth(i)).toBeVisible();
      }
    }
  }

  async verifyPageContent() {
    await this.verifyPageTitle();
    await this.verifyCompanyDescription();
    await this.verifyMissionSection();
    await this.verifyVisionSection();
    await this.verifyValuesSection();
    await this.verifyTeamSection();
  }
}