import { expect, test } from "@playwright/test";
import TimePage from "../PageObject/Time.page";

test.describe("Time", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    const time = new TimePage(page);
    await time.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
    await expect(time.timeMenu).toBeVisible({ timeout: 60000 });
  });

  test.describe("Time Operations Scenarios", { tag: "@time" }, () => {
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

        await expect(time.employeeNameInput).toHaveValue(employee);
        await expect(time.dateInput).toHaveValue(formDate);
        await time.clickView(employee, isoDate);
        await expect(time.employeeNameInput).toHaveValue(employee);
        await expect(time.dateInput).toHaveValue(formDate);
        await time.clickAttendanceAdd();
        await time.fillPunchDetails(
          "Playwright attendance punch test",
        );
        await page.goBack();
        await expect(time.attendanceHeading).toBeVisible({ timeout: 30000 });
      },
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
        if ((await time.attendanceRecordRows.count()) === 0) {
          test.skip(
            true,
            "No attendance records are available for the selected employee and date.",
          );
        }

        const employee = await time.clickFirstAttendanceListView();
        expect(employee).not.toBe("");
        await expect(time.employeeNameInput).toHaveValue(/\S/);
      },
    );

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
        await time.clickEmployeeTimesheetView(employee);
        await expect(time.employeeTimesheetResult).toBeVisible();
      },
    );

    test(
      "Open and edit my timesheet",
      { tag: ["@timesheets", "@regression"] },
      async ({ page }) => {
        test.setTimeout(120000);
        const time = new TimePage(page);

        await time.openMyTimesheet();

        await expect(time.myTimesheetHeading).toBeVisible();
        await expect(time.myTimesheetPeriodInput).toHaveValue(
          /\d{4}-\d{2}-\d{2} to \d{4}-\d{2}-\d{2}/,
        );
        await expect(time.myTimesheetStatus).toContainText("Submitted");
        await expect(time.editMyTimesheetButton).toBeEnabled();

        const period = await time.myTimesheetPeriodInput.inputValue();
        await time.previousTimesheetPeriodButton.click();
        await expect(time.myTimesheetPeriodInput).not.toHaveValue(period);
        await time.nextTimesheetPeriodButton.click();
        await expect(time.myTimesheetPeriodInput).toHaveValue(period);

        const { project, activity } = await time.enterAndSaveMyTimesheet();
        expect(project).not.toBe("");
        expect(activity).not.toBe("");
        await expect(time.myTimesheetHeading).toBeVisible();
      },
    );
  });
});
