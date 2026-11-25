import { test } from "@playwright/test";
import DirectoryPage from "../PageObject/Directory.page";

test.describe("Directory", { tag: "@batch" }, () => {
	test.use({ storageState: { cookies: [], origins: [] } });

	test.beforeEach(async ({ page }) => {
		test.setTimeout(120000);
		const directory = new DirectoryPage(page);
		await directory.loginAndOpenDirectory();
	});

	test.describe("Directory Search Scenarios", { tag: "@directory" }, () => {
		test(
			"Search by employee name, job title, and location",
			{ tag: ["@search", "@regression"] },
			async ({ page }) => {
				
				test.setTimeout(180000);
				const directory = new DirectoryPage(page);

				await directory.selectEmployee("Amelia", "Amelia Brown");
				await directory.selectJobTitle("Software Engineer");
				await directory.selectLocation("Canadian Regional HQ");
				await directory.clickSearch();
				await directory.clickReset();
			},
		);
	});
});
