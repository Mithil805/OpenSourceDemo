import { expect, test } from "@playwright/test";
import PerformancePage from "../PageObject/Performance.page";

test.describe("Performance", { tag: "@batch" }, () => {
	test.beforeEach(async ({ page }) => {
		test.setTimeout(120000);
		const performance = new PerformancePage(page);
		await performance.openPerformance();
		
	});

	test.describe("Performance Review Scenarios", { tag: "@performance" }, () => {
		test(
			"Select review filters and reset the form",
			{ tag: ["@filters", "@regression"] },
			async ({ page }) => {
				test.setTimeout(120000);
				const performance = new PerformancePage(page);

				await performance.selectEmployee("a");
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

	test.describe("Trackers, Reviews, and KPIs", { tag: "@performance" }, () => {
		test(
			"Open performance tracker forms without saving",
			{ tag: ["@trackers", "@smoke"] },
			async ({ page }) => {
				test.setTimeout(180000);
				const performance = new PerformancePage(page);

				await performance.openPerformanceTrackers();
				await performance.openAddPerformanceTracker();
				await performance.cancelButton.click();
				await expect(page).toHaveURL(/performance\/viewPerformanceTracker/);

				await performance.openFirstPerformanceTrackerForEdit();
				await performance.cancelButton.click();
				await expect(page).toHaveURL(/performance\/viewPerformanceTracker/);
			},
		);

		test(
			"Open employee and personal tracker logs",
			{ tag: ["@trackers", "@details"] },
			async ({ page }) => {
				test.setTimeout(180000);
				const performance = new PerformancePage(page);

				await performance.openEmployeeTrackers();
				await performance.openFirstTrackerLogs();
				await performance.openMyTrackers();
				await performance.openFirstTrackerLogs(true);
			},
		);

		test(
			"Open personal reviews and the add-review form without saving",
			{ tag: ["@reviews", "@smoke"] },
			async ({ page }) => {
				test.setTimeout(180000);
				const performance = new PerformancePage(page);

				await performance.openMyReviews();
				await performance.openAddReview();
				await performance.cancelButton.click();
				await expect(page).toHaveURL(/performance\/searchPerformanceReview/);
			},
		);

		test(
			"Open KPI list and add/edit forms without saving",
			{ tag: ["@kpi", "@smoke"] },
			async ({ page }) => {
				test.setTimeout(180000);
				const performance = new PerformancePage(page);

				await performance.openKpis();
				await performance.openAddKpi();
				await performance.cancelButton.click();
				await expect(page).toHaveURL(/performance\/searchKpi/);

				await performance.openFirstKpiForEdit();
				await performance.cancelButton.click();
				await expect(page).toHaveURL(/performance\/searchKpi/);
			},
		);
	});
});
