import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class TimePage extends BasePage {
  readonly timeMenu!: Locator;
  readonly topbarMenu!: Locator;
  readonly timesheetsMenu!: Locator;
  readonly employeeTimesheetsMenuItem!: Locator;
  readonly myTimesheetsMenuItem!: Locator;

  readonly projectsHeading: Locator;
  readonly projectsRecordsMessage: Locator;
  readonly projectRows: Locator;
  readonly projectAddButton: Locator;
  readonly addProjectHeading: Locator;
  readonly editProjectHeading: Locator;
  readonly projectNameInput: Locator;
  readonly projectCustomerNameInput: Locator;
  readonly projectDescriptionInput: Locator;
  readonly projectAdminInput: Locator;
  readonly activitiesHeading: Locator;
  readonly activityRows: Locator;

  readonly customersHeading: Locator;
  readonly customersRecordsMessage: Locator;
  readonly customerRows: Locator;
  readonly customerAddButton: Locator;
  readonly addCustomerHeading: Locator;
  readonly editCustomerHeading: Locator;
  readonly customerNameInput: Locator;
  readonly customerDescriptionInput: Locator;
  readonly cancelFormButton: Locator;

    // ==========================================
  // MY TIMESHEET LOCATORS
  // ==========================================

  readonly myTimesheetHeading!: Locator;
  public readonly editMyTimesheetHeading!: Locator;
  
  
 
    // ==========================================
  // EDIT TIMESHEET LOCATORS
  
  // ==========================================

  readonly addTimesheetRowButton!: Locator;
  readonly projectHintInput!: Locator;
  readonly myTimesheetPeriodInput!: Locator;
  readonly myTimesheetPreviousPeriodButton!: Locator;
  readonly myTimesheetNextPeriodButton!: Locator;
  readonly myTimesheetStatus!: Locator;
  readonly editMyTimesheetButton =
  this.page.getByRole('button', { name: 'Edit' });

  readonly saveTimesheetButton: Locator;
  readonly myTimesheetProjectInput: Locator;
  readonly timesheetActivityDropdown: Locator;
  readonly timesheetActivityOptions: Locator;
  readonly timesheetDurationInputs: Locator;
  readonly submitTimesheetButton =
  this.page.getByRole('button', { name: 'Submit' });

  // ==========================================
  // EMPLOYEE TIMESHEET LOCATORS
  // ==========================================

  readonly employeeTimesheetSubmitButton: Locator;
  readonly employeeTimesheetPeriodInput: Locator;
  readonly previousTimesheetPeriodButton: Locator;
  readonly nextTimesheetPeriodButton: Locator;
  readonly myTimesheetCalendarButton: Locator;
  
  
  // ==========================================
// ATTENDANCE LOCATORS
// ==========================================

readonly attendanceMenu: Locator;
readonly employeeRecordsMenuItem: Locator;
readonly myAttendanceMenuItem: Locator;
readonly attendanceHeading: Locator;
readonly myAttendanceHeading: Locator;
readonly attendanceEditHeading: Locator;
readonly attendanceSaveButton: Locator;
readonly selectEmployeeHeading: Locator;
readonly pendingTimesheetHeading: Locator;
readonly addAttendanceRecordButton: Locator;
readonly employeeTimesheetHeading: Locator;
readonly employeeTimesheetStatus: Locator;
readonly employeeTimesheetEditButton: Locator;
readonly employeeTimesheetTable: Locator;
readonly noTimesheetsMessage: Locator;
readonly employeeTimesheetResult: Locator;
readonly pendingTimesheetRows: Locator;
readonly filterHeader: Locator;
readonly filterToggle: Locator;
readonly employeeNameInput: Locator;
readonly dateInput: Locator;
readonly viewButton: Locator;
readonly attendanceTable: Locator;
readonly attendanceAddButton: Locator;
readonly punchInHeading: Locator;
readonly punchOutHeading: Locator;
readonly punchInDateInput: Locator;
readonly punchInTimeInput: Locator;
readonly punchInNoteInput: Locator;
readonly punchInButton: Locator;
readonly punchOutButton: Locator;
readonly punchInSuccessToast: Locator;
readonly attendanceRecordRows: Locator;
readonly myAttendanceRecordRows: Locator;
readonly attendanceResultsMessage: Locator;
readonly projectInput = this.page.locator("input[placeholder='Type for hints...']");
readonly activityDropdown = this.page.locator(".oxd-select-text");
readonly activityOption = this.page.locator(".oxd-select-dropdown div").first();
readonly timeInputs = this.page.locator("input.oxd-input");

readonly configurationMenuItem: Locator;
readonly attendanceConfigurationHeading: Locator;
readonly attendanceConfigurationSwitches: Locator;
readonly configurationSaveButton: Locator;
readonly saveButton: Locator;


  constructor(page: Page) {
    super(page);

    this.timeMenu = page.getByRole("link", { name: "Time" });
    this.topbarMenu = page.getByRole("navigation", { name: "Topbar Menu" });
    this.timesheetsMenu = this.topbarMenu.getByText("Timesheets", {
      exact: true,
    });

    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.employeeTimesheetsMenuItem = page.getByRole("menuitem", {
      name: "Employee Timesheets",
    });
    this.myTimesheetsMenuItem = page.getByRole("menuitem", {
      name: "My Timesheets",
    });
    this.projectsHeading = page.getByText("Projects", { exact: true });
    this.projectsRecordsMessage = page.getByText(
      /\(\d+\) Records Found|No Records Found/i,
    );
    this.projectRows = page.locator(".oxd-table-body .oxd-table-row");
    this.projectAddButton = page.getByRole("button", { name: /Add/ }).first();
    this.addProjectHeading = page.getByText("Add Project", { exact: true });
    this.editProjectHeading = page.getByText("Edit Project", { exact: true });
    const projectFormFields = page.locator(".oxd-form").first().getByRole("textbox");
    this.projectNameInput = projectFormFields.nth(0);
    this.projectCustomerNameInput = projectFormFields.nth(1);
    this.projectDescriptionInput = projectFormFields.nth(2);
    this.projectAdminInput = projectFormFields.nth(3);
    this.activitiesHeading = page.getByText("Activities", { exact: true });
    this.activityRows = page.locator(".oxd-table-body .oxd-table-row");

    this.customersHeading = page.getByText("Customers", { exact: true });
    this.customersRecordsMessage = page.getByText(
      /\(\d+\) Records Found|No Records Found/i,
    );
    this.customerRows = page.locator(".oxd-table-body .oxd-table-row");
    this.customerAddButton = page.getByRole("button", { name: /Add/ }).first();
    this.addCustomerHeading = page.getByText("Add Customer", {
      exact: true,
    });
    this.editCustomerHeading = page.getByText("Edit Customer", {
      exact: true,
    });
    const customerFormFields = page.locator(".oxd-form").first().getByRole("textbox");
    this.customerNameInput = customerFormFields.nth(0);
    this.customerDescriptionInput = customerFormFields.nth(1);
    this.cancelFormButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
    this.myTimesheetHeading = page.getByRole("heading", {
      name: "My Timesheet",
    });
    

    this.addTimesheetRowButton = page
      .getByText("Add Row", { exact: true })
      .locator("..")
      .getByRole("button");


this.projectHintInput = page.getByPlaceholder("Type for hints...");
    this.editMyTimesheetHeading = page.getByRole("heading", {
      name: "Edit Timesheet",
    });
    this.myTimesheetPeriodInput = page.locator(
      "input[placeholder='yyyy-dd-mm']",
    );


    this.myTimesheetPreviousPeriodButton = page.locator(
  "button.orangehrm-timeperiod-icon[class*='--prev']",
);

this.myTimesheetNextPeriodButton = page.locator(
  "button.orangehrm-timeperiod-icon[class*='--next']",
);


    this.myTimesheetStatus = page.getByText(/^Status:/);
    this.editMyTimesheetButton = page.getByRole("button", {
      name: "Edit",
      exact: true,
    });
    this.saveTimesheetButton = page.getByRole("button", {
      name: "Save",
      exact: true,
    });
    this.myTimesheetProjectInput = page.getByPlaceholder("Type for hints...");
    this.timesheetActivityDropdown = page
      .locator(".orangehrm-timesheet-table-body .oxd-select-text")
      .first();
    this.timesheetActivityOptions = page.locator(".oxd-select-option");
    this.timesheetDurationInputs = page.locator(
      "tbody.orangehrm-timesheet-table-body tr:first-child td[class*='--duration-input'] input",
    );
    this.employeeTimesheetSubmitButton = page.getByRole("button", {
      name: "Submit",
      exact: true,
    });
    this.employeeTimesheetPeriodInput = page.locator(
      "input[placeholder='yyyy-dd-mm']",
    );
    this.previousTimesheetPeriodButton = page.locator(
      "button.orangehrm-timeperiod-icon[class*='--prev']",
    );
    this.nextTimesheetPeriodButton = page.locator(
      "button.orangehrm-timeperiod-icon[class*='--next']",
    );

    this.myTimesheetCalendarButton = page.locator(
    "button:has(i.bi-calendar)"
  );
    this.attendanceMenu = this.topbarMenu.getByText("Attendance", {
      exact: true,
    });
    this.myAttendanceMenuItem = page.getByRole("menuitem", {
      name: "My Records",
    });
    this.employeeRecordsMenuItem = page.getByRole("menuitem", {
      name: "Employee Records",
    });
    this.myAttendanceHeading = page.getByRole("heading", {
      name: "My Attendance Records",
    });
    this.attendanceHeading = page.getByRole("heading", {
      name: "Employee Attendance Records",
    });

    this.addAttendanceRecordButton = page.getByRole("button", {
  name: "Add",
});
    this.attendanceEditHeading = page.getByRole("heading", {
      name: "Edit Attendance Records",
    });
    this.attendanceSaveButton = page
      .locator("form:visible")
      .getByRole("button", { name: "Save", exact: true });
    this.selectEmployeeHeading = page.getByRole("heading", {
      name: "Select Employee",
    });
    this.pendingTimesheetHeading = page.getByText(
      "Timesheets Pending Action",
      { exact: true },
    );
    this.employeeTimesheetHeading = page.getByRole("heading", {
      name: /^Timesheet for /,
    });
    this.employeeTimesheetStatus = page.getByText(/^Status:/);
    this.employeeTimesheetEditButton = page.getByRole("button", {
      name: "Edit",
      exact: true,
    });
    this.employeeTimesheetTable = page.locator(
  "tr.orangehrm-timesheet-table-body-row"
);

this.noTimesheetsMessage = page.getByText(
  "No Timesheets Found",
  { exact: true }
);

this.employeeTimesheetResult = this.employeeTimesheetTable.first();
    this.pendingTimesheetRows = page.locator(
      ".oxd-table-body .oxd-table-row",
    );
    this.filterHeader = page.locator(".oxd-table-filter-header");
    this.filterToggle = this.filterHeader.getByRole("button");
    this.employeeNameInput = page.locator(
      "//div[contains(@class,'oxd-input-group')][.//*[normalize-space()='Employee Name']]//input",
    );
    this.dateInput = page.locator(
      "//div[contains(@class,'oxd-input-group')][.//*[normalize-space()='Date*' or normalize-space()='Date']]//input",
    );
    this.viewButton = page
      .locator("form")
      .getByRole("button", { name: "View", exact: true });
    this.attendanceTable = page.locator(".oxd-table");
    this.attendanceAddButton = page.getByRole("button", { name: /Add/i });
    this.punchInHeading = page.getByRole("heading", {
      name: "Punch In",
      exact: true,
    });
    this.punchOutHeading = page.getByRole("heading", {
      name: "Punch Out",
      exact: true,
    });
    this.punchInDateInput = page.getByPlaceholder("yyyy-dd-mm");
    this.punchInTimeInput = page.getByPlaceholder("hh:mm");
    this.punchInNoteInput = page.getByPlaceholder("Type here");
    this.punchInButton = page.getByRole("button", {
      name: "In",
      exact: true,
    });
    this.punchOutButton = page.getByRole("button", {
      name: "Out",
      exact: true,
    });
    this.punchInSuccessToast = page.getByText("Successfully Saved", {
      exact: true,
    });
    this.attendanceRecordRows = page
      .getByRole("row")
      .filter({ has: page.getByRole("button", { name: "View", exact: true }) });
    this.myAttendanceRecordRows = page.locator(
      ".oxd-table-body .oxd-table-row",
    );
    this.attendanceResultsMessage = page
      .getByText(/\(\d+\) Records Found|No Records Found/i)
      .first();


this.attendanceConfigurationHeading = page.getByRole("heading", {
  name: "Attendance Configuration",
});
this.attendanceConfigurationSwitches = page.locator(".oxd-switch-input");

this.configurationSaveButton = page.getByRole("button", {
  name: "Save",
  exact: true,
});

this.configurationMenuItem = page.getByRole("menuitem", {
  name: "Configuration",
});

this.saveTimesheetButton = page.getByRole("button", {
  name: "Save",
  exact: true,
});

  }

  

  async fillWeekTimesheet() {
  const inputs = this.page.locator("//input[@class='oxd-input oxd-input--active']");

  await inputs.nth(0).fill("08:00"); // Mon
  await inputs.nth(1).fill("08:00"); // Tue
  await inputs.nth(2).fill("08:00"); // Wed
  await inputs.nth(3).fill("08:00"); // Thu
  await inputs.nth(4).fill("08:00"); // Fri
  await inputs.nth(5).fill("08:00"); // Sat
  await inputs.nth(6).fill("08:00"); // Sun
  
}


  async openEmployeeAttendanceRecords() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/attendance/viewAttendanceRecord",
    );
    await expect(this.page).toHaveURL(/attendance\/viewAttendanceRecord/, {
      timeout: 60000,
    });
    await expect(this.attendanceHeading).toBeVisible({ timeout: 60000 });

    if (!(await this.employeeNameInput.isVisible())) {
      await this.filterToggle.click();
    }
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
    await expect(this.dateInput).toBeVisible({ timeout: 30000 });
  }

  async openMyAttendanceRecords() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/attendance/viewMyAttendanceRecord",
    );
    await expect(this.page).toHaveURL(/attendance\/viewMyAttendanceRecord/, {
      timeout: 60000,
    });
    await expect(this.myAttendanceHeading).toBeVisible({ timeout: 60000 });
    await expect(this.dateInput).toBeVisible({ timeout: 30000 });
  }

  async openAttendanceConfiguration() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/attendance/configure",
    );
    await expect(this.page).toHaveURL(/attendance\/configure/, {
      timeout: 60000,
    });
    await expect(this.attendanceConfigurationHeading).toBeVisible({
      timeout: 60000,
    });
  }

  async openProjects(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewProjects",
    );
    await expect(this.page).toHaveURL(/time\/viewProjects/, {
      timeout: 60000,
    });
    await expect(this.projectsHeading).toBeVisible({ timeout: 30000 });
  }

  async openAddProjectForm(): Promise<void> {
    await this.openProjects();
    await this.projectAddButton.click();
    await expect(this.page).toHaveURL(/time\/saveProject$/i, {
      timeout: 60000,
    });
    await expect(this.addProjectHeading).toBeVisible({ timeout: 30000 });
  }

  async openFirstProjectForEdit(): Promise<void> {
    const row = this.projectRows.first();
    await expect(row).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/time\/saveProject\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      row.locator("button:has(i.bi-pencil-fill)").click(),
    ]);
    await expect(this.editProjectHeading).toBeVisible({ timeout: 30000 });
  }

  async openCustomers(): Promise<void> {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewCustomers",
    );
    await expect(this.page).toHaveURL(/time\/viewCustomers/, {
      timeout: 60000,
    });
    await expect(this.customersHeading).toBeVisible({ timeout: 30000 });
  }

  async openAddCustomerForm(): Promise<void> {
    await this.openCustomers();
    await this.customerAddButton.click();
    await expect(this.page).toHaveURL(/time\/addCustomer$/i, {
      timeout: 60000,
    });
    await expect(this.addCustomerHeading).toBeVisible({ timeout: 30000 });
  }

  async openFirstCustomerForEdit(): Promise<void> {
    const row = this.customerRows.first();
    await expect(row).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/time\/addCustomer\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      row.locator("button:has(i.bi-pencil-fill)").click(),
    ]);
    await expect(this.editCustomerHeading).toBeVisible({ timeout: 30000 });
  }

  async openEmployeeTimesheets() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewEmployeeTimesheet",
    );
    await expect(this.page).toHaveURL(/time\/viewEmployeeTimesheet/, {
      timeout: 60000,
    });
    await expect(this.selectEmployeeHeading).toBeVisible({ timeout: 60000 });
    await expect(this.employeeNameInput).toBeVisible({ timeout: 30000 });
    await expect(this.viewButton).toBeVisible({ timeout: 30000 });
  }

  async fillTimesheetDetails() {
  await this.projectInput.click();
  await this.projectInput.fill("Apache Software Foundation - ASF - Phase 1");

  await this.page.keyboard.press("ArrowDown");
  await this.page.keyboard.press("Enter");

  await this.activityDropdown.click();

  await this.page.locator(".oxd-select-dropdown div")
    .filter({ hasText: "Development" })
    .click();

  const hourBoxes = await this.page.locator(
    "table input.oxd-input"
  ).all();

  for (const box of hourBoxes.slice(0, 7)) {
    await box.click();
    await box.fill("8");
  }
}

  

  async openMyTimesheet() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewMyTimesheet",
    );
    await expect(this.page).toHaveURL(/time\/viewMyTimesheet/, {
      timeout: 60000,
    });
    await expect(this.myTimesheetHeading).toBeVisible({ timeout: 60000 });
    await expect(this.myTimesheetPeriodInput).toBeVisible({ timeout: 30000 });
    await expect(this.myTimesheetStatus).toBeVisible({ timeout: 30000 });
    await expect(this.editMyTimesheetButton).toBeVisible({ timeout: 30000 });
  }
  


  // ==========================================
  // MY TIMESHEET - PERIOD NAVIGATION
  // ==========================================

  async openMyTimesheetPage() {
    await this.openMyTimesheet();

    await expect(this.myTimesheetHeading).toBeVisible({
      timeout: 60000,
    });
  }
  

  // ==========================================
  // GET CURRENT TIMESHEET PERIOD
  // ==========================================

  async getMyTimesheetPeriod(): Promise<string> {
    await expect(this.myTimesheetPeriodInput).toBeVisible({
      timeout: 30000,
    });

    return (await this.myTimesheetPeriodInput.inputValue()).trim();
  }
  

  // ==========================================
  // CLICK PREVIOUS TIMESHEET PERIOD
  // ==========================================

  async clickPreviousTimesheetPeriod() {
    const previousPeriod = await this.getMyTimesheetPeriod();

    await expect(this.myTimesheetPreviousPeriodButton).toBeVisible({
      timeout: 30000,
    });
    

    await this.myTimesheetPreviousPeriodButton.click();

    await expect.poll(
      async () => await this.getMyTimesheetPeriod(),
      { timeout: 30000 }
    ).not.toBe(previousPeriod);
  }
  

  // ==========================================
  // CLICK NEXT TIMESHEET PERIOD
  // ==========================================

  async clickNextTimesheetPeriod() {
    const previousPeriod = await this.getMyTimesheetPeriod();

    await expect(this.myTimesheetNextPeriodButton).toBeVisible({
      timeout: 30000,
    });
    

    await this.myTimesheetNextPeriodButton.click();

    await expect.poll(
      async () => await this.getMyTimesheetPeriod(),
      { timeout: 30000 }
    ).not.toBe(previousPeriod);
  }
  

  // ==========================================
  // FILL TIMESHEET PERIOD
  // ==========================================
  

  async fillMyTimesheetPeriod(date: string) {
    await expect(this.myTimesheetPeriodInput).toBeVisible({
      timeout: 30000,
    });

    await expect(this.myTimesheetPeriodInput).toBeEditable();

    await this.myTimesheetPeriodInput.fill(date);
  }

  // ==========================================
  // MY TIMESHEET - DATE NAVIGATION AND EDIT
  // ==========================================

  async clickPreviousMyTimesheetPeriod() {
    await expect(this.myTimesheetPreviousPeriodButton).toBeVisible({
      timeout: 60000,
    });

    const previousPeriod = await this.myTimesheetPeriodInput.inputValue();

    await this.myTimesheetPreviousPeriodButton.click();

    await expect.poll(
      () => this.myTimesheetPeriodInput.inputValue(),
      { timeout: 30000 }
    ).not.toBe(previousPeriod);
  }

  async clickNextMyTimesheetPeriod() {
    await expect(this.myTimesheetNextPeriodButton).toBeVisible({
      timeout: 60000,
    });

    const previousPeriod = await this.myTimesheetPeriodInput.inputValue();

    await this.myTimesheetNextPeriodButton.click();

    await expect.poll(
      () => this.myTimesheetPeriodInput.inputValue(),
      { timeout: 30000 }
    ).not.toBe(previousPeriod);
  }

  async clickEditMyTimesheetButton() {
  await this.editMyTimesheetButton.waitFor({
    state: 'visible',
    timeout: 30000,
  });

  await this.editMyTimesheetButton.scrollIntoViewIfNeeded();
  await this.editMyTimesheetButton.click();
  await expect(this.editMyTimesheetHeading).toBeVisible({ timeout: 60000 });
}

