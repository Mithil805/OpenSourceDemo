import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class RecruitmentPage extends BasePage {
  readonly recruitmentMenu: Locator;
  readonly candidateNameInput: Locator;
  readonly vacancyDropdown: Locator;
  readonly hiringManagerDropdown: Locator;
  readonly statusDropdown: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly keywordsInput: Locator;
  readonly methodOfApplicationDropdown: Locator;
  readonly dropdownOptions: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly resultsMessage: Locator;

  constructor(page: Page) {
    super(page);

    this.recruitmentMenu = page.getByRole("link", { name: "Recruitment" });
    this.candidateNameInput = page.locator(
      "//label[normalize-space()='Candidate Name']/following::input[1]",
    );
    this.vacancyDropdown = page.locator(
      "//label[normalize-space()='Vacancy']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.hiringManagerDropdown = page.locator(
      "//label[normalize-space()='Hiring Manager']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.statusDropdown = page.locator(
      "//label[normalize-space()='Status']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.fromDateInput = page.getByPlaceholder("From");
    this.toDateInput = page.getByPlaceholder("To");
    this.keywordsInput = page.locator(
      "//label[normalize-space()='Keywords']/following::input[1]",
    );
    this.methodOfApplicationDropdown = page.locator(
      "//label[normalize-space()='Method of Application']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.dropdownOptions = page.locator(".oxd-select-option");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.resultsMessage = page
      .locator(".oxd-text--span")
      .filter({ hasText: /Records Found|No Records Found/i });
  }

  async loginAndOpenRecruitment(username = "Admin", password = "admin123") {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
    );
    await this.fillInput(
      this.page.getByRole("textbox", { name: "Username" }),
      username,
    );
    await this.fillInput(
      this.page.getByRole("textbox", { name: "Password" }),
      password,
    );
    await this.page.getByRole("button", { name: "Login" }).click();
    await expect(this.page).toHaveURL(/dashboard/);

    await expect(this.recruitmentMenu).toBeVisible({ timeout: 60000 });
 
 await Promise.all([
     this.page.waitForURL(/recruitment/, {
        timeout: 30000
    }),
    this.recruitmentMenu.click({
        force: true
    })
]);
 
await expect(this.candidateNameInput).toBeVisible({ timeout: 30000 });
    await expect(this.candidateNameInput).toBeVisible({ timeout: 30000 });
  }

  async selectCandidate(searchText: string, expectedName?: string) {
    await this.fillInput(this.candidateNameInput, searchText);
    const suggestions = this.page
      .locator(".oxd-autocomplete-option")
      .filter({ hasNotText: /No Records Found|Searching/ });
    const suggestion = expectedName
      ? suggestions.filter({
          hasText: new RegExp(
            `^${this.escapeRecruitmentRegExp(expectedName.trim().replace(/\s+/g, " ")).replace(/\s+/g, "\\s+")}$`,
          ),
        })
      : suggestions.first();

    await expect(suggestion).toBeVisible({ timeout: 30000 });
    const selectedCandidate = (await suggestion.innerText()).trim();
    await suggestion.click();
    const normalizedName = selectedCandidate.replace(/\s+/g, " ");
    const selectedNamePattern = new RegExp(
      `^${this.escapeRecruitmentRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`,
    );
    await expect(this.candidateNameInput).toHaveValue(selectedNamePattern);
    return normalizedName;
  }

  async selectVacancy(value: string) {
    await this.selectFilterOption(this.vacancyDropdown, value);
  }

  async selectHiringManager(value: string) {
    await this.selectFilterOption(this.hiringManagerDropdown, value);
  }

  async selectStatus(value: string) {
    await this.selectFilterOption(this.statusDropdown, value);
  }

  async selectMethodOfApplication(value: string) {
    await this.selectFilterOption(this.methodOfApplicationDropdown, value);
  }

  async fillKeywords(value: string) {
    await this.fillInput(this.keywordsInput, value);
  }

  async fillDateFilters(fromDate: string, toDate: string) {
    for (const [input, date] of [
      [this.fromDateInput, fromDate],
      [this.toDateInput, toDate],
    ] as const) {
      await expect(input).toBeVisible({ timeout: 30000 });
      await input.click();
      await input.press("ControlOrMeta+A");
      await input.press("Backspace");
      await input.pressSequentially(date);
      await expect(input).toHaveValue(date);
    }
  }

  async clickSearch() {
    await expect(this.searchButton).toBeEnabled();
    await this.searchButton.click();
    await expect(this.resultsMessage).toBeVisible({ timeout: 60000 });
  }

  async clickReset() {
    await this.resetButton.click();
    await expect(this.candidateNameInput).toHaveValue("");
    await expect(this.vacancyDropdown).toContainText("-- Select --");
    await expect(this.hiringManagerDropdown).toContainText("-- Select --");
    await expect(this.statusDropdown).toContainText("-- Select --");
    await expect(this.fromDateInput).toHaveValue("");
    await expect(this.toDateInput).toHaveValue("");
    await expect(this.keywordsInput).toHaveValue("");
    await expect(this.methodOfApplicationDropdown).toContainText("-- Select --");
  }

  async selectFirstFilterOption(dropdown: Locator) {
    await expect(dropdown).toBeVisible({ timeout: 60000 });
    await dropdown.click();
    const option = this.dropdownOptions
      .filter({ hasNotText: /^(-- Select --|Select)$/i })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    await expect(dropdown).toContainText(value);
    return value;
  }

  private async selectFilterOption(dropdown: Locator, value: string) {
    await this.selectDropdownOption(dropdown, this.dropdownOptions, value);
    await expect(dropdown).toContainText(value);
  }

  private escapeRecruitmentRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
