import { test } from "@playwright/test";
import RecruitmentPage from "../PageObject/Recruitment.page";

test.describe("Recruitment", { tag: "@batch" }, () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ page }) => {
    const recruitment = new RecruitmentPage(page);
    await recruitment.loginAndOpenRecruitment();
  });

  test.describe("Candidate Search Scenarios", { tag: "@recruitment" }, () => {
    test(
      "Search candidates with all filters and reset the form",
      { tag: ["@search", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const recruitment = new RecruitmentPage(page);
        

        await recruitment.selectCandidate("a");
        await recruitment.selectFirstFilterOption(recruitment.vacancyDropdown);
        await recruitment.selectFirstFilterOption(recruitment.hiringManagerDropdown);
        await recruitment.selectFirstFilterOption(recruitment.statusDropdown);
        await recruitment.fillDateFilters("2026-01-01", "2026-09-11");
        await recruitment.fillKeywords("test");
        await recruitment.selectFirstFilterOption(
          recruitment.methodOfApplicationDropdown,
        );
        await recruitment.clickSearch();
        await recruitment.clickReset();
      },
    );
  });
});