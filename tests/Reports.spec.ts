
import { expect, test, Page, Locator } from "@playwright/test";

test.use({
  storageState: {
    cookies: [],
    origins: [],
  },
});

const LOGIN_URL =
  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login";

const USERNAME = "Admin";
const PASSWORD = "admin123";

test.describe("OrangeHRM - Reports Scenarios", { tag: "@reports" }, () => {

  // ==========================================
  // BEFORE EACH - LOGIN AND OPEN TIME MODULE
  // ==========================================

  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);

    await page.goto(LOGIN_URL);

    await page.getByPlaceholder("Username").fill(USERNAME);
    await page.getByPlaceholder("Password").fill(PASSWORD);

    await page.getByRole("button", { name: "Login" }).click();

    await expect(
      page.getByRole("heading", { name: "Dashboard" })
    ).toBeVisible({ timeout: 60000 });

    await page.getByRole("link", { name: "Time" }).click();

    await expect(
      page.locator(".oxd-topbar-body-nav")
    ).toBeVisible({ timeout: 30000 });
  });

  // ==========================================
  // COMMON METHODS
  // ==========================================

  async function openReportsDropdown(page: Page): Promise<Locator> {
    const reportsTab = page
      .locator(".oxd-topbar-body-nav-tab")
      .filter({ hasText: "Reports" });

    await expect(reportsTab).toBeVisible({ timeout: 30000 });

    await reportsTab.click();

    const dropdown = page.locator(".oxd-dropdown-menu:visible").last();

    await expect(dropdown).toBeVisible({ timeout: 15000 });

    return dropdown;
  }

  async function openReport(
    page: Page,
    reportName: string
  ): Promise<void> {
    const dropdown = await openReportsDropdown(page);

    const reportOption = dropdown.getByText(reportName, {
      exact: true,
    });

    await expect(reportOption).toBeVisible({ timeout: 15000 });

    await reportOption.click();

    await expect(
      page.locator(".oxd-layout-context")
    ).toBeVisible({ timeout: 30000 });
  }

  async function verifyDateFields(page: Page): Promise<void> {
    await expect(
      page.getByPlaceholder("From", { exact: true })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder("To", { exact: true })
    ).toBeVisible();
  }

  async function verifyViewButton(page: Page): Promise<void> {
    const viewButton = page.getByRole("button", {
      name: "View",
      exact: true,
    });

    await expect(viewButton).toBeVisible();
    await expect(viewButton).toBeEnabled();
  }

  // ==========================================
  // SCENARIO 1 - REPORTS MENU
  // ==========================================

  test(
    "Verify Reports dropdown and all available options",
    { tag: ["@reports-navigation", "@smoke"] },
    async ({ page }) => {
      const dropdown = await openReportsDropdown(page);

      const expectedReports = [
        "Project Reports",
        "Employee Reports",
        "Attendance Summary",
      ];

      for (const reportName of expectedReports) {
        await expect(
          dropdown.getByText(reportName, { exact: true })
        ).toBeVisible();
      }

      await expect(dropdown.locator("li")).toHaveCount(3);
    }
  );
  

  // ==========================================
  // PROJECT REPORTS
  // ==========================================

  test.describe("Project Reports Scenarios", () => {

    test(
      "Open Project Reports page",
      { tag: ["@project-reports", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Project Reports");

        await expect(
          page.getByText("Project Report", { exact: true })
        ).toBeVisible();
      }
    );

    test(
      "Verify Project Reports filter fields",
      { tag: ["@project-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Project Reports");

        await expect(
          page.getByText("Project Name", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByPlaceholder("Type for hints...")
        ).toHaveCount(1);

        await verifyDateFields(page);

        await expect(
          page.getByText(
            "Only Include Approved Timesheets",
            { exact: true }
          )
        ).toBeVisible();

        await verifyViewButton(page);
      }
    );

    test(
      "Verify Project Name autocomplete field",
      { tag: ["@project-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Project Reports");

        const projectName = page.getByPlaceholder(
          "Type for hints..."
        );

        await expect(projectName).toBeVisible();
        await expect(projectName).toBeEditable();
      }
    );

    test(
      "Verify Project Reports date range fields",
      { tag: ["@project-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Project Reports");

        const fromDate = page.getByPlaceholder("From", {
          exact: true,
        });

        const toDate = page.getByPlaceholder("To", {
          exact: true,
        });

        await expect(fromDate).toBeVisible();
        await expect(toDate).toBeVisible();

        await expect(fromDate).toBeEditable();
        await expect(toDate).toBeEditable();
      }
    );

    test(
      "Verify Project Reports View button",
      { tag: ["@project-reports", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Project Reports");

        await verifyViewButton(page);
      }
    );
  });

  // ==========================================
  // EMPLOYEE REPORTS
  // ==========================================

  test.describe("Employee Reports Scenarios", () => {

    test(
      "Open Employee Reports page",
      { tag: ["@employee-reports", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        await expect(
          page.getByText("Employee Report", { exact: true })
        ).toBeVisible();
      }
    );

    test(
      "Verify Employee Reports filter fields",
      { tag: ["@employee-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        await expect(
          page.getByText("Employee Name", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByText("Project Name", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByText("Activity Name", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByPlaceholder("Type for hints...")
        ).toHaveCount(2);

        await verifyDateFields(page);

        await expect(
          page.getByText(
            "Only Include Approved Timesheets",
            { exact: true }
          )
        ).toBeVisible();

        await expect(
          page.locator(".oxd-select-text")
        ).toHaveCount(1);

        await verifyViewButton(page);
      }
    );

    test(
      "Verify Employee Name autocomplete field",
      { tag: ["@employee-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        const autocompleteFields = page.getByPlaceholder(
          "Type for hints..."
        );

        await expect(autocompleteFields).toHaveCount(2);

        await expect(autocompleteFields.nth(0)).toBeEditable();
      }
    );

    test(
      "Verify Project Name autocomplete field",
      { tag: ["@employee-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        const autocompleteFields = page.getByPlaceholder(
          "Type for hints..."
        );

        await expect(autocompleteFields).toHaveCount(2);

        await expect(autocompleteFields.nth(1)).toBeEditable();
      }
    );

    test(
      "Verify Activity Name dropdown",
      { tag: ["@employee-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        const activityDropdown = page.locator(".oxd-select-text");

        await expect(activityDropdown).toHaveCount(1);
        await expect(activityDropdown).toBeVisible();

        await activityDropdown.click();

        await expect(
          page.locator(".oxd-select-dropdown")
        ).toBeVisible({ timeout: 15000 });
      }
    );

    test(
      "Verify Employee Reports date range fields",
      { tag: ["@employee-reports", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        await verifyDateFields(page);
      }
    );

    test(
      "Verify Employee Reports View button",
      { tag: ["@employee-reports", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Employee Reports");

        await verifyViewButton(page);
      }
    );
  });

  // ==========================================
  // ATTENDANCE SUMMARY REPORT
  // ==========================================

  test.describe("Attendance Summary Scenarios", () => {

    test(
      "Open Attendance Summary page",
      { tag: ["@attendance-summary", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        await expect(
          page.getByText(
            "Attendance Total Summary Report",
            { exact: true }
          )
        ).toBeVisible();
      }
    );

    test(
      "Verify Attendance Summary filter fields",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        await expect(
          page.getByText("Employee Name", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByText("Job Title", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByText("Sub Unit", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByText("Employment Status", { exact: true })
        ).toBeVisible();

        await expect(
          page.getByPlaceholder("Type for hints...")
        ).toHaveCount(1);

        await verifyDateFields(page);

        await expect(
          page.locator(".oxd-select-text")
        ).toHaveCount(3);

        await verifyViewButton(page);
      }
    );

    test(
      "Verify Employee Name autocomplete field",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        const employeeName = page.getByPlaceholder(
          "Type for hints..."
        );

        await expect(employeeName).toBeVisible();
        await expect(employeeName).toBeEditable();
      }
    );

    test(
      "Verify Job Title dropdown",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        const dropdowns = page.locator(".oxd-select-text");

        await expect(dropdowns).toHaveCount(3);

        await dropdowns.nth(0).click();

        await expect(
          page.locator(".oxd-select-dropdown")
        ).toBeVisible({ timeout: 15000 });
      }
    );

    test(
      "Verify Sub Unit dropdown",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        const dropdowns = page.locator(".oxd-select-text");

        await expect(dropdowns).toHaveCount(3);

        await dropdowns.nth(1).click();

        await expect(
          page.locator(".oxd-select-dropdown")
        ).toBeVisible({ timeout: 15000 });
      }
    );

    test(
      "Verify Employment Status dropdown",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        const dropdowns = page.locator(".oxd-select-text");

        await expect(dropdowns).toHaveCount(3);

        await dropdowns.nth(2).click();

        await expect(
          page.locator(".oxd-select-dropdown")
        ).toBeVisible({ timeout: 15000 });
      }
    );

    test(
      "Verify Attendance Summary date range fields",
      { tag: ["@attendance-summary", "@regression"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        await verifyDateFields(page);
      }
    );

    test(
      "Verify Attendance Summary View button",
      { tag: ["@attendance-summary", "@smoke"] },
      async ({ page }) => {
        await openReport(page, "Attendance Summary");

        await verifyViewButton(page);
      }
    );
  });
});
