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
  readonly resultsMessage: Locator;
  readonly assignEmployeeInput: Locator;
  readonly assignLeaveTypeDropdown: Locator;
  readonly assignFromDateInput: Locator;
  readonly assignToDateInput: Locator;
  readonly assignCommentsInput: Locator;
  readonly assignButton: Locator;
  readonly workWeekHeading: Locator;
  readonly workWeekDayDropdowns: Locator;
  readonly leaveTypesHeading: Locator;
  readonly leaveTypeRows: Locator;
  readonly addLeaveTypeButton: Locator;
  readonly addLeaveTypeHeading: Locator;
  readonly editLeaveTypeHeading: Locator;
  readonly leaveTypeNameInput: Locator;
  readonly cancelButton: Locator;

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
    this.resultsMessage = page
      .locator(".oxd-text--span")
      .filter({ hasText: /(?:No Records Found|\(\d+\)\s+Records? Found)/i });
    this.assignEmployeeInput = page.locator(
      "//label[normalize-space()='Employee Name']/following::input[1]",
    );
    this.assignLeaveTypeDropdown = page.locator(
      "//label[normalize-space()='Leave Type']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.assignFromDateInput = page.locator(
      "//label[normalize-space()='From Date']/following::input[1]",
    );
    this.assignToDateInput = page.locator(
      "//label[normalize-space()='To Date']/following::input[1]",
    );
    this.assignCommentsInput = page.locator(
      "//label[normalize-space()='Comments']/following::textarea[1]",
    );
    this.assignButton = page.getByRole("button", { name: "Assign", exact: true });
    this.workWeekHeading = page.getByText("Work Week", { exact: true });
    this.workWeekDayDropdowns = page.locator(".oxd-select-text");
    this.leaveTypesHeading = page.getByRole("heading", {
      name: "Leave Types",
      exact: true,
    });
    this.leaveTypeRows = page.locator(".oxd-table-body .oxd-table-row");
    this.addLeaveTypeButton = page
      .locator(".orangehrm-header-container")
      .getByRole("button", { name: /Add/ });
    this.addLeaveTypeHeading = page.getByRole("heading", {
      name: "Add Leave Type",
      exact: true,
    });
    this.editLeaveTypeHeading = page.getByRole("heading", {
      name: "Edit Leave Type",
      exact: true,
    });
    this.leaveTypeNameInput = page.locator(
      "//label[normalize-space()='Name']/following::input[1]",
    );
    this.cancelButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
  }

  async openLeaveList() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/leave/viewLeaveModule",
    );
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
    await expect(this.searchButton).toBeEnabled({ timeout: 60000 });
    await this.searchButton.click();
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 60000,
    });
    await expect(this.resultsMessage).toBeVisible({ timeout: 60000 });
  }

  async openAssignLeave(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/leave/assignLeave",
    );
    await expect(
      this.page.getByRole("heading", { name: "Assign Leave", exact: true }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.assignEmployeeInput).toBeVisible();
    await expect(this.assignLeaveTypeDropdown).toBeVisible();
  }

  async openWorkWeek(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/leave/defineWorkWeek",
    );
    await expect(this.workWeekHeading).toBeVisible({ timeout: 60000 });
    await expect(this.workWeekDayDropdowns).toHaveCount(7);
  }

  async openLeaveTypes(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/leave/leaveTypeList",
    );
    await expect(this.leaveTypesHeading).toBeVisible({ timeout: 60000 });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openAddLeaveType(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/leave/defineLeaveType",
    );
    await expect(this.addLeaveTypeHeading).toBeVisible({ timeout: 60000 });
    await expect(this.leaveTypeNameInput).toBeVisible();
  }

  async openFirstLeaveTypeForEdit(): Promise<void> {
    await this.openLeaveTypes();
    const editButton = this.leaveTypeRows
      .first()
      .locator("button:has(i.bi-pencil-fill)");
    await expect(editButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/leave\/defineLeaveType\/\d+$/, {
        timeout: 60000,
      }),
      editButton.click(),
    ]);
    await expect(this.editLeaveTypeHeading).toBeVisible({ timeout: 30000 });
    await expect(this.leaveTypeNameInput).toBeVisible();
  }

  private escapeLeaveStatusRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}