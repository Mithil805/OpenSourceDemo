import { test, expect } from "@playwright/test";
import AdminPage from "../PageObject/Admin.page";

test.describe("Admin", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const admin = new AdminPage(page);
    await admin.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
    await admin.clickAdminMenu();
    await admin.expectAdminPageOpened();
  });

  test.describe("User Management Scenarios", { tag: "@admin" }, () => {
    test(
      "Edit Admin user, save, and verify it in the user list",
      { tag: ["@edit", "@regression"] },
      async ({ page }) => {
        test.setTimeout(120000);
        const admin = new AdminPage(page);

        await admin.ClickOnSearchUser();
        await expect(admin.UsernameSearchInput).toHaveValue("Admin");
        await admin.UserRoledropdownInput.scrollIntoViewIfNeeded();
        await admin.UserRoledropdownInput.click({
            force: true,
            timeout: 15000
        });
        const adminMenu = page.locator('a[href*="viewAdminModule"]');
 
await adminMenu.waitFor({ state: 'visible', timeout: 30000 });
await adminMenu.scrollIntoViewIfNeeded();
await adminMenu.click({ force: true });
        await expect(admin.UserRoledropdownInput).toHaveText("Admin");
        const searchEmployee = await admin.EmployeeNameRole("a");
        await expect(admin.EmployeeNameSearchInput).toHaveValue(searchEmployee);
        await admin.StatusRole();
        await expect(admin.StatusdropdownInput).toHaveText("Enabled");
        await admin.ClickSearchButton();
        await admin.ClickResetButton();

        await admin.ClickOnSearchUser();
        await admin.ClickSearchButton();
        await admin.ClickEditButton("Admin");
        await admin.clickSaveButton("Successfully Updated");
        await admin.expectAdminPageOpened();
        await admin.searchForUsername("Admin");
        await admin.expectUsernameInResults("Admin");
      },
    );

    test(
      "Add a user and verify it is saved",
      { tag: ["@add-user", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(120000);
        const admin = new AdminPage(page);

        await admin.clickAddButton();

        await admin.selectUserRole("Admin");
        const employeeName = await admin.selectEmployee("a");
        await admin.selectStatus("Enabled");

        const username = `testuser_${Date.now()}`;
        await admin.fillUsername(username);

        const password = "W8!tR4#qZ2@pL6vN";
        await admin.fillPassword(password);
        await admin.fillConfirmPassword(password);

        await expect(admin.usernameInput).toHaveValue(username);
        await expect(admin.passwordInput).toHaveValue(password);
        await expect(admin.confirmPasswordInput).toHaveValue(password);

        await admin.clickSaveButton();
        await admin.expectAdminPageOpened();
        await admin.searchForUsername(username);
        await admin.expectUserDetailsInResults(
          username,
          "Admin",
          employeeName,
          "Enabled",
        );
      },
    );
  });
});
