import { expect, test } from "@playwright/test";
import ClaimPage from "../PageObject/Claim.page";

test.describe("Claim", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const claim = new ClaimPage(page);
    await claim.openClaim();
  });

  test.describe("Employee Claim Search Scenarios", { tag: "@claim" }, () => {
    test(
      "Search claims with all filters and reset the form",
      { tag: ["@search", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const claim = new ClaimPage(page);
        

        const { employeeName, referenceId } =
          await claim.getFirstClaimIdentity();
        await claim.selectEmployee(employeeName.split(/\s+/)[0]);
        await claim.selectReferenceId(referenceId);
        await claim.selectFirstFilterOption(claim.eventNameDropdown);
        await claim.selectFirstFilterOption(claim.statusDropdown);
        await claim.fillDateFilters("2026-01-01", "2026-11-09");
        await claim.selectFirstFilterOption(claim.includeDropdown);
        await claim.clickSearch();
        await claim.clickReset();
      },
    );

    test(
      "Open Submit Claim form without submitting",
      { tag: ["@navigation", "@smoke"] },
      async ({ page }) => {
        const claim = new ClaimPage(page);
        await claim.openSubmitClaim();
      },
    );

    test(
      "Open My Claims",
      { tag: ["@navigation", "@smoke"] },
      async ({ page }) => {
        const claim = new ClaimPage(page);
        await claim.openMyClaims();
      },
    );

    test(
      "Open Assign Claim request without creating it",
      { tag: ["@navigation", "@smoke"] },
      async ({ page }) => {
        const claim = new ClaimPage(page);
        await claim.openAssignClaim();
      },
    );

    test(
      "View a claim and its expense details",
      { tag: ["@details", "@smoke"] },
      async ({ page }) => {
        const claim = new ClaimPage(page);
        await claim.openFirstClaimDetails();
      },
    );

    test(
      "Open add and edit Event forms without saving",
      { tag: ["@configuration", "@events"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const claim = new ClaimPage(page);

        await claim.openEvents();
        await claim.openAddEvent();
        await claim.cancelButton.click({ noWaitAfter: true });
        await expect(page).toHaveURL(/claim\/viewEvents/);

        await claim.openEditEvent();
        await claim.cancelButton.click({ noWaitAfter: true });
        await expect(page).toHaveURL(/claim\/viewEvents/);
      },
    );

    test(
      "Open add and edit Expense Type forms without saving",
      { tag: ["@configuration", "@expense-types"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const claim = new ClaimPage(page);

        await claim.openExpenseTypes();
        await claim.openAddExpenseType();
        await claim.cancelButton.click();
        await expect(page).toHaveURL(/claim\/viewExpense/);

        await claim.openEditExpenseType();
        await claim.cancelButton.click();
        await expect(page).toHaveURL(/claim\/viewExpense/);
      },
    );
  });
});