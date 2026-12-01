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
  readonly candidatesTab: Locator;
  readonly candidateRows: Locator;
  readonly candidateAddButton: Locator;
  readonly addCandidateHeading: Locator;
  readonly candidateFirstNameInput: Locator;
  readonly candidateMiddleNameInput: Locator;
  readonly candidateLastNameInput: Locator;
  readonly candidateEmailInput: Locator;
  readonly candidateCancelButton: Locator;
  readonly applicationStageHeading: Locator;
  readonly candidateProfileHeading: Locator;
  readonly vacanciesTab: Locator;
  readonly vacanciesHeading: Locator;
  readonly vacancyRows: Locator;
  readonly vacancyAddButton: Locator;
  readonly addVacancyHeading: Locator;
  readonly editVacancyHeading: Locator;
  readonly vacancyNameInput: Locator;
  readonly vacancyJobTitleDropdown: Locator;
  readonly vacancyDescriptionInput: Locator;
  readonly vacancyHiringManagerInput: Locator;
  readonly vacancyNumberOfPositionsInput: Locator;
  readonly vacancyCancelButton: Locator;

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
      .getByText(/(?:No Records Found|\(\d+\)\s+Records? Found)/i)
      .first();
    this.candidatesTab = page.getByText("Candidates", { exact: true }).first();
    this.candidateRows = page.getByRole("row").nth(1);
    this.candidateAddButton = page
      .locator(".orangehrm-header-container")
      .getByRole("button", { name: /Add/ });
    this.addCandidateHeading = page.getByText("Add Candidate", {
      exact: true,
    });
    this.candidateFirstNameInput = page.getByPlaceholder("First Name");
    this.candidateMiddleNameInput = page.getByPlaceholder("Middle Name");
    this.candidateLastNameInput = page.getByPlaceholder("Last Name");
    this.candidateEmailInput = page.locator(
      "//label[normalize-space()='Email']/following::input[1]",
    );
    this.candidateCancelButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
    this.applicationStageHeading = page.getByText("Application Stage", {
      exact: true,
    });
    this.candidateProfileHeading = page.getByText("Candidate Profile", {
      exact: true,
    });
    this.vacanciesTab = page.getByRole("link", {
      name: "Vacancies",
      exact: true,
    });
    this.vacanciesHeading = page.getByRole("heading", {
      name: "Vacancies",
      exact: true,
    });
    this.vacancyRows = page.getByRole("row").nth(1);
    this.vacancyAddButton = page
      .locator(".orangehrm-header-container")
      .getByRole("button", { name: /Add/ });
    this.addVacancyHeading = page.getByText("Add Vacancy", { exact: true });
    this.editVacancyHeading = page.getByText("Edit Vacancy", { exact: true });
    this.vacancyNameInput = page.locator(
      "//label[normalize-space()='Vacancy Name']/following::input[1]",
    );
    this.vacancyJobTitleDropdown = page.locator(
      "//label[normalize-space()='Job Title']/following::div[contains(@class,'oxd-select-text')][1]",
    );
    this.vacancyDescriptionInput = page.locator(
      "//label[normalize-space()='Description']/following::textarea[1]",
    );
    this.vacancyHiringManagerInput = page.locator(
      "//label[normalize-space()='Hiring Manager']/following::input[1]",
    );
    this.vacancyNumberOfPositionsInput = page.locator(
      "//label[normalize-space()='Number of Positions']/following::input[1]",
    );
    this.vacancyCancelButton = page.getByRole("button", {
      name: "Cancel",
      exact: true,
    });
  }

  async openRecruitment() {
    await this.goto(
      "https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/viewCandidates",
    );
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
    await this.candidateNameInput.press("ArrowDown");
    await this.candidateNameInput.press("Enter");
    const normalizedName = selectedCandidate.replace(/\s+/g, " ");
    const selectedNamePattern = new RegExp(
      `^${this.escapeRecruitmentRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`,
    );
    await expect(this.candidateNameInput).toHaveValue(selectedNamePattern);
    return normalizedName;
  }

  async selectCandidateIfAvailable(
    searchText: string,
  ): Promise<string | null> {
    await this.fillInput(this.candidateNameInput, searchText);
    const autocompleteOptions = this.page.locator(".oxd-autocomplete-option");
    await expect(
      autocompleteOptions.filter({ hasText: /Searching/ }),
    ).toBeHidden({ timeout: 15000 });

    const suggestion = autocompleteOptions
      .filter({ hasNotText: /No Records Found|Searching/ })
      .first();
    if (!(await suggestion.isVisible())) {
      await this.candidateNameInput.fill("");
      return null;
    }

    const selectedCandidate = (await suggestion.innerText()).trim();
    await this.candidateNameInput.press("ArrowDown");
    await this.candidateNameInput.press("Enter");
    const normalizedName = selectedCandidate.replace(/\s+/g, " ");
    const selectedNamePattern = new RegExp(
      `^${this.escapeRecruitmentRegExp(normalizedName).replace(/\s+/g, "\\s+")}$`,
    );
    await expect(this.candidateNameInput).toHaveValue(selectedNamePattern);
    return normalizedName;
  }

  async fillCandidateSearch(value: string): Promise<void> {
    await this.fillInput(this.candidateNameInput, value);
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

  async openCandidates(): Promise<void> {
    if (!new URL(this.page.url()).pathname.endsWith("/recruitment/viewCandidates")) {
      await Promise.all([
        this.page.waitForURL(/recruitment\/viewCandidates/, {
          timeout: 60000,
        }),
        this.candidatesTab.click(),
      ]);
    }
    await expect(this.page).toHaveURL(/recruitment\/viewCandidates/, {
      timeout: 60000,
    });
    await expect(this.candidateNameInput).toBeVisible({ timeout: 30000 });
    await expect(this.resultsMessage).toBeVisible({ timeout: 30000 });
  }

  async openAddCandidateForm(): Promise<void> {
    await this.openCandidates();
    await Promise.all([
      this.page.waitForURL(/recruitment\/addCandidate$/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.candidateAddButton.click(),
    ]);
    await expect(this.addCandidateHeading).toBeVisible({ timeout: 30000 });
  }

  async openFirstCandidateDetails(): Promise<boolean> {
    const resultText = await this.resultsMessage.innerText();
    if (/No Records Found/i.test(resultText)) {
      return false;
    }
    const row = this.candidateRows;
    await expect(row).toBeVisible({ timeout: 30000 });

    await Promise.all([
      this.page.waitForURL(/recruitment\/addCandidate\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      row.locator("button:has(i.bi-eye-fill)").click(),
    ]);
    await expect(this.applicationStageHeading).toBeVisible({
      timeout: 30000,
    });
    await expect(this.candidateProfileHeading).toBeVisible({
      timeout: 30000,
    });
    return true;
  }

  async openVacancies(): Promise<void> {
    await this.vacanciesTab.click();
    await expect(this.page).toHaveURL(/recruitment\/viewJobVacancy/, {
      timeout: 60000,
    });
    await expect(this.vacanciesHeading).toBeVisible({ timeout: 30000 });
    await expect(this.resultsMessage).toBeVisible({ timeout: 30000 });
  }

  async openAddVacancyForm(): Promise<void> {
    await this.openVacancies();
    await Promise.all([
      this.page.waitForURL(/recruitment\/addJobVacancy$/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.vacancyAddButton.click(),
    ]);
    await expect(this.addVacancyHeading).toBeVisible({ timeout: 30000 });
  }

  async openFirstVacancyForEdit(): Promise<boolean> {
    const resultText = await this.resultsMessage.innerText();
    if (/No Records Found/i.test(resultText)) {
      return false;
    }
    const row = this.vacancyRows;
    await expect(row).toBeVisible({ timeout: 30000 });

    await Promise.all([
      this.page.waitForURL(/recruitment\/addJobVacancy\/\d+/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      row.locator("button:has(i.bi-pencil-fill)").click(),
    ]);
    await expect(this.editVacancyHeading).toBeVisible({ timeout: 30000 });
    return true;
  }

  async selectFirstFilterOption(dropdown: Locator) {
    await expect(dropdown).toBeVisible({ timeout: 60000 });
    await dropdown.click();
    const option = this.dropdownOptions
      .filter({ visible: true })
      .filter({ hasNotText: /^(-- Select --|Select|No Records Found)$/i })
      .first();
    await expect(option).toBeVisible({ timeout: 30000 });
    const value = (await option.innerText()).trim();
    await option.click();
    await expect(dropdown).toContainText(value);
    return value;
  }

  async selectFirstFilterOptionIfAvailable(
    dropdown: Locator,
  ): Promise<string | null> {
    await expect(dropdown).toBeVisible({ timeout: 60000 });
    await dropdown.click();
    const option = this.dropdownOptions
      .filter({ visible: true })
      .filter({ hasNotText: /^(-- Select --|Select|No Records Found)$/i })
      .first();
    if (!(await option.isVisible())) {
      await expect(dropdown).toContainText("-- Select --");
      await this.page.keyboard.press("Escape");
      return null;
    }

    const value = (await option.innerText()).trim();
    await option.click();
    await expect(dropdown).toContainText(value);
    return value;
  }

  private escapeRecruitmentRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  private async selectFilterOption(dropdown: Locator, value: string) {
    await this.selectDropdownOption(dropdown, this.dropdownOptions, value);
    await expect(dropdown).toContainText(value);
  }
}
