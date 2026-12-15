import { Locator, Page } from "@playwright/test";

export type SauceSocialNetwork = "linkedin" | "facebook" | "x";

export class SauceFooter {
  // Centraliza los locators accesibles y los destinos esperados de cada red.
  private readonly socialLinks: Record<SauceSocialNetwork, Locator>;

  private readonly expectedDestinations: Record<SauceSocialNetwork, string> = {
    linkedin: "https://www.linkedin.com/company/sauce-labs/",
    facebook: "https://www.facebook.com/saucelabs",
    x: "https://x.com/saucelabs",
  };

  constructor(page: Page) {
    this.socialLinks = {
      linkedin: page.getByRole("link", { name: "LinkedIn", exact: true }),
      facebook: page.getByRole("link", { name: "Facebook", exact: true }),
      x: page.getByRole("link", { name: "X", exact: true }),
    };
  }

  getSocialLink(network: SauceSocialNetwork): Locator {
    return this.socialLinks[network];
  }

  getExpectedDestination(network: SauceSocialNetwork): string {
    return this.expectedDestinations[network];
  }
}
