import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class LoginPage extends BasePage {
  readonly usernameLocator: Locator;
  readonly passwordLocator: Locator;
  readonly submitLocator: Locator;
  readonly userMenu: Locator;
  readonly dashboardHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameLocator = this.page.getByPlaceholder("Username");
    this.passwordLocator = this.page.getByPlaceholder("Password");
    this.submitLocator = this.page.getByRole("button", { name: "Login" });
    this.userMenu = this.page.locator(".oxd-userdropdown-name");
    
    this.dashboardHeading = this.page.getByRole("heading", { name: "Dashboard" });
  }

  async fillCredentials(user: string, pass: string) {
    await this.fillInput(this.usernameLocator, user);
    await this.fillInput(this.passwordLocator, pass);
  }

  async clickLogin() {
    await expect(this.submitLocator).toBeEnabled();
    await this.submitLocator.click();
  }
}
