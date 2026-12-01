import { test } from "@playwright/test";
import MyInfoPage from "../PageObject/MyInfo.page";

test.describe("My Info", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(180000);
    const myInfo = new MyInfoPage(page);

    await myInfo.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
    );
    await myInfo.openMyInfo();
  });

  test(
    "Open each employee profile section",
    { tag: ["@my-info", "@smoke"] },
    async ({ page }) => {
      const myInfo = new MyInfoPage(page);

      for (const section of myInfo.sectionNames) {
        await myInfo.openSection(section);
      }
    },
  );
});
