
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

  // Open My Timesheet
  await time.openMyTimesheetPage();

  // Get initial period
  const initialPeriod = await time.getMyTimesheetPeriod();

  console.log("Initial Period:", initialPeriod);

  // Click Previous arrow
  await time.clickPreviousTimesheetPeriod();

  console.log(
    "Previous Period:",
    await time.getMyTimesheetPeriod()
  );

  // Click Next arrow
  await time.clickNextTimesheetPeriod();

  // Return to original period
  await expect.poll(
    async () => await time.getMyTimesheetPeriod(),
    { timeout: 30000 }
  ).toBe(initialPeriod);

  // Click Edit
  await time.clickEditMyTimesheetButton();

  // Verify Edit Timesheet page
  await expect(time.editMyTimesheetHeading).toBeVisible({
    timeout: 60000,
  });
});


    // ==========================================
    // ATTENDANCE SCENARIOS
    // ==========================================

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
    await time.employeeNameInput.fill("A8DCo 010Z");
 
    // Verify Employee Name
    await expect(time.employeeNameInput).toHaveValue(employee);
      }
    );

    test(
      "Edit attendance record",
      { tag: ["@attendance", "@regression"] },
      async ({ page }) => {
        const time = new TimePage(page);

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
        const result = await time.enterAndSaveEmployeeTimesheet();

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

    



  });
  
});
