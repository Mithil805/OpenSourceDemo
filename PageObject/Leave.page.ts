import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class LeavePage extends BasePage {
  readonly leaveMenu: Locator;
  readonly leaveListTab: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly showLeaveStatusDropdown: Locator;
  readonly showLeaveStatusFilter: Locator;
  readonly leaveTypeDropdown: Locator;
  readonly employeeNameInput: Locator;
  
  readonly subUnitDropdown: Locator;
  readonly includePastEmployeesCheckbox: Locator;
  readonly includePastEmployeesToggle: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly statusOptions: Locator;
  readonly dropdownOptions: Locator;

  constructor(page: Page) {
    super(page);

    this.leaveMenu = page.getByRole("link", { name: "Leave" });
    this.leaveListTab = page.getByRole("link", { name: "Leave List" });
    this.fromDateInput = page.locator(
      "//label[normalize-space()='From Date']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.toDateInput = page.locator(
      "//label[normalize-space()='To Date']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.showLeaveStatusDropdown = page.locator(
      "//label[contains(normalize-space(),'Show Leave')]/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.showLeaveStatusFilter = page.locator(
      "(//label[contains(normalize-space(),'Show Leave')]/ancestor::div[contains(concat(' ',normalize-space(@class),' '),' oxd-input-group ')])[1]",
    );
    this.leaveTypeDropdown = page.locator(
      "//label[normalize-space()='Leave Type']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.employeeNameInput = page.locator(
      "//label[normalize-space()='Employee Name']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.subUnitDropdown = page.locator(
      "//label[normalize-space()='Sub Unit']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.includePastEmployeesCheckbox = page.getByRole("checkbox", {
    }).first();
    this.includePastEmployeesToggle = page.locator(".oxd-switch-wrapper").first();
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.statusOptions = page.locator(".oxd-select-option");
    this.dropdownOptions = page.locator(".oxd-select-option");
  }

  async openLeaveList() {
    await expect(this.leaveMenu).toBeVisible({ timeout: 60000 });
    await this.leaveMenu.click();
    await expect(this.leaveListTab).toBeVisible({ timeout: 60000 });
    await this.leaveListTab.click();
    await expect(this.page).toHaveURL(/leave\/viewLeaveList/, {
      timeout: 60000,
    });
    await expect(this.fromDateInput).toBeVisible({ timeout: 60000 });
  }

  async fillDateFilters(fromDate: string, toDate: string) {
    for (const [input, date] of [
      [this.fromDateInput, fromDate],
      [this.toDateInput, toDate],
    ] as const) {
      await expect(input).toBeVisible({ timeout: 60000 });
      await expect(input).toBeEnabled({ timeout: 60000 });
      if ((await input.inputValue()) !== date) {
        await input.fill(date);
      }
      await expect(input).toHaveValue(date);
    }
  }

  async selectEmployee(searchText: string): Promise<string> {
    await this.fillInput(this.employeeNameInput, searchText);
    const suggestion = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasNotText: /No Records Found|Searching/ })
      .first();
    await expect(suggestion).toBeVisible({ timeout: 30000 });
    await suggestion.click();

    const selectedEmployee = (await this.employeeNameInput.inputValue()).trim();
    expect(selectedEmployee).not.toBe("");
    return selectedEmployee;
  }

  async selectAllLeaveStatuses(): Promise<string[]> {
    await this.showLeaveStatusDropdown.click();
    const optionLabels = (await this.statusOptions.allTextContents())
      .map((label) => label.trim())
      .filter((label) => label && !/^(-- Select --|Select|All)$/i.test(label));
    if (optionLabels.length === 0) {
      throw new Error("No leave statuses are available in the status filter.");
    }

    const selected: string[] = [];
    for (const label of [...new Set(optionLabels)]) {
      const option = this.statusOptions.filter({
        hasText: new RegExp(`^${this.escapeLeaveStatusRegExp(label)}$`, "i"),
      });
      if (!(await option.isVisible())) {
        await this.showLeaveStatusDropdown.click();
      }
      if (await option.isVisible()) {
        await option.click();
        selected.push(label);
      }
    }
    await this.page.keyboard.press("Escape");
    return selected;
  }

  async selectFirstLeaveType(): Promise<string> {
    await this.leaveTypeDropdown.click();
    const option = this.dropdownOptions
      .filter({ hasNotText: /^-- Select --$/ })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    return value;
  }

  async selectFirstSubUnit(): Promise<string> {
    await this.subUnitDropdown.click();
    const option = this.dropdownOptions
      .filter({ hasNotText: /^-- Select --$/ })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    return value;
  }

  async clickSearch() {
    await expect(this.searchButton).toBeVisible({ timeout: 60000 });
    const responsePromise = this.page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname.includes("/api/v2/leave/") &&
        response.request().method() === "GET",
      { timeout: 60000 },
    );
    await this.searchButton.click();
    const response = await responsePromise;
    expect(response.ok(), `Leave search failed: ${response.status()}`).toBe(
      true,
    );
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 60000,
    });
  }

  private escapeLeaveStatusRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}