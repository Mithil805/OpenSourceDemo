import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export type BuzzFeedSort =
  | "Most Recent Posts"
  | "Most Liked Posts"
  | "Most Commented Posts";

export default class BuzzPage extends BasePage {
  readonly buzzMenu: Locator;
  readonly newsfeedHeading: Locator;
  readonly postInput: Locator;
  readonly postButton: Locator;
  readonly sharePhotosButton: Locator;
  readonly shareVideoButton: Locator;
  readonly mostRecentPostsButton: Locator;
  readonly mostLikedPostsButton: Locator;
  readonly mostCommentedPostsButton: Locator;
  readonly posts: Locator;
  readonly upcomingAnniversariesHeading: Locator;
  readonly noAnniversariesMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.buzzMenu = page.getByRole("link", { name: "Buzz", exact: true });
    this.newsfeedHeading = page.getByText("Buzz Newsfeed", { exact: true });
    this.postInput = page.getByPlaceholder("What's on your mind?");
    this.postButton = page.getByRole("button", {
      name: "Post",
      exact: true,
    });
    this.sharePhotosButton = page.getByText("Share Photos", { exact: true });
    this.shareVideoButton = page.getByText("Share Video", { exact: true });
    this.mostRecentPostsButton = page.getByText("Most Recent Posts", {
      exact: true,
    });
    this.mostLikedPostsButton = page.getByText("Most Liked Posts", {
      exact: true,
    });
    this.mostCommentedPostsButton = page.getByText("Most Commented Posts", {
      exact: true,
    });
    this.posts = page.locator(".orangehrm-buzz-post-body-text");
    this.upcomingAnniversariesHeading = page.getByText(
      "Upcoming Anniversaries",
      { exact: true },
    );
    this.noAnniversariesMessage = page.getByText("No Records Found", {
      exact: true,
    });
  }

  async openBuzz() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/buzz/viewBuzz",
    );
    await expect(this.newsfeedHeading).toBeVisible({ timeout: 30000 });
    await expect(this.postInput).toBeVisible({ timeout: 30000 });
  }

  async createPost(message: string) {
    const actionTimeout = 60000;
    await this.postInput.fill(message, { timeout: actionTimeout });
    await expect(this.postInput).toHaveValue(message, {
      timeout: actionTimeout,
    });
    await expect(this.postButton).toBeEnabled({ timeout: actionTimeout });
    await this.postButton.click({ timeout: actionTimeout });
    await expect(this.postInput).toHaveValue("", { timeout: actionTimeout });
    await this.page.reload({
      waitUntil: "domcontentloaded",
      timeout: actionTimeout,
    });
    await expect(this.newsfeedHeading).toBeVisible({ timeout: actionTimeout });
    await expect(this.posts.filter({ hasText: message }).first()).toBeVisible({
      timeout: actionTimeout,
    });
  }

  async selectFeedSort(sort: BuzzFeedSort) {
    const sortButton = {
      "Most Recent Posts": this.mostRecentPostsButton,
      "Most Liked Posts": this.mostLikedPostsButton,
      "Most Commented Posts": this.mostCommentedPostsButton,
    }[sort];

    await expect(sortButton).toBeVisible({ timeout: 30000 });
    await sortButton.click();
  }
}
