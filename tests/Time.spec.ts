
import { expect, test } from "@playwright/test";
import TimePage from "../PageObject/Time.page";

test.describe("Time", { tag: "@batch" }, () => {

  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const time = new TimePage(page);

    await time.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/time/viewTimeModule"
    );

    await expect(time.timeMenu).toBeVisible({ timeout: 30000 });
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

        await time.openAttendanceConfiguration();

    await expect(time.attendanceConfigurationHeading).toBeVisible();
        await expect(time.attendanceConfigurationSwitches).toHaveCount(3);
        await expect(time.attendanceConfigurationSwitches.first()).toBeVisible();
  }
);

    test(
      "Fill attendance punch form without submitting and view records",
      { tag: ["@attendance", "@regression"] },
      async ({ page }) => {
        test.setTimeout(240000);

        const time = new TimePage(page);

        await time.openEmployeeAttendanceRecords();

        const employee = await time.selectEmployee("a");
        const formDate = time.getTodayAsFormDate();
        const isoDate = time.getTodayAsIsoDate();

        await time.fillDate(formDate);

        await expect(time.employeeNameInput).toHaveValue(/\S/);
        await expect(time.dateInput).toHaveValue(formDate);

        await time.clickView(employee, isoDate);

        await expect(time.attendanceTable).toBeVisible();

        await expect(time.employeeNameInput).toHaveValue(/\S/);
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

        await time.clickFirstAttendanceListView();

        await expect(time.employeeNameInput).toHaveValue(/\S/);
        await expect(time.dateInput).toHaveValue(
          /^(?:\d{4}-\d{2}-\d{2}|\d{2}-\d{2}-\d{4})$/,
        );
      }
    );

    test(
      "Open My Attendance Records",
      { tag: ["@attendance", "@smoke"] },
      async ({ page }) => {
        const time = new TimePage(page);

        await time.openMyAttendanceRecords();

        await expect(time.myAttendanceHeading).toBeVisible();
        await expect(time.dateInput).toBeVisible();
        await expect(time.attendanceTable).toBeVisible();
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
  await time.cancelFormButton.click();
  await expect(time.myTimesheetHeading).toBeVisible();
});

    // ==========================================
// CLICK ADD BUTTON - ATTENDANCE RECORDS
// ==========================================

