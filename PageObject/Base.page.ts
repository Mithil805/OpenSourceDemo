
import { Locator, Page, expect } from "@playwright/test";

export const demoCredentials = {
  username: "Admin",
  password: "admin123",
} as const;

export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ==========================================
  // NAVIGATE TO URL
  
  // ==========================================

  async goto(url: string) {
    const targetUrl = new URL(url);
    await this.page.goto(url, {
      waitUntil: "domcontentloaded",
    });

    if (new URL(this.page.url()).pathname.endsWith("/auth/login")) {
      const usernameInput = this.page.locator("input[name='username']");
      const passwordInput = this.page.locator("input[name='password']");
      const loginButton = this.page.getByRole("button", {
        name: "Login",
        exact: true,
      });

      await expect(usernameInput).toBeVisible({ timeout: 60000 });
      await expect(passwordInput).toBeVisible({ timeout: 60000 });
      await expect(loginButton).toBeEnabled({ timeout: 60000 });
      await usernameInput.fill(demoCredentials.username);
      await passwordInput.fill(demoCredentials.password);
      await Promise.all([
        this.page.waitForURL(
          (currentUrl) => !currentUrl.pathname.endsWith("/auth/login"),
          { timeout: 60000, waitUntil: "domcontentloaded" },
        ),
        loginButton.click(),
      ]);
      const currentUrl = new URL(this.page.url());
      if (
        currentUrl.pathname !== targetUrl.pathname ||
        currentUrl.search !== targetUrl.search
      ) {
        await this.page.goto(url, {
          waitUntil: "domcontentloaded",
        });
      }
    }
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
