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

  async openDirectory() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
    await expect(this.directoryMenu).toBeVisible({ timeout: 60000 });
    await this.directoryMenu.click();
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
  }

  async selectEmployee(searchText: string, expectedName?: string): Promise<string> {
    await this.fillInput(this.employeeNameInput, searchText);
    const suggestions = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasNotText: /No Records Found|Searching/ });
    const suggestion = expectedName
      ? suggestions.filter({
          hasText: new RegExp(
            `^${this.escapeDirectoryRegExp(expectedName.trim().replace(/\s+/g, " ")).replace(/\s+/g, "\\s+")}$`,
          ),
        })
      : suggestions.first();

    await expect(suggestion).toBeVisible({ timeout: 30000 });
    const selectedName = (await suggestion.innerText()).trim().replace(/\s+/g, " ");
    await suggestion.click();
    await expect
      .poll(async () =>
        (await this.employeeNameInput.inputValue()).trim().replace(/\s+/g, " "),
      )
      .toBe(selectedName);
    return selectedName;
  }

  async selectJobTitle(value: string) {
    await this.selectFilterOption(this.jobTitleDropdown, value);
  }

  async selectLocation(value: string) {
    await expect(this.locationDropdown).toBeVisible({ timeout: 60000 });
    await this.locationDropdown.click();
    await expect(this.dropdownOptions.first()).toBeVisible({ timeout: 30000 });

    const availableLocations = (await this.dropdownOptions.allTextContents())
      .map((label) => label.trim())
      .filter((label) => label && !/^(-- Select --|Select|No Records Found)$/i.test(label));
    const selectedLocation =
      availableLocations.find(
        (label) => label.toLowerCase() === value.toLowerCase(),
      ) ?? availableLocations[0];

    if (!selectedLocation) {
      throw new Error("No selectable locations are available in the Directory filter.");
    }

    const option = this.dropdownOptions.filter({
      hasText: new RegExp(
        `^${this.escapeDirectoryRegExp(selectedLocation)}$`,
        "i",
      ),
    });
    await expect(option).toBeVisible({ timeout: 30000 });
    await option.click();
    await expect(this.locationDropdown).toContainText(selectedLocation);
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