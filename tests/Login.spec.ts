import { test, expect } from "@playwright/test";
import userData from "../TestData/userData.json";
import LoginPage from "../PageObject/Login.page";

test.use({ storageState: { cookies: [], origins: [] } });

test("Verify Login Functionality", async ({ page }) => {
  const login = new LoginPage(page);

  await login.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );
  await login.fillCredentials(userData.username, userData.password);
  await login.clickLogin();
  

  await expect(page).toHaveURL(/dashboard/);
  await expect(login.dashboardHeading).toBeVisible();
  await expect(login.userMenu).toBeVisible();
});
