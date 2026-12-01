import { expect, test } from "@playwright/test";
import RecruitmentPage from "../PageObject/Recruitment.page";

test.describe("Recruitment", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const recruitment = new RecruitmentPage(page);
    await recruitment.openRecruitment();
  });

  test.describe("Candidate Search Scenarios", { tag: "@recruitment" }, () => {
    test(
      "Search candidates with available filters and reset the form",
      { tag: ["@search", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const recruitment = new RecruitmentPage(page);

        const candidateName =
          await recruitment.selectCandidateIfAvailable("a");
        if (candidateName !== null) {
          await expect
            .poll(async () =>
              (await recruitment.candidateNameInput.inputValue())
                .trim()
                .replace(/\s+/g, " "),
            )
            .toBe(candidateName.trim().replace(/\s+/g, " "));
        }
        const filterOptions = [
          ["vacancy", recruitment.vacancyDropdown],
          ["hiring manager", recruitment.hiringManagerDropdown],
          ["status", recruitment.statusDropdown],
          ["method of application", recruitment.methodOfApplicationDropdown],
        ] as const;
        for (const [filterName, dropdown] of filterOptions) {
          const selected =
            await recruitment.selectFirstFilterOptionIfAvailable(dropdown);
          if (selected === null) {
            await expect(dropdown).toContainText("-- Select --");
          }
        }
        await recruitment.fillDateFilters("2026-01-01", "2026-09-11");
        await recruitment.fillKeywords("test");
        await recruitment.clickSearch();
        await recruitment.clickReset();
      },
    );
  });

  test.describe("Candidate and Vacancy Screens", { tag: "@recruitment" }, () => {
    test(
      "Open the candidate form and view an existing candidate",
      { tag: ["@candidate", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const recruitment = new RecruitmentPage(page);

        await recruitment.openAddCandidateForm();
        await expect(recruitment.candidateFirstNameInput).toBeVisible();
        await expect(recruitment.candidateMiddleNameInput).toBeVisible();
        await expect(recruitment.candidateLastNameInput).toBeVisible();
        await expect(recruitment.candidateEmailInput).toBeVisible();
        await recruitment.candidateCancelButton.click();
        await expect(page).toHaveURL(/recruitment\/viewCandidates/);

        const hasCandidate = await recruitment.openFirstCandidateDetails();
        if (!hasCandidate) {
          await expect(recruitment.resultsMessage).toContainText(
            "No Records Found",
          );
        }
      },
    );

    test(
      "Open add and edit vacancy forms without saving",
      { tag: ["@vacancy", "@smoke"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const recruitment = new RecruitmentPage(page);

        await recruitment.openAddVacancyForm();
        await expect(recruitment.vacancyNameInput).toBeVisible();
        await expect(recruitment.vacancyJobTitleDropdown).toBeVisible();
        await expect(recruitment.vacancyDescriptionInput).toBeVisible();
        await expect(recruitment.vacancyHiringManagerInput).toBeVisible();
        await expect(recruitment.vacancyNumberOfPositionsInput).toBeVisible();
        await recruitment.vacancyCancelButton.click();
        await expect(page).toHaveURL(/recruitment\/viewJobVacancy/);

        const hasVacancy = await recruitment.openFirstVacancyForEdit();
        if (hasVacancy) {
          await expect(recruitment.vacancyNameInput).toBeVisible();
          await expect(recruitment.vacancyJobTitleDropdown).toBeVisible();
          await recruitment.vacancyCancelButton.click();
          await expect(page).toHaveURL(/recruitment\/viewJobVacancy/);
        } else {
          await expect(recruitment.resultsMessage).toContainText(
            "No Records Found",
          );
        }
      },
    );
  });
});