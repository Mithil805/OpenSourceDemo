
import { test, expect } from "@playwright/test";
import AdminPage from "../PageObject/Admin.page";

test.describe("Admin", { tag: "@batch" }, () => {

  test.beforeEach(async ({ page }) => {
    const admin = new AdminPage(page);

    await admin.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index"
    );

    await expect(
      page.locator("//a[contains(@href,'viewAdminModule')]")
    ).toBeVisible({ timeout: 60000 });

    await admin.clickAdminMenu();
    await admin.expectAdminPageOpened();
  });

  test.describe("User Management Scenarios", { tag: "@admin" }, () => {

    // TEST 1: Edit Admin User
    test(
      "Edit Admin user, save, and verify it in the user list",
      { tag: ["@edit", "@regression"] },
      async ({ page }) => {

        test.setTimeout(120000);
        

        const admin = new AdminPage(page);

        // Open Search User section
        await admin.ClickOnSearchUser();

        await expect(admin.UsernameSearchInput).toHaveValue("Admin");

        // Select User Role = Admin
        const userRoleDropdown = page.locator(
          "//label[normalize-space()='User Role']/following::div[contains(@class,'oxd-select-text')][1]"
        );

        await userRoleDropdown.waitFor({
          state: "visible",
          timeout: 15000,
        });

        await userRoleDropdown.click();

        const adminOption = page.locator(
          "//div[contains(@class,'oxd-select-option')][normalize-space()='Admin']"
        );

        await adminOption.waitFor({
          state: "visible",
          timeout: 15000,
        });

        await adminOption.click();

        // Verify User Role
        await expect(userRoleDropdown).toHaveText("Admin");

        // Employee Name
        const searchEmployee = await admin.EmployeeNameRole("a");

        await expect(admin.EmployeeNameSearchInput).toHaveValue(
          searchEmployee
        );

        // Select Status
        await admin.StatusRole();

        await expect(admin.StatusdropdownInput).toHaveText("Enabled");

        // Search and Reset
        await admin.ClickSearchButton();

        await admin.ClickResetButton();

        // Search Admin user again
        await admin.ClickOnSearchUser();

        await admin.ClickSearchButton();

        // Edit Admin user
        await admin.ClickEditButton("Admin");

        // Save changes
        await admin.clickSaveButton("Successfully Updated");

        // Verify updated user
        await admin.expectAdminPageOpened();

        await admin.searchForUsername("Admin");

        await admin.expectUsernameInResults("Admin");
      }
    );


    // TEST 2: Add New Admin User
    test(
      "Add a user and verify it is saved",
      { tag: ["@add-user", "@smoke"] },
      async ({ page }) => {

        test.setTimeout(120000);

        const admin = new AdminPage(page);

        // Open Add User form
        await admin.clickAddButton();

        // Select User Role
        await admin.selectUserRole("Admin");

        // Select Employee
        const employeeName = await admin.selectEmployee("a");

        // Select Status
        await admin.selectStatus("Enabled");

        // Generate unique username
        const username = `testuser_${Date.now()}`;

        await admin.fillUsername(username);

        // Password
        const password = "W8!tR4#qZ2@pL6vN";

        await admin.fillPassword(password);

        await admin.fillConfirmPassword(password);

        // Verify entered values
        await expect(admin.usernameInput).toHaveValue(username);

        await expect(admin.passwordInput).toHaveValue(password);

        await expect(admin.confirmPasswordInput).toHaveValue(password);

        // Save User
        await admin.clickSaveButton();

        // Verify user is saved
        await admin.expectAdminPageOpened();

        await admin.searchForUsername(username);

        await admin.expectUserDetailsInResults(
          username,
          "Admin",
          employeeName,
          "Enabled"
        );
      }
    );

  });

});