test(
  "Click Add Button in Attendance Records",
  async ({ page }) => {
    const time = new TimePage(page);

    await time.openEmployeeAttendanceRecords();
    const employee = await time.selectEmployee("a");
    const formDate = time.getTodayAsFormDate();
    const isoDate = time.getTodayAsIsoDate();
    await time.fillDate(formDate);
    await time.clickView(employee, isoDate);

    await time.clickAttendanceAdd();

    await expect(
      time.punchInHeading.or(time.punchOutHeading)
    ).toBeVisible({
      timeout: 60000,
    });

    await expect(time.punchInDateInput).toBeVisible();
    await expect(time.punchInTimeInput).toBeVisible();
    await expect(time.punchInNoteInput).toBeVisible();
    await expect(time.punchInButton).toBeVisible();
  }
);


    });

    test(
      "Edit my attendance record and verify the saved note",
      { tag: ["@attendance", "@regression"] },
      async ({ page }) => {
        test.setTimeout(120000);
        const time = new TimePage(page);

        const note = `Updated by Playwright ${Date.now()}`;
        await time.openMyAttendanceRecords();
        await expect(time.myAttendanceRecordRows.first()).toBeVisible({
          timeout: 60000,
        });
        await time.clickFirstMyAttendanceRecordEdit();
        await time.saveAttendanceRecord(note, /attendance\/viewMyAttendanceRecord/);

        await expect(time.myAttendanceRecordRows.first()).toBeVisible({
          timeout: 60000,
        });
        await time.clickFirstMyAttendanceRecordEdit();
        await expect(
          page.locator("textarea[placeholder='Type here']:visible").first(),
        ).toHaveValue(note);
        await time.cancelFormButton.click();
        await expect(time.myAttendanceHeading).toBeVisible();
      },
    );
    

    // ==========================================
    // EMPLOYEE TIMESHEET SCENARIOS
    // ==========================================
    

    test("Edit and save a pending employee timesheet", async ({ page }) => {
      test.setTimeout(180000);
      const time = new TimePage(page);

      await time.openEmployeeTimesheets();
      await expect(time.pendingTimesheetRows.first()).toBeVisible({
        timeout: 60000,
      });
      await time.clickFirstPendingTimesheet();
      const canEdit = await time.clickEditEmployeeTimesheetButton();
      expect(canEdit).toBe(true);

      const result = await time.enterAndSaveEmployeeTimesheet();
      expect(result.project).toBeTruthy();
      expect(result.activity).toBeTruthy();
    });


    test(
      "Select an employee and view their timesheet",
      { tag: ["@timesheets", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openEmployeeTimesheets();

        const employee = await time.selectEmployee("a");

        await expect(time.employeeNameInput).toHaveValue(employee);

        await expect(time.viewButton).toBeEnabled();

        const hasTimesheet = await time.clickEmployeeTimesheetView(employee);
        if (hasTimesheet) {
          await expect(time.employeeTimesheetResult).toBeVisible();
        } else {
          await expect(time.noTimesheetsMessage).toBeVisible();
        }

        await expect(time.employeeTimesheetHeading).toBeVisible();
      }
    );

    test(
      "Show employee selector and pending timesheets",
      { tag: ["@timesheets", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openEmployeeTimesheets();

        await expect(time.selectEmployeeHeading).toBeVisible();
        await expect(time.employeeNameInput).toBeVisible();
        await expect(time.viewButton).toBeVisible();
        await expect(time.pendingTimesheetHeading).toBeVisible();
        await expect(time.pendingTimesheetRows.first()).toBeVisible();
        await expect(
          time.pendingTimesheetRows
            .first()
            .getByRole("button", { name: "View", exact: true }),
        ).toBeVisible();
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

        await expect(time.employeeTimesheetStatus).toBeVisible({
          timeout: 30000,
        });
        await time.clickEditEmployeeTimesheetButton();
      }
    );

    test(
      "Open Projects list, forms, and project activities",
      { tag: ["@project-info", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openProjects();
        await expect(time.projectsRecordsMessage).toBeVisible();
        await expect(time.projectRows.first()).toBeVisible();

        await time.openAddProjectForm();
        await expect(time.projectNameInput).toBeVisible();
        await expect(time.projectCustomerNameInput).toBeVisible();
        await expect(time.projectDescriptionInput).toBeVisible();
        await expect(time.projectAdminInput).toBeVisible();
        await time.cancelFormButton.click();

        await expect(page).toHaveURL(/time\/viewProjects/, {
          timeout: 30000,
        });
        await time.openFirstProjectForEdit();
        await expect(time.projectNameInput).toBeVisible();
        await expect(time.projectCustomerNameInput).toBeVisible();
        await expect(time.activitiesHeading).toBeVisible();
        await expect(time.activityRows.first()).toBeVisible();
      }
    );

    test(
      "Open Customers list and add/edit forms",
      { tag: ["@project-info", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);

        const time = new TimePage(page);

        await time.openCustomers();
        await expect(time.customersRecordsMessage).toBeVisible();
        await expect(time.customerRows.first()).toBeVisible();

        await time.openAddCustomerForm();
        await expect(time.customerNameInput).toBeVisible();
        await expect(time.customerDescriptionInput).toBeVisible();
        await time.cancelFormButton.click();

        await expect(page).toHaveURL(/time\/viewCustomers/, {
          timeout: 30000,
        });
        await time.openFirstCustomerForEdit();
        await expect(time.customerNameInput).toBeVisible();
        await expect(time.customerDescriptionInput).toBeVisible();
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
          /^\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}$/,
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
