import { Page, Locator } from '@playwright/test';

/**
 * Page Object for the dashboard that consumes the tenant dashboard API.
 */
export class DashboardPage {
  readonly page: Page;
  readonly metrics: Locator;
  readonly errorBanner: Locator;
  readonly customerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.metrics = page.getByTestId('dashboard-metrics');
    this.errorBanner = page.getByTestId('error-banner');
    this.customerLink = page.getByRole('link', { name: /customers/i });
  }

  async waitForLoaded() {
    await this.metrics.waitFor({ state: 'visible' });
  }
}
