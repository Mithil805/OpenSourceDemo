import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class PerformancePage extends BasePage {
  readonly performanceMenu: Locator;
  readonly employeeNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly subUnitDropdown: Locator;
  readonly includeDropdown: Locator;
  readonly reviewStatusDropdown: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly dropdownOptions: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly resultsMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.performanceMenu = page.getByRole("link", { name: "Performance" });
    this.employeeNameInput = page.locator(
      "//label[normalize-space()='Employee Name']/following::input[1]",
    );
    this.jobTitleDropdown = page.locator(
      "//label[normalize-space()='Job Title']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.subUnitDropdown = page.locator(
      "//label[normalize-space()='Sub Unit']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.includeDropdown = page.locator(
      "//label[normalize-space()='Include']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.reviewStatusDropdown = page.locator(
      "//label[normalize-space()='Review Status']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.fromDateInput = page.locator(
      "//label[normalize-space()='From Date']/following::input[1]",
    );
    this.toDateInput = page.locator(
      "//label[normalize-space()='To Date']/following::input[1]",
    );
    this.dropdownOptions = page.locator(".oxd-select-option");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.resultsMessage = page
      .locator(".oxd-text--span")
      .filter({ hasText: /Records Found|No Records Found/i });
  }

  async loginAndOpenPerformance(
    username = "Admin",
    password = "admin123",
  ) {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
    await this.fillInput(
      this.page.getByRole("textbox", { name: "Username" }),
      username,
    );
    const passwordInput = this.page.getByRole("textbox", { name: "Password" });
    await this.fillInput(passwordInput, password);
    await passwordInput.press("Enter");
    await expect(this.page).toHaveURL(/dashboard/);

    await expect(this.performanceMenu).toBeVisible({ timeout: 60000 });
    await this.performanceMenu.click();
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
  }

  async selectEmployee(searchText: string, expectedName: string) {
    await this.fillInput(this.employeeNameInput, searchText);
    const normalizedName = expectedName.trim().replace(/\s+/g, " ");
    const suggestion = this.page
      .locator(".oxd-autocomplete-option")
      .filter({
        hasText: new RegExp(
          `^${this.escapePerformanceRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`,
        ),
      });
    await expect(suggestion).toBeVisible({ timeout: 30000 });
    await this.employeeNameInput.press("ArrowDown");
    await this.employeeNameInput.press("Enter");
    await expect(this.employeeNameInput).toHaveValue(
      new RegExp(`^${this.escapePerformanceRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`),
    );
  }

  async selectJobTitle(value: string) {
    await this.selectFilterOption(this.jobTitleDropdown, value);
  }

  async selectSubUnit(value: string) {
    await this.selectFilterOption(this.subUnitDropdown, value);
  }

  async selectInclude(value: string) {
    await this.selectFilterOption(this.includeDropdown, value);
  }

  async selectReviewStatus(value: string) {
    await this.selectFilterOption(this.reviewStatusDropdown, value);
  }

  async selectFirstFilterOption(dropdown: Locator) {
    await expect(dropdown).toBeVisible({ timeout: 60000 });
    await dropdown.scrollIntoViewIfNeeded();
    await dropdown.click({ force: true });
    const option = this.dropdownOptions
      .filter({ hasNotText: /^(-- Select --|Select)$/i })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    await expect(dropdown).toContainText(value);
    return value;
  }

  private async selectFilterOption(dropdown: Locator, value: string) {
    await dropdown.click();
    await this.selectDropdownOption(dropdown, this.dropdownOptions, value);
    await expect(dropdown).toContainText(value);
  }

  async fillDateFilters(fromDate: string, toDate: string) {
    for (const [input, date] of [
      [this.fromDateInput, fromDate],
      [this.toDateInput, toDate],
    ] as const) {
      await expect(input).toBeVisible({ timeout: 30000 });
      await input.fill(date);
      await expect(input).toHaveValue(date);
    }
  }

  async clickSearch() {
    await expect(this.searchButton).toBeEnabled();
    await this.searchButton.click();
    await expect(this.resultsMessage).toBeVisible({ timeout: 60000 });
  }

  async clickReset() {
    await this.resetButton.click();
    await expect(this.employeeNameInput).toHaveValue("");
    await expect(this.jobTitleDropdown).toContainText("-- Select --");
    await expect(this.subUnitDropdown).toContainText("-- Select --");
    await expect(this.includeDropdown).toContainText("Current Employees Only");
    await expect(this.reviewStatusDropdown).toContainText("-- Select --");
  }

  private escapePerformanceRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