async clickSubmitTimesheetButton() {
  await this.submitTimesheetButton.waitFor({
    state: 'visible',
    timeout: 30000,
  });

  await this.submitTimesheetButton.scrollIntoViewIfNeeded();
  await this.submitTimesheetButton.click();
}
    
  async selectEmployee(
    searchText: string,
    expectedEmployee?: string,
  ): Promise<string> {
    await this.fillInput(this.employeeNameInput, searchText);
    const suggestions = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasNotText: /No Records Found|Searching/ });
    await expect(suggestions.first()).toBeVisible({ timeout: 30000 });
    const normalizedExpected = expectedEmployee?.trim().replace(/\s+/g, " ");
    const suggestion = normalizedExpected
      ? suggestions.filter({
          hasText: new RegExp(
            `^${this.escapeTimeSearchRegExp(normalizedExpected).replace(/\s+/g, "\\s+")}$`,
          ),
        })
      : suggestions.first();
    await expect(suggestion).toBeVisible({ timeout: 30000 });
    await suggestion.click();

    const employee = await this.employeeNameInput.inputValue();
    expect(employee.trim()).not.toBe("");
    return employee;
  }

  private escapeTimeSearchRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  getTodayAsFormDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    return `${year}-${day}-${month}`;
  }

  getTodayAsIsoDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  async fillDate(date: string) {
    await this.fillInput(this.dateInput, date);
  }

  async clickView(employee: string, isoDate: string) {
    await expect(this.viewButton).toBeVisible({ timeout: 60000 });
    await expect(this.viewButton).toBeEnabled({ timeout: 60000 });
    await Promise.all([
      this.page.waitForURL(
        (url) =>
          url.pathname.endsWith("/attendance/viewAttendanceRecord") &&
          url.searchParams.get("date") === isoDate,
        { timeout: 60000, waitUntil: "domcontentloaded" },
      ),
      this.viewButton.click(),
    ]);

    const url = new URL(this.page.url());
    expect(url.searchParams.get("date")).toBe(isoDate);
    if (employee) {
      expect(url.searchParams.get("employeeId")).toMatch(/^\d+$/);
    }
    await expect(this.attendanceHeading).toBeVisible({ timeout: 60000 });
    await expect(this.attendanceTable).toBeVisible({ timeout: 60000 });
    await expect(this.employeeNameInput).toHaveValue(employee);
  }

  async clickAttendanceAdd() {
    await expect(this.attendanceAddButton).toBeVisible({ timeout: 60000 });
    await expect(this.attendanceAddButton).toBeEnabled({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/attendance\/proxyPunchInPunchOut\?/i, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.attendanceAddButton.click(),
    ]);
    await expect(
      this.punchInHeading.or(this.punchOutHeading),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.punchInDateInput).toBeVisible({ timeout: 30000 });
    await expect(this.punchInTimeInput).toBeVisible({ timeout: 30000 });
    await expect(
      this.punchInButton.or(this.punchOutButton),
    ).toBeVisible({ timeout: 30000 });
  }

  async fillPunchDetailsAndSubmit(note: string) {
    await this.fillPunchDetails(note);
    const punchIn = await this.punchInHeading.isVisible();
    const actionButton = punchIn ? this.punchInButton : this.punchOutButton;
    const overlapWarning = this.page
      .getByText("Overlapping Records Found", { exact: true })
      .first();
    await actionButton.click();
    await expect(this.punchInSuccessToast.or(overlapWarning)).toBeVisible({
      timeout: 60000,
    });
    if (!punchIn && (await overlapWarning.isVisible())) {
      throw new Error(
        "Attendance punch-out was blocked because the selected time overlaps an existing record.",
      );
    }
    await expect(this.page).toHaveURL(/attendance\/viewAttendanceRecord/, {
      timeout: 60000,
    });
    await expect(this.attendanceHeading).toBeVisible({ timeout: 30000 });
    await expect(this.attendanceTable).toBeVisible({ timeout: 30000 });
  }

  async fillPunchDetails(note: string) {
    await expect(
      this.punchInHeading.or(this.punchOutHeading),
    ).toBeVisible({ timeout: 30000 });
    await this.punchInDateInput.fill(this.getTodayAsFormDate());
    await this.punchInNoteInput.fill(note);
    await expect(this.punchInDateInput).toHaveValue(this.getTodayAsFormDate());
    await expect(this.punchInTimeInput).toHaveValue(
      /^\d{1,2}:\d{2} [AP]M$/,
      { timeout: 30000 },
    );
    await expect(this.punchInNoteInput).toHaveValue(note);
  }

  async fillAttendanceFilters(employee: string, date: string) {
    const currentEmployee = (await this.employeeNameInput.inputValue()).trim();
    if (currentEmployee.replace(/\s+/g, " ") !== employee.trim().replace(/\s+/g, " ")) {
      const searchTerm = employee.trim().split(/\s+/)[0];
      await this.selectEmployee(searchTerm, employee);
    }
    await this.fillDate(date);
    await expect(this.employeeNameInput).toHaveValue(employee);
    await expect(this.dateInput).toHaveValue(date);
  }

  async clickFirstAttendanceListView(): Promise<string> {
    const row = this.attendanceRecordRows.first();
    await expect(row).toBeVisible({ timeout: 60000 });
    const employee = (
      await row.locator(".oxd-table-cell").first().innerText()
    ).trim();
    expect(employee).not.toBe("");

    await Promise.all([
      this.page.waitForURL(
        (url) =>
          url.pathname.endsWith("/attendance/viewAttendanceRecord") &&
          /^\d+$/.test(url.searchParams.get("employeeId") ?? "") &&
          url.searchParams.has("date"),
        { timeout: 60000, waitUntil: "domcontentloaded" },
      ),
      row.getByRole("button", { name: "View", exact: true }).click(),
    ]);
    await expect(this.attendanceHeading).toBeVisible({ timeout: 60000 });
    const employeeNameParts = employee
      .replace(/\s+/g, " ")
      .trim()
      .split(" ");
    const firstName = employeeNameParts[0].toLowerCase();
    const lastName = employeeNameParts[employeeNameParts.length - 1].toLowerCase();
    await expect
      .poll(async () => {
        const selectedName = (await this.employeeNameInput.inputValue())
          .trim()
          .replace(/\s+/g, " ")
          .toLowerCase()
          .split(" ");
        return (
          selectedName[0] === firstName &&
          selectedName[selectedName.length - 1] === lastName
        );
      })
      .toBe(true);
    return employee;
  }

  async clickFirstAttendanceRecordEdit() {
    const row = this.attendanceRecordRows.first();
    await expect(row).toBeVisible({ timeout: 60000 });

    const editButton = row.locator("button:has(i.bi-pencil-fill)");
    await expect(editButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(
        /attendance\/editEmployeeAttendanceRecord\/\d+/,
      { timeout: 60000, waitUntil: "domcontentloaded" },
      ),
      editButton.click(),
    ]);

    await expect(this.attendanceEditHeading).toBeVisible({ timeout: 60000 });
    await expect(
      this.page.locator("input[placeholder='yyyy-dd-mm']:visible").first(),
    ).toHaveValue(/\S/);
    await expect(
      this.page.locator("input[placeholder='hh:mm']:visible").first(),
    ).toHaveValue(/\S/);
  }

  async clickFirstMyAttendanceRecordEdit() {
    const row = this.myAttendanceRecordRows
      .filter({ has: this.page.locator("button:has(i.bi-pencil-fill)") })
      .first();
    await expect(row).toBeVisible({ timeout: 60000 });

    const editButton = row.locator("button:has(i.bi-pencil-fill)");
    await expect(editButton).toBeVisible({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(/attendance\/editAttendanceRecord\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      editButton.click(),
    ]);

    await expect(this.attendanceEditHeading).toBeVisible({ timeout: 60000 });
    await expect(
      this.page.locator("input[placeholder='yyyy-dd-mm']:visible").first(),
    ).toHaveValue(/\S/);
    await expect(
      this.page.locator("input[placeholder='hh:mm']:visible").first(),
    ).toHaveValue(/\S/);
  }

  async saveAttendanceRecord(
    note: string,
    returnUrl: RegExp = /attendance\/viewAttendanceRecord/,
  ) {
    await expect(this.attendanceEditHeading).toBeVisible({ timeout: 30000 });
    const dateInput = this.page
      .locator("input[placeholder='yyyy-dd-mm']:visible")
      .first();
    const timeInput = this.page
      .locator("input[placeholder='hh:mm']:visible")
      .first();
    const noteInput = this.page
      .locator("textarea[placeholder='Type here']:visible")
      .first();

    const today = this.getTodayAsFormDate();
    const time = (await timeInput.inputValue()).trim();
    await dateInput.fill(today);
    await timeInput.fill(time);
    await noteInput.fill(note);
    await expect(dateInput).toHaveValue(today);
    await expect(timeInput).toHaveValue(time);
    await expect(noteInput).toHaveValue(note);

    await expect(this.attendanceSaveButton).toBeEnabled({ timeout: 30000 });
    await Promise.all([
      this.page.waitForURL(returnUrl, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),

      
      this.attendanceSaveButton.click(),
    ]);
    await expect(
      this.attendanceHeading.or(this.myAttendanceHeading),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.attendanceTable).toBeVisible({ timeout: 60000 });
  }

  async clickConfigurationSaveButton() {
  await this.configurationSaveButton.waitFor({
    state: 'visible',
    timeout: 30000,
  });

  await this.configurationSaveButton.scrollIntoViewIfNeeded();

  await this.configurationSaveButton.click();
}

  async clickEmployeeTimesheetView(employee: string): Promise<boolean> {
    await expect(this.viewButton).toBeVisible({ timeout: 60000 });
    await expect(this.viewButton).toBeEnabled({ timeout: 60000 });
    await Promise.all([
      this.page.waitForURL(/time\/viewTimesheet\/employeeId\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.viewButton.click(),
    ]);

    await this.page.waitForLoadState("networkidle");

    const nameParts = employee.trim().split(/\s+/);
    const displayedName =
      nameParts.length > 2
        ? `${nameParts[0]} ${nameParts[nameParts.length - 1]}`
        : employee;
    await expect(this.employeeTimesheetHeading).toHaveText(
      `Timesheet for ${displayedName}`,
      { timeout: 60000 },
    );
    if (await this.noTimesheetsMessage.isVisible()) {
      await expect(
        this.page.getByRole("button", { name: "Create Timesheet" }),
      ).toBeVisible();
      return false;
    }

    await expect(this.employeeTimesheetResult).toBeVisible({ timeout: 60000 });
    return true;
  }

  async clickEditEmployeeTimesheetButton(): Promise<boolean> {
    await expect(this.employeeTimesheetHeading).toBeVisible({
      timeout: 30000,
    });
    await expect(this.employeeTimesheetStatus).toBeVisible({
      timeout: 30000,
    });
    await expect(this.employeeTimesheetEditButton).toBeVisible({
      timeout: 30000,
    });

    if (!(await this.employeeTimesheetEditButton.isEnabled())) {
      await expect(this.employeeTimesheetStatus).toContainText(/Submitted/i);
      return false;
    }

    await this.employeeTimesheetEditButton.click();
    await expect(this.editMyTimesheetHeading).toBeVisible({
      timeout: 30000,
    });
    return true;
  }

  async clickPendingTimesheetByEmployee(employeeName: string): Promise<string> {
    const normalizedName = employeeName.trim().replace(/\s+/g, " ");
    expect(normalizedName).not.toBe("");

    await expect(this.pendingTimesheetRows.first()).toBeVisible({
      timeout: 60000,
    });
    const rowCount = await this.pendingTimesheetRows.count();
    let matchingRow: Locator | undefined;

    for (let index = 0; index < rowCount; index++) {
      const row = this.pendingTimesheetRows.nth(index);
      const nameInRow = (
        await row.locator(".oxd-table-cell").first().innerText()
      ).trim().replace(/\s+/g, " ");

      if (nameInRow === normalizedName) {
        matchingRow = row;
        break;
      }
    }

    if (!matchingRow) {
      throw new Error(
        `No pending timesheet found in the grid for employee "${normalizedName}".`,
      );
    }

    await Promise.all([
      this.page.waitForURL(/time\/viewTimesheet\/employeeId\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      matchingRow.getByRole("button", { name: "View", exact: true }).click(),
    ]);

    const nameParts = normalizedName.split(/\s+/);
    const displayedName =
      nameParts.length > 2
        ? `${nameParts[0]} ${nameParts[nameParts.length - 1]}`
        : normalizedName;
    await expect(this.employeeTimesheetHeading).toHaveText(
      `Timesheet for ${displayedName}`,
      { timeout: 60000 },
    );
    await expect(this.employeeTimesheetResult).toBeVisible({ timeout: 60000 });
    return normalizedName;
  }

  async clickFirstPendingTimesheet() {
  const firstRow = this.pendingTimesheetRows.first();

  await expect(firstRow).toBeVisible({
    timeout: 60000,
  });

  const viewButton = firstRow.getByRole("button", {
    name: "View",
    exact: true,
  });

  await expect(viewButton).toBeVisible({
    timeout: 30000,
  });

  await expect(viewButton).toBeEnabled({
    timeout: 30000,
  });

  await Promise.all([
    this.page.waitForURL(
      /time\/viewTimesheet\/employeeId\/\d+/,
      { timeout: 60000, waitUntil: "domcontentloaded" }
    ),
    viewButton.click(),
  ]);

  await expect(this.employeeTimesheetPeriodInput).toBeVisible({
    timeout: 30000,
  });
}

  async enterAndSaveEmployeeTimesheet(projectSearch = "ACME") {
    await expect(this.editMyTimesheetHeading).toBeVisible({ timeout: 30000 });
    return this.fillAndSaveTimesheet(
      projectSearch,
      /time\/view(?:MyTimesheet|Timesheet\/employeeId\/\d+)/,
    );
  }

  private async fillAndSaveTimesheet(
    projectSearch: string,
    returnUrl: RegExp,
  ) {
    await expect(this.myTimesheetProjectInput).toBeVisible({ timeout: 30000 });
    await expect(this.timesheetDurationInputs).toHaveCount(7);

    const candidates = [
      { search: projectSearch, name: "ACME Ltd - ACME Ltd" },
      {
        search: "Apache",
        name: "Apache Software Foundation - ASF - Phase 1",
      },
      {
        search: "Coca-Cola",
        name: "The Coca-Cola Company - Coke - Phase 1",
      },
      {
        search: "Fresh Books",
        name: "Fresh Books Software Ltd - Fresh Books Software Ltd - Phase I",
      },
      {
        search: "FreeWave",
        name: "FreeWave Technologies, Inc. - FWT - Phase 1",
      },
      { search: "Internal", name: "Internal - General HR Tasks" },
      {
        search: "Priceline",
        name: "The Priceline Group - Priceline Group - Phase 1",
      },
      {
        search: "Global Corp",
        name: "Global Corp and Co - Global Software phase - 1",
      },
      { search: "Internal", name: "Internal - Recruitment" },
    ];
    let project = "";
    let activity = "";

    for (const candidate of candidates) {
      const projectsResponsePromise = this.page.waitForResponse(
        (response) => {
          const url = new URL(response.url());
          return (
            url.pathname.endsWith("/api/v2/time/projects") &&
            url.searchParams.get("customerOrProjectName") === candidate.search &&
            response.request().method() === "GET"
          );
        },
        { timeout: 30000 },
      );
      await this.myTimesheetProjectInput.fill(candidate.search);
      const projectsResponse = await projectsResponsePromise;
      expect(
        projectsResponse.ok(),
        `Could not search projects: ${projectsResponse.status()}`,
      ).toBe(true);

      const projectOption = this.page.getByRole("option", {
        name: candidate.name,
        exact: true,
      });
      if (!(await projectOption.isVisible())) {
        continue;
      }

      const activityResponsePromise = this.page
        .waitForResponse(
          (response) =>
            /\/api\/v2\/time\/project\/\d+\/activities$/.test(
              new URL(response.url()).pathname,
            ) &&
            response.request().method() === "GET",
          { timeout: 5000 },
        )
        .catch((error: unknown) => {
          if (error instanceof Error && error.name === "TimeoutError") {
            return null;
          }
          throw error;
        });
      await projectOption.click();
      const activityResponse = await activityResponsePromise;
      if (!activityResponse) {
        continue;
      }
      expect(
        activityResponse.ok(),
        `Could not load activities for ${candidate.name}: ${activityResponse.status()}`,
      ).toBe(true);

      const selectedProject = (await this.myTimesheetProjectInput.inputValue()).trim();
      if (selectedProject !== candidate.name) {
        continue;
      }
      await this.timesheetActivityDropdown.click();
      const activities = (await this.timesheetActivityOptions.allTextContents())
        .map((label) => label.trim())
        .filter((label) => label && !/^(-- Select --|No Records Found)$/i.test(label));
      if (activities.length === 0) {
        await this.page.keyboard.press("Escape");
        continue;
      }

      project = selectedProject;
      activity = activities[0];
      await this.page.getByRole("option", { name: activity, exact: true }).click();
      await expect(this.timesheetActivityDropdown).toContainText(activity);
      break;
    }

    if (!project || !activity) {
      throw new Error("No project with an available activity was found for this employee.");
    }

    const dailyHours = ["8:00", "8:00", "8:00", "8:00", "8:00", "0:00", "0:00"];
    await expect(this.timesheetDurationInputs).toHaveCount(dailyHours.length);
    const durationInputs = await this.timesheetDurationInputs.all();
    for (const [index, durationInput] of durationInputs.entries()) {
      await durationInput.fill(dailyHours[index]);
      await expect(durationInput).toHaveValue(dailyHours[index]);
    }

    await this.saveTimesheetButton.click();
    await expect(this.page).toHaveURL(returnUrl, {
      timeout: 60000,
    });
    await expect(
      this.myTimesheetHeading.or(this.employeeTimesheetHeading),
    ).toBeVisible({ timeout: 60000 });
    const savedRow = this.page
      .locator("tbody.orangehrm-timesheet-table-body tr")
      .filter({ hasText: project });
    await expect(savedRow).toHaveCount(1, { timeout: 60000 });
    await expect(savedRow).toContainText(activity);
    await expect(savedRow).toContainText("40:00");
    return { project, activity };
  }

  async verifySuccessToast() {
  await expect(
    this.page.locator(".oxd-toast")
  ).toBeVisible({
    timeout: 30000,
  });

  
}

// ==========================================
// CLICK ADD ROW - EDIT TIMESHEET
// ==========================================

async clickAddTimesheetRow() {
  await expect(this.editMyTimesheetHeading).toBeVisible({
    timeout: 60000,
  });

  await expect(this.projectHintInput.first()).toBeVisible({
    timeout: 30000,
  });
  const visibleProjectInputs = this.page.locator(
    'input[placeholder="Type for hints..."]:visible',
  );
  const visibleRowCountBefore = await visibleProjectInputs.count();

  await expect(this.addTimesheetRowButton).toBeVisible({
    timeout: 60000,
  });

  await this.addTimesheetRowButton.click();

  await expect(visibleProjectInputs).toHaveCount(
    visibleRowCountBefore + 1,
    {
      timeout: 30000,
    }
  );
}


  
}

