import { expect, Locator, test } from "@playwright/test";
import LeavePage from "../PageObject/Leave.page";

async function expectEmployeeName(input: Locator, expected: string) {
  const normalize = (value: string) => value.trim().replace(/\s+/g, " ");
  await expect
    .poll(async () => normalize(await input.inputValue()))
    .toBe(normalize(expected));
}

test.describe("Leave", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    const leave = new LeavePage(page);
    await leave.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
    await leave.openLeaveList();
    await expect(leave.employeeNameInput).toBeVisible();
  });
  

  test.describe("Leave List Scenarios", { tag: "@leave" }, () => {
    test(
      "Fill Leave List filters and search",
      { tag: ["@filters", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const leave = new LeavePage(page);

        const dateRange = { from: "2026-01-01", to: "2026-31-12" };
        await leave.fillDateFilters(dateRange.from, dateRange.to);
        const employee = await leave.selectEmployee("a");
        const statuses = await leave.selectAllLeaveStatuses();
        const leaveType = await leave.selectFirstLeaveType();
        const subUnit = await leave.selectFirstSubUnit();

        await expect(leave.fromDateInput).toHaveValue(dateRange.from);
        await expect(leave.toDateInput).toHaveValue(dateRange.to);
        await expectEmployeeName(leave.employeeNameInput, employee);
        for (const status of statuses) {
          await expect(leave.showLeaveStatusFilter).toContainText(status);
        }
        await expect(leave.leaveTypeDropdown).toContainText(leaveType);
        await expect(leave.subUnitDropdown).toContainText(subUnit);
        if (!(await leave.includePastEmployeesCheckbox.isChecked())) {
          await leave.includePastEmployeesToggle.click();
        }
        await expect(leave.includePastEmployeesCheckbox).toBeChecked();

        await leave.clickSearch();
        await expect(leave.fromDateInput).toHaveValue(dateRange.from);
        await expect(leave.toDateInput).toHaveValue(dateRange.to);
        await expectEmployeeName(leave.employeeNameInput, employee);
        for (const status of statuses) {
          await expect(leave.showLeaveStatusFilter).toContainText(status);
        }
        await expect(leave.leaveTypeDropdown).toContainText(leaveType);
        await expect(leave.subUnitDropdown).toContainText(subUnit);
        await expect(leave.includePastEmployeesCheckbox).toBeChecked();
      },
    );
  });
});