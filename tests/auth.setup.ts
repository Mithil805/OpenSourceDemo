import { test as setup, expect } from "@playwright/test";
import { demoCredentials } from "../PageObject/Base.page";

const authFile = "playwright/.auth/user.json";

setup("authenticate", async ({ page }) => {
  setup.setTimeout(120000);
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  const usernameInput = page.locator("input[name='username']");
  const passwordInput = page.locator("input[name='password']");
  const loginButton = page.getByRole("button", {
    name: "Login",
    exact: true,
  });
  await expect(usernameInput).toBeVisible({ timeout: 60000 });
  await expect(passwordInput).toBeVisible({ timeout: 60000 });
  await usernameInput.fill(demoCredentials.username);
  await passwordInput.fill(demoCredentials.password);
  await Promise.all([
    page.waitForURL(/dashboard/, {
      timeout: 60000,
      waitUntil: "domcontentloaded",
    }),
    loginButton.click(),
  ]);
  await expect(
    page.getByRole("heading", { name: "Dashboard", exact: true }),
  ).toBeVisible({ timeout: 60000 });
  

  await page.context().storageState({ path: authFile });
});
