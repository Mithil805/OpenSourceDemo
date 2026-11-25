
import { expect, test } from "@playwright/test";
import TimePage from "../PageObject/Time.page";

test.describe("Time", { tag: "@batch" }, () => {

  test.beforeEach(async ({ page }) => {
    const time = new TimePage(page);

    await time.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    );

    await expect(time.timeMenu).toBeVisible({
      timeout: 60000,
    });
  });

  test.describe("Time Operations Scenarios", { tag: "@time" }, () => {


test("Navigate My Timesheet periods and click Edit", async ({ page }) => {
  const time = new TimePage(page);

  await time.openMyTimesheetPage();

  const initialPeriod = await time.getMyTimesheetPeriod();

  await time.clickPreviousTimesheetPeriod();

  await time.clickNextTimesheetPeriod();

  await expect.poll(
    async () => await time.getMyTimesheetPeriod(),
    { timeout: 30000 }
  ).toBe(initialPeriod);

  await time.clickEditMyTimesheetButton();

  await expect(time.editMyTimesheetHeading).toBeVisible();
});
});


    // ==========================================
    // ATTENDANCE SCENARIOS
    // ==========================================

    test(
  "Open Attendance Configuration",
  async ({ page }) => {
    const time = new TimePage(page);

    await page.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/configureAttendance"
    );

    await expect(time.attendanceConfigurationHeading).toBeVisible();
    await page.locator(".oxd-switch-input").first().click();
    await time.clickConfigurationSaveButton();
  }
);

    test(
      "Fill attendance punch form without submitting and view records",
      { tag: ["@attendance", "@regression"] },
      async ({ page }) => {
        test.setTimeout(240000);

        const time = new TimePage(page);

        await time.openEmployeeAttendanceRecords();

        const employee = await time.selectEmployee("john Mike Doe");
        const formDate = time.getTodayAsFormDate();
        const isoDate = time.getTodayAsIsoDate();

        await time.fillDate(formDate);

        await expect(time.employeeNameInput).toHaveValue(employee);
        await expect(time.dateInput).toHaveValue(formDate);

        await time.clickView(employee, isoDate);

        await expect(time.attendanceTable).toBeVisible();

        await expect(time.employeeNameInput).toHaveValue(employee);
        await expect(time.dateInput).toHaveValue(formDate);

        await time.clickAttendanceAdd();

        await time.fillPunchDetails(
          "Playwright attendance punch test"
        );

        await page.goBack();

        await expect(time.attendanceHeading).toBeVisible({
          timeout: 30000,
        });
      }
    );

    test(
      "Open attendance details using a row View button",
      { tag: ["@attendance", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openEmployeeAttendanceRecords();

        await expect(time.attendanceResultsMessage).toBeVisible({
          timeout: 60000,
        });

        await expect(time.attendanceRecordRows.first()).toBeVisible();

        const employee = await time.clickFirstAttendanceListView();

        // Fill Employee Name
    await time.employeeNameInput.fill("ABDCo010z");
 
    // Verify Employee Name
    await expect(time.employeeNameInput).toHaveValue(employee);
      }
    );
    

    // ==========================================
// CLICK ADD ROW - EDIT TIMESHEET
// ==========================================

test("Click Add Row in Edit Timesheet", async ({ page }) => {
  const time = new TimePage(page);

  await time.openMyTimesheet();

  await time.clickEditMyTimesheetButton();

  await time.clickAddTimesheetRow();
});

    // ==========================================
// CLICK ADD BUTTON - ATTENDANCE RECORDS
// ==========================================

test(
  "Click Add Button in Attendance Records",
  async ({ page }) => {
    const time = new TimePage(page);

    await time.openEmployeeAttendanceRecords();

    await time.clickAttendanceAdd();

    await expect(
      time.punchInHeading.or(time.punchOutHeading)
    ).toBeVisible({
      timeout: 60000,
    });
  }
);


    });

    test(
      "Edit attendance record",
      { tag: ["@attendance", "@regression"] },
      async ({ page }) => {
        const time = new TimePage(page);

        await time.openEmployeeAttendanceRecords();

        await time.clickFirstAttendanceRecordEdit();

await time.saveAttendanceRecord("Updated By Automation");

await time.verifySuccessToast();

        await time.openEmployeeAttendanceRecords();

        await expect(time.attendanceRecordRows.first()).toBeVisible();

        await time.clickFirstAttendanceRecordEdit();

        await time.saveAttendanceRecord(
          "Updated By Playwright"
        );

        await expect(time.attendanceHeading).toBeVisible({
          timeout: 30000,
        });
      }
    );
    

    // ==========================================
    // EMPLOYEE TIMESHEET SCENARIOS
    // ==========================================
    

    test("Edit My Timesheet", async ({ page }) => {
  const time = new TimePage(page);

  await time.openEmployeeTimesheets();

await time.clickEditMyTimesheetButton();

await time.fillTimesheetDetails();

await time.saveButton.click();

await time.clickSubmitTimesheetButton();

});


    test(
      "Select an employee and view their timesheet",
      { tag: ["@timesheets", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openEmployeeTimesheets();

        const employee = await time.selectEmployee("john Mike Doe");

        await expect(time.employeeNameInput).toHaveValue(employee);

        await expect(time.viewButton).toBeEnabled();

        await time.clickEmployeeTimesheetView(employee);

        await expect(time.employeeTimesheetResult).toBeVisible();

        await expect(time.employeeTimesheetHeading).toBeVisible();
      }
    );

    test(
  "Edit and save My Timesheet",
  { tag: ["@timesheet", "@regression"] },
  async ({ page }) => {
    const time = new TimePage(page);

    await time.openMyTimesheet();

await time.clickEditMyTimesheetButton();

const result = await time.enterAndSaveEmployeeTimesheet();

    await time.verifySuccessToast();

    expect(result.project).toBeTruthy();
    expect(result.activity).toBeTruthy();
  }
);

    test(
      "Open pending timesheet from grid",
      { tag: ["@timesheets", "@regression"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openEmployeeTimesheets();

        await expect(time.pendingTimesheetRows.first()).toBeVisible({
          timeout: 60000,
        });

        await time.clickFirstPendingTimesheet();

        await expect(time.employeeTimesheetHeading).toBeVisible({
          timeout: 60000,
        });

        await expect(time.employeeTimesheetPeriodInput).toBeVisible({
          timeout: 30000,
        });
      }
    );

    // ==========================================
    // MY TIMESHEET SCENARIOS
    // ==========================================
    

    test(
      "Open and edit my timesheet",
      { tag: ["@timesheets", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);

        const time = new TimePage(page);

        await time.openMyTimesheet();

        await expect(time.myTimesheetHeading).toBeVisible({
          timeout: 60000,
          
        });
        

        await expect(time.myTimesheetPeriodInput).toHaveValue(
          /\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}/,
          { timeout: 30000 }
        );

        await expect(time.myTimesheetStatus).toContainText(
          /Submitted|Approved|Not Submitted/i,
          { timeout: 30000 }
        );

        await expect(time.editMyTimesheetButton).toBeEnabled();

        const period = await time.myTimesheetPeriodInput.inputValue();

        await time.previousTimesheetPeriodButton.click();

        await expect(time.myTimesheetPeriodInput).not.toHaveValue(period);

        await time.nextTimesheetPeriodButton.click();

        await expect(time.myTimesheetPeriodInput).toHaveValue(period);

        // Enter and save timesheet
await time.clickEditMyTimesheetButton();

const result = await time.enterAndSaveEmployeeTimesheet();

await time.saveButton.click();

await expect(
    page.locator(".oxd-toast-content-text")
).toBeVisible({ timeout: 10000 });

expect(result.project).toBeTruthy();
expect(result.activity).toBeTruthy();

        // Verify saved timesheet
        await expect(time.myTimesheetHeading).toBeVisible({
          timeout: 60000,
        });

        await expect(time.myTimesheetStatus).toBeVisible({
          timeout: 30000,
        });

        

        
      }
    );
