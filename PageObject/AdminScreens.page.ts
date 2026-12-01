import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

const orangeHrmBaseUrl =
  "https://opensource-demo.orangehrmlive.com/web/index.php";

export default class AdminScreensPage extends BasePage {
  readonly table: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator(".oxd-table");
    this.cancelButton = page.getByRole("button", { name: "Cancel" });
  }

  async openAdminRoute(route: string) {
    await this.goto(`${orangeHrmBaseUrl}/admin/${route}`);
  }

  async expectScreenTitle(title: string) {
    await expect(this.page.getByText(title, { exact: true }).first()).toBeVisible({
      timeout: 60000,
    });
  }

  async expectListScreen(title: string) {
    await this.expectScreenTitle(title);
    await expect(this.table).toBeVisible({ timeout: 60000 });
  }

  async expectFormScreen(title: string) {
    await this.expectScreenTitle(title);
    await expect(this.page.locator("form").first()).toBeVisible({
      timeout: 60000,
    });
    await expect(this.cancelButton).toBeVisible({ timeout: 60000 });
  }

  async cancelForm(listRoute: string) {
    await this.cancelButton.click();
    await expect(this.page).toHaveURL(
      new RegExp(`/admin/${listRoute.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`),
      { timeout: 60000 },
    );
  }
}
