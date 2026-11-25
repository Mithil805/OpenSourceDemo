import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class DirectoryPage extends BasePage {
  readonly directoryMenu: Locator;
  readonly employeeNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly locationDropdown: Locator;
  readonly dropdownOptions: Locator;
  
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly resultsMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.directoryMenu = page.getByRole("link", { name: "Directory" });
    this.employeeNameInput = page.locator(
      "//label[normalize-space()='Employee Name']/following::input[1]",
    );
    this.jobTitleDropdown = page.locator(
      "//label[normalize-space()='Job Title']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.locationDropdown = page.locator(
      "//label[normalize-space()='Location']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.dropdownOptions = page.locator(".oxd-select-option");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.resultsMessage = page
      .locator(".oxd-text--span")
      .filter({ hasText: /Records Found|No Records Found/i });
  }

  async loginAndOpenDirectory(username = "Admin", password = "admin123") {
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

    await expect(this.directoryMenu).toBeVisible({ timeout: 60000 });
    await this.directoryMenu.click();
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
  }

  async selectEmployee(searchText: string, expectedName: string) {
    await this.fillInput(this.employeeNameInput, searchText);
    const normalizedName = expectedName.trim().replace(/\s+/g, " ");
    const expectedNamePattern = new RegExp(
      `^${this.escapeDirectoryRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`,
    );
    const suggestion = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasText: expectedNamePattern });

    await expect(suggestion).toBeVisible({ timeout: 30000 });
    await suggestion.click();
    await expect(this.employeeNameInput).toHaveValue(expectedNamePattern);
  }

  async selectJobTitle(value: string) {
    await this.selectFilterOption(this.jobTitleDropdown, value);
  }

  async selectLocation(value: string) {
    await this.selectFilterOption(this.locationDropdown, value);
  }

  private async selectFilterOption(dropdown: Locator, value: string) {
    await this.selectDropdownOption(dropdown, this.dropdownOptions, value);
    await expect(dropdown).toContainText(value);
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
    await expect(this.locationDropdown).toContainText("-- Select --");
  }

  private escapeDirectoryRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}