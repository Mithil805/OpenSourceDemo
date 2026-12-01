import { expect, test } from "@playwright/test";
import BuzzPage, { BuzzFeedSort } from "../PageObject/Buzz.page";

test.describe("Buzz", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const buzz = new BuzzPage(page);
    await buzz.openBuzz();
  });

  test.describe("Buzz Newsfeed Scenarios", { tag: "@buzz" }, () => {
    test(
      "Verify the post composer and upcoming anniversaries panel",
      { tag: ["@navigation", "@smoke"] },
      async ({ page }) => {
        const buzz = new BuzzPage(page);

        await expect(buzz.newsfeedHeading).toBeVisible();
        await expect(buzz.postInput).toBeVisible();
        await expect(buzz.postButton).toBeVisible();
        await expect(buzz.sharePhotosButton).toBeVisible();
        await expect(buzz.shareVideoButton).toBeVisible();
        await expect(buzz.upcomingAnniversariesHeading).toBeVisible();
        await expect(buzz.noAnniversariesMessage).toBeVisible();
      },
    );

    test(
      "Create a post from the What's on your mind composer",
      { tag: ["@post", "@regression"] },
      async ({ page }) => {
        test.setTimeout(180000);
        const buzz = new BuzzPage(page);
        const message = `Playwright Buzz post ${new Date().toISOString()}`;

        await buzz.createPost(message);
      },
    );

    test(
      "Switch between the Buzz feed sorting options",
      { tag: ["@feed", "@regression"] },
      async ({ page }) => {
        const buzz = new BuzzPage(page);
        const feedSorts: BuzzFeedSort[] = [
          "Most Recent Posts",
          "Most Liked Posts",
          "Most Commented Posts",
        ];

        for (const sort of feedSorts) {
          await buzz.selectFeedSort(sort);
          await expect(buzz.posts.first()).toBeVisible({ timeout: 30000 });
        }
      },
    );
  });
});