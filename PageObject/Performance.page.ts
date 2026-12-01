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
  readonly trackerRows: Locator;
  readonly firstTrackerEditButton: Locator;
  readonly firstTrackerViewButton: Locator;
  readonly trackerNameInput: Locator;
  readonly trackerReviewersInput: Locator;
  readonly addTrackerHeading: Locator;
  readonly editTrackerHeading: Locator;
  readonly employeeTrackersHeading: Locator;
  readonly myTrackersHeading: Locator;
  readonly trackerLogsHeading: Locator;
  readonly addTrackerLogButton: Locator;
  readonly myReviewsHeading: Locator;
  readonly addReviewHeading: Locator;
  readonly supervisorReviewerInput: Locator;
  readonly reviewStartDateInput: Locator;
  readonly reviewEndDateInput: Locator;
  readonly dueDateInput: Locator;
  readonly kpiHeading: Locator;
  readonly addKpiHeading: Locator;
  readonly editKpiHeading: Locator;
  readonly kpiRows: Locator;
  readonly firstKpiEditButton: Locator;
  readonly kpiNameInput: Locator;
  readonly kpiJobTitleDropdown: Locator;
  readonly kpiMinimumRatingInput: Locator;
  readonly kpiMaximumRatingInput: Locator;
  readonly cancelButton: Locator;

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
    this.trackerRows = page.locator(".oxd-table-body .oxd-table-row");
    this.firstTrackerEditButton = this.trackerRows
      .first()
      .locator("button:has(i.bi-pencil-fill)");
    this.firstTrackerViewButton = this.trackerRows
      .first()
      .getByRole("button", { name: "View" });
    this.trackerNameInput = page.locator(
      "//label[normalize-space()='Tracker Name']/following::input[1]",
    );
    this.trackerReviewersInput = page.locator(
      "//label[normalize-space()='Reviewers']/following::input[1]",
    );
    this.addTrackerHeading = page.getByRole("heading", {
      name: "Add Performance Tracker",
      exact: true,
    });
    this.editTrackerHeading = page.getByRole("heading", {
      name: "Edit Performance Tracker",
      exact: true,
    });
    this.employeeTrackersHeading = page.getByRole("heading", {
      name: "Employee Performance Trackers",
      exact: true,
    });
    this.myTrackersHeading = page.getByRole("heading", {
      name: "My Performance Trackers",
      exact: true,
    });
    this.trackerLogsHeading = page.getByRole("heading", {
      name: "Tracker Logs",
      exact: true,
    });
    this.addTrackerLogButton = page.getByRole("button", {
      name: /Add Log/,
    });
    this.myReviewsHeading = page.getByRole("heading", {
      name: "My Reviews",
      exact: true,
    });
    this.addReviewHeading = page.getByRole("heading", {
      name: "Add Review",
      exact: true,
    });
    this.supervisorReviewerInput = page.locator(
      "//label[normalize-space()='Supervisor Reviewer']/following::input[1]",
    );
    this.reviewStartDateInput = page.locator(
      "//label[normalize-space()='Review Period Start Date']/following::input[1]",
    );
    this.reviewEndDateInput = page.locator(
      "//label[normalize-space()='Review Period End Date']/following::input[1]",
    );
    this.dueDateInput = page.locator(
      "//label[normalize-space()='Due Date']/following::input[1]",
    );
    this.kpiHeading = page.getByRole("heading", {
      name: /Key Performance Indicators(?: for Job Title)?/i,
    });
    this.addKpiHeading = page.getByText("Add Key Performance Indicator", {
      exact: true,
    });
    this.editKpiHeading = page.getByText("Edit Key Performance Indicator", {
      exact: true,
    });
    this.kpiRows = page.locator(".oxd-table-body .oxd-table-row");
    this.firstKpiEditButton = this.kpiRows
      .first()
      .locator("button:has(i.bi-pencil-fill)");
    this.kpiNameInput = page.locator(
      "//label[normalize-space()='Key Performance Indicator']/following::input[1]",
    );
    this.kpiJobTitleDropdown = page.locator(
      "//label[normalize-space()='Job Title']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.kpiMinimumRatingInput = page.locator(
      "//label[normalize-space()='Minimum Rating']/following::input[1]",
    );
    this.kpiMaximumRatingInput = page.locator(
      "//label[normalize-space()='Maximum Rating']/following::input[1]",
    );
    this.cancelButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
  }

  async openPerformance() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewPerformanceModule",
    );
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
            `^${this.escapePerformanceRegExp(expectedName.trim().replace(/\s+/g, " ")).replace(/\s+/g, "\\s+")}$`,
          ),
        })
      : suggestions.first();
    await expect(suggestion).toBeVisible({ timeout: 30000 });
    const selectedName = (await suggestion.innerText()).trim().replace(/\s+/g, " ");
    await this.employeeNameInput.press("ArrowDown");
    await this.employeeNameInput.press("Enter");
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

  async openPerformanceTrackers(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewPerformanceTracker",
    );
    await expect(
      this.page.getByRole("heading", {
        name: "Performance Trackers",
        exact: true,
      }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openAddPerformanceTracker(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/addPerformanceTracker",
    );
    await expect(this.addTrackerHeading).toBeVisible({ timeout: 60000 });
    await expect(this.trackerNameInput).toBeVisible();
    await expect(this.trackerReviewersInput).toBeVisible();
  }

  async openFirstPerformanceTrackerForEdit(): Promise<void> {
    await this.openPerformanceTrackers();
    await expect(this.firstTrackerEditButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/performance\/addPerformanceTracker\/\d+$/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.firstTrackerEditButton.click(),
    ]);
    await expect(this.editTrackerHeading).toBeVisible({ timeout: 30000 });
    await expect(this.trackerNameInput).toBeVisible();
  }

  async openEmployeeTrackers(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewEmployeePerformanceTrackerList",
    );
    await expect(this.employeeTrackersHeading).toBeVisible({
      timeout: 60000,
    });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openMyTrackers(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/viewMyPerformanceTrackerList",
    );
    await expect(this.myTrackersHeading).toBeVisible({ timeout: 60000 });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openFirstTrackerLogs(isMyTracker = false): Promise<void> {
    await expect(this.firstTrackerViewButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(
        isMyTracker
          ? /performance\/addPerformanceTrackerLog\/trackId\/\d+\?mode=my/
          : /performance\/addPerformanceTrackerLog\/trackId\/\d+$/,
        { timeout: 60000, waitUntil: "domcontentloaded" },
      ),
      this.firstTrackerViewButton.click(),
    ]);
    await expect(this.trackerLogsHeading).toBeVisible({ timeout: 60000 });
    await expect(this.addTrackerLogButton).toBeVisible({ timeout: 60000 });
  }

  async openMyReviews(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/myPerformanceReview",
    );
    await expect(this.myReviewsHeading).toBeVisible({ timeout: 60000 });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openAddReview(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/saveReview",
    );
    await expect(this.addReviewHeading).toBeVisible({ timeout: 60000 });
    await expect(this.supervisorReviewerInput).toBeVisible();
    await expect(this.reviewStartDateInput).toBeVisible();
    await expect(this.reviewEndDateInput).toBeVisible();
    await expect(this.dueDateInput).toBeVisible();
  }

  async openKpis(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/searchKpi",
    );
    await expect(this.kpiHeading).toBeVisible({ timeout: 60000 });
    await expect(this.page.locator(".oxd-table")).toBeVisible({
      timeout: 30000,
    });
  }

  async openAddKpi(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/performance/saveKpi",
    );
    await expect(this.addKpiHeading).toBeVisible({ timeout: 60000 });
    await expect(this.kpiNameInput).toBeVisible();
    await expect(this.kpiJobTitleDropdown).toBeVisible();
    await expect(this.kpiMinimumRatingInput).toBeVisible();
    await expect(this.kpiMaximumRatingInput).toBeVisible();
  }

  async openFirstKpiForEdit(): Promise<void> {
    await this.openKpis();
    await expect(this.firstKpiEditButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/performance\/saveKpi\/\d+$/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.firstKpiEditButton.click(),
    ]);
    await expect(this.editKpiHeading).toBeVisible({ timeout: 30000 });
  }

  private escapePerformanceRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
