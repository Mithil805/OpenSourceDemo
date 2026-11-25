
import { Locator, Page, expect } from "@playwright/test";

export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ==========================================
  // NAVIGATE TO URL
  
  // ==========================================

  async goto(url: string) {
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
    });
  }

  // ==========================================
  // FILL INPUT
  // ==========================================

  async fillInput(input: Locator, value: string) {
    await expect(input).toBeVisible({
      timeout: 60000,
    });

    await expect(input).toBeEnabled({
      timeout: 60000,
    });

    await input.fill(value);
  }

  // ==========================================
  // SELECT DROPDOWN OPTION
  // ==========================================

  async selectDropdownOption(
    dropdown: Locator,
    options: Locator,
    optionText: string
  ) {
    await expect(dropdown).toBeVisible({
      timeout: 60000,
    });

    await dropdown.click();

    const option = options.filter({
      hasText: new RegExp(
        `^${this.escapeRegExp(optionText)}$`,
        "i"
      ),
    });

    await expect(option).toBeVisible({
      timeout: 60000,
    });

    await option.click();
  }

  // ==========================================
  // ESCAPE REGULAR EXPRESSION CHARACTERS
  // ==========================================

  private escapeRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
