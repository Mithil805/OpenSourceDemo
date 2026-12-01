import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class ClaimPage extends BasePage {
  readonly claimMenu: Locator;
  readonly submitClaimLink: Locator;
  readonly myClaimsLink: Locator;
  
  readonly assignClaimButton: Locator;
  readonly firstViewDetailsButton: Locator;
  readonly employeeNameInput: Locator;
  readonly referenceIdInput: Locator;
  readonly eventNameDropdown: Locator;
  readonly statusDropdown: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly includeDropdown: Locator;
  readonly dropdownOptions: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly resultsMessage: Locator;
  readonly eventNameInput: Locator;
  readonly expenseTypeNameInput: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.claimMenu = page.getByRole("link", { name: "Claim" });
    this.submitClaimLink = page.getByRole("link", { name: "Submit Claim" });
    this.myClaimsLink = page.getByRole("link", { name: "My Claims" });
    this.assignClaimButton = page.getByRole("button", { name: /Assign Claim/ });
    this.firstViewDetailsButton = page
      .getByRole("button", { name: "View Details" })
      .first();
    this.employeeNameInput = page.locator(
      "//label[normalize-space()='Employee Name']/following::input[1]",
    );
    this.referenceIdInput = page.locator(
      "//label[normalize-space()='Reference Id']/following::input[1]",
    );
    this.eventNameDropdown = page.locator(
      "//label[normalize-space()='Event Name']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.statusDropdown = page.locator(
      "//label[normalize-space()='Status']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.fromDateInput = page.locator(
      "//label[normalize-space()='From Date']/following::input[1]",
    );
    this.toDateInput = page.locator(
      "//label[normalize-space()='To Date']/following::input[1]",
    );
    this.includeDropdown = page.locator(
      "//label[normalize-space()='Include']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.dropdownOptions = page.locator(".oxd-select-option");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.resultsMessage = page
      .locator(".oxd-text--span")
      .filter({ hasText: /Records Found|No Records Found/i });
    this.eventNameInput = page.locator(
      "//label[normalize-space()='Event Name']/following::input[1]",
    );
    this.expenseTypeNameInput = page.locator(
      "//label[normalize-space()='Name']/following::input[1]",
    );
    this.cancelButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
  }

  async openClaim() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewClaimModule",
    );
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
  }

  async selectEmployee(searchText: string, expectedName?: string) {
    return this.selectAutocompleteSuggestion(
      this.employeeNameInput,
      searchText,
      expectedName,
    );
  }

  async fillReferenceId(referenceId: string) {
    await this.fillInput(this.referenceIdInput, referenceId);
  }

  async getFirstClaimIdentity(): Promise<{
    employeeName: string;
    referenceId: string;
  }> {
    const firstDataRow = this.page.getByRole("row").nth(1);
    await expect(firstDataRow).toBeVisible({ timeout: 30000 });
    const cells = firstDataRow.getByRole("cell");

    return {
      referenceId: (await cells.nth(0).innerText()).trim(),
      employeeName: (await cells.nth(1).innerText()).trim(),
    };
  }

  async selectReferenceId(searchText: string) {
    return this.selectAutocompleteSuggestion(this.referenceIdInput, searchText);
  }

  async selectEventName(value: string) {
    await this.selectFilterOption(this.eventNameDropdown, value);
  }

  async selectStatus(value: string) {
    await this.selectFilterOption(this.statusDropdown, value);
  }

  async selectInclude(value: string) {
    await this.selectFilterOption(this.includeDropdown, value);
  }

  async fillDateFilters(fromDate: string, toDate: string) {
    for (const [input, date] of [
      [this.fromDateInput, fromDate],
      [this.toDateInput, toDate],
    ] as const) {
      await expect(input).toBeVisible({ timeout: 30000 });
      await input.click();
      await input.press("ControlOrMeta+A");
      await input.press("Backspace");
      await input.pressSequentially(date);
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
    await expect(this.referenceIdInput).toHaveValue("");
    await expect(this.fromDateInput).toHaveValue("");
    await expect(this.toDateInput).toHaveValue("");
    await expect(this.eventNameDropdown).toContainText("-- Select --");
    await expect(this.statusDropdown).toContainText("-- Select --");
    await expect(this.includeDropdown).toContainText("-- Select --");
  }

  async openSubmitClaim() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/submitClaim",
    );
    await expect(
      this.page.getByRole("heading", { name: "Create Claim Request" }),
    ).toBeVisible({ timeout: 30000 });
  }

  async openMyClaims() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewClaim",
    );
    await expect(this.page).toHaveURL(/\/claim\/viewClaim$/);
    await expect(
      this.page.getByRole("heading", { name: "My Claims" }),
    ).toBeVisible({ timeout: 30000 });
  }

  async openAssignClaim() {
    await this.assignClaimButton.click();
    await expect(
      this.page.getByRole("heading", { name: "Create Claim Request" }),
    ).toBeVisible({ timeout: 30000 });
  }

  async openFirstClaimDetails() {
    await expect(this.firstViewDetailsButton).toBeVisible({ timeout: 30000 });
    await this.firstViewDetailsButton.click();
    await expect(this.page).toHaveURL(
      /\/claim\/(?:assignClaim|submitClaim)\/id\/\d+$/,
    );
    await expect(
      this.page.getByRole("heading", { name: /Assign Claim|Submit Claim/ }),
    ).toBeVisible();
    await expect(
      this.page.getByRole("heading", { name: "Expenses" }),
    ).toBeVisible();
    await expect(this.page.getByRole("button", { name: "Back" })).toBeVisible();
  }

  async openEvents(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewEvents",
    );
    await expect(
      this.page.getByRole("heading", { name: "Events", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.resultsMessage).toBeVisible({ timeout: 30000 });
  }

  async openAddEvent(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/saveEvents",
    );
    await expect(
      this.page.getByRole("heading", { name: "Add Event", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.eventNameInput).toBeVisible();
  }

  async openEditEvent(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/saveEvents/2",
    );
    await expect(
      this.page.getByRole("heading", { name: "Edit Event", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.eventNameInput).toBeVisible();
  }

  async openExpenseTypes(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/viewExpense",
    );
    await expect(
      this.page.getByRole("heading", { name: "Expense Types", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.resultsMessage).toBeVisible({ timeout: 30000 });
  }

  async openAddExpenseType(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/saveExpense",
    );
    await expect(
      this.page.getByRole("heading", { name: "Add Expense Type", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.expenseTypeNameInput).toBeVisible();
  }

  async openEditExpenseType(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/claim/saveExpense/2",
    );
    await expect(
      this.page.getByRole("heading", { name: "Edit Expense Type", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.expenseTypeNameInput).toBeVisible();
  }

  private async selectFilterOption(dropdown: Locator, value: string) {
    await this.selectDropdownOption(dropdown, this.dropdownOptions, value);
    await expect(dropdown).toContainText(value);
  }

  async selectFirstFilterOption(dropdown: Locator) {
    await expect(dropdown).toBeVisible({ timeout: 30000 });
    await dropdown.click();
    const option = this.dropdownOptions
      .filter({ hasNotText: /^-- Select --$/ })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    await expect(dropdown).toContainText(value);
    return value;
  }

  private async selectAutocompleteSuggestion(
    input: Locator,
    searchText: string,
    expectedValue?: string,
  ) {
    await this.fillInput(input, searchText);
    const suggestions = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasNotText: /No Records Found|Searching/ });
    const suggestion = expectedValue
      ? suggestions.filter({
          hasText: new RegExp(
            `^${this.escapeClaimRegExp(expectedValue.trim().replace(/\s+/g, " ")).replace(/\s+/g, "\\s+")}$`,
          ),
        })
      : suggestions.first();

    await expect(suggestion).toBeVisible({ timeout: 30000 });
    const selectedValue = (await suggestion.innerText()).trim();
    await input.press("ArrowDown");
    await input.press("Enter");
    const normalizedValue = selectedValue.replace(/\s+/g, " ");
    const selectedValuePattern = new RegExp(
      `^${this.escapeClaimRegExp(normalizedValue).replace(/\s+/g, "\\s+")}$`,
    );
    await expect(input).toHaveValue(selectedValuePattern);
    return selectedValue;
  }

  private escapeClaimRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}