import { expect, test } from "@playwright/test";
import PerformancePage from "../PageObject/Performance.page";

test.describe("Performance", { tag: "@batch" }, () => {
	test.use({ storageState: { cookies: [], origins: [] } });

	test.beforeEach(async ({ page }) => {
		test.setTimeout(120000);
		const performance = new PerformancePage(page);
		await performance.loginAndOpenPerformance();
		
	});

	test.describe("Performance Review Scenarios", { tag: "@performance" }, () => {
		test(
			"Select review filters and reset the form",
			{ tag: ["@filters", "@regression"] },
			async ({ page }) => {
				test.setTimeout(120000);
				const performance = new PerformancePage(page);

				await performance.selectEmployee("Amelia", "Amelia Brown");
				await performance.selectFirstFilterOption(performance.jobTitleDropdown);
				await performance.selectFirstFilterOption(performance.subUnitDropdown);
				await performance.selectFirstFilterOption(performance.includeDropdown);
				await performance.selectFirstFilterOption(
					performance.reviewStatusDropdown,
				);
				await performance.fillDateFilters("2026-01-01", "2026-09-11");

				await performance.clickSearch();
				await performance.clickReset();
			},
		);
	});
});
