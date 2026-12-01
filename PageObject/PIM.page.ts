import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class PIMPage extends BasePage {
  readonly pimMenu: Locator;
  readonly employeeNameInput: Locator;
  readonly employeeIdInput: Locator;
  readonly employmentStatusDropdown: Locator;
  readonly includeDropdown: Locator;
  readonly supervisorNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly subUnitDropdown: Locator;
  readonly dropdownOptions: Locator;
  
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly addEmployeeFirstNameInput: Locator;
  readonly addEmployeeMiddleNameInput: Locator;
  readonly addEmployeeLastNameInput: Locator;
  readonly newEmployeeIdInput: Locator;
  readonly createLoginDetailsCheckbox: Locator;
  readonly createLoginDetailsToggle: Locator;
  readonly newEmployeeUsernameInput: Locator;
  readonly newEmployeePasswordInput: Locator;
  readonly confirmNewEmployeePasswordInput: Locator;
  readonly employeePhotoFileInput: Locator;
  readonly saveEmployeeButton: Locator;
  readonly cancelEmployeeButton: Locator;
  readonly personalDetailsOtherIdInput: Locator;
  readonly driversLicenseInput: Locator;
  readonly licenseExpiryDateInput: Locator;
  readonly nationalityDropdown: Locator;
  readonly maritalStatusDropdown: Locator;
  readonly dateOfBirthInput: Locator;
  readonly maleGenderRadio: Locator;
  readonly personalDetailsSaveButton: Locator;
  readonly bloodTypeDropdown: Locator;
  readonly testFieldInput: Locator;
  readonly customFieldsSaveButton: Locator;
  readonly employeeRows: Locator;

  constructor(page: Page) {
    super(page);

    this.pimMenu = page.getByRole("link", { name: "PIM" });
    this.employeeNameInput = page.locator(
      "//label[normalize-space()='Employee Name']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.employeeIdInput = page.locator(
      "//label[normalize-space()='Employee Id']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.employmentStatusDropdown = page.locator(
      "//label[normalize-space()='Employment Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.includeDropdown = page.locator(
      "//label[normalize-space()='Include']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.supervisorNameInput = page.locator(
      "//label[normalize-space()='Supervisor Name']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.jobTitleDropdown = page.locator(
      "//label[normalize-space()='Job Title']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.subUnitDropdown = page.locator(
      "//label[normalize-space()='Sub Unit']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );

    this.dropdownOptions = page.locator(".oxd-select-option");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.addButton = page
      .locator(".orangehrm-header-container")
      .getByRole("button", { name: /Add/ });
    this.addEmployeeFirstNameInput = page.locator('input[name="firstName"]');
    this.addEmployeeMiddleNameInput = page.locator('input[name="middleName"]');
    this.addEmployeeLastNameInput = page.locator('input[name="lastName"]');
    this.newEmployeeIdInput = page.locator(
      "//label[normalize-space()='Employee Id']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.createLoginDetailsCheckbox = page.getByRole("checkbox");
    this.createLoginDetailsToggle = page.locator(".oxd-switch-wrapper");
    this.newEmployeeUsernameInput = page.locator(
      "//label[normalize-space()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.newEmployeePasswordInput = page.locator(
      "//label[normalize-space()='Password']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.confirmNewEmployeePasswordInput = page.locator(
      "//label[normalize-space()='Confirm Password']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.employeePhotoFileInput = page.locator('input[type="file"]');
    this.saveEmployeeButton = page.getByRole("button", { name: "Save" });
    this.cancelEmployeeButton = page.getByRole("button", { name: "Cancel" });
    this.personalDetailsOtherIdInput = page.locator(
      "//label[normalize-space()='Other Id']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.driversLicenseInput = page.locator(
      "//label[contains(normalize-space(),\"Driver's License Number\")]/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.licenseExpiryDateInput = page.locator(
      "//label[normalize-space()='License Expiry Date']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.nationalityDropdown = page.locator(
      "//label[normalize-space()='Nationality']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.maritalStatusDropdown = page.locator(
      "//label[normalize-space()='Marital Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.dateOfBirthInput = page.locator(
      "//label[normalize-space()='Date of Birth']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.maleGenderRadio = page.getByRole("radio", {
      name: "Male",
      exact: true,
    });
    this.personalDetailsSaveButton = page
      .getByRole("button", { name: "Save" })
      .first();
    this.bloodTypeDropdown = page.locator(
      "//label[normalize-space()='Blood Type']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.testFieldInput = page.locator(
      "//label[normalize-space()='Test_Field']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.customFieldsSaveButton = page
      .getByRole("button", { name: "Save" })
      .nth(1);
    this.employeeRows = page.locator(".oxd-table-card");
  }

  async clickPIMMenu() {
    await expect(this.pimMenu).toBeVisible({ timeout: 60000 });
    const employeeListResponse = this.page.waitForResponse(
      (response) =>
        new URL(response.url()).pathname.endsWith("/api/v2/pim/employees") &&
        response.request().method() === "GET",
      { timeout: 60000 },
    );
    await this.pimMenu.click();
    await this.expectEmployeeListOpened();
    const response = await employeeListResponse;
    expect(response.ok(), `Employee list failed: ${response.status()}`).toBe(
      true,
    );
  }

  async expectEmployeeListOpened() {
    await expect(this.page).toHaveURL(/pim\/viewEmployeeList/, {
      timeout: 60000,
    });
  }

  async fillEmployeeName(name: string) {
    await this.fillInput(this.employeeNameInput, name);
  }

  async selectEmployee(searchText: string): Promise<string> {
    const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
    const normalizedName = normalize(searchText);
    const nameParts = normalizedName.split(" ");
    const searchTerms = [
      normalizedName,
      nameParts[0],
      nameParts[nameParts.length - 1],
    ].filter((term, index, terms) => term && terms.indexOf(term) === index);
    const optionItems = this.page.locator(".oxd-autocomplete-option");
    const suggestions = optionItems.filter({
      hasNotText: /No Records Found|Searching/,
    });

    for (const term of searchTerms) {
      const searchResponse = this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname.endsWith("/api/v2/pim/employees") &&
          response.request().method() === "GET",
        { timeout: 60000 },
      );
      await this.fillInput(this.employeeNameInput, term);
      const response = await searchResponse;
      expect(
        response.ok(),
        `Employee autocomplete failed: ${response.status()}`,
      ).toBe(true);

      await expect
        .poll(
          async () =>
            (await suggestions.count()) > 0 ||
            (await optionItems.filter({ hasText: /No Records Found/ }).count()) >
              0,
          { timeout: 20000 },
        )
        .toBe(true);

      const suggestionTexts = (await suggestions.allTextContents()).map(normalize);
      const suggestionIndex = suggestionTexts.findIndex((suggestion) => {
        const normalizedSuggestion = suggestion.toLowerCase();
        return (
          normalizedSuggestion.includes(nameParts[0].toLowerCase()) &&
          normalizedSuggestion.includes(
            nameParts[nameParts.length - 1].toLowerCase(),
          )
        );
      });
      if (suggestionIndex < 0) {
        continue;
      }

      await suggestions.nth(suggestionIndex).click();
      const selectedEmployee = normalize(
        await this.employeeNameInput.inputValue(),
      );
      expect(selectedEmployee).not.toBe("");
      expect(selectedEmployee.toLowerCase()).toContain(
        nameParts[0].toLowerCase(),
      );
      expect(selectedEmployee.toLowerCase()).toContain(
        nameParts[nameParts.length - 1].toLowerCase(),
      );
      return selectedEmployee;
    }

    throw new Error(
      `No autocomplete result matched employee "${normalizedName}".`,
    );
  }

  async fillEmployeeId(employeeId: string) {
    await this.fillInput(this.employeeIdInput, employeeId);
  }

  async getFirstEmployeeId(): Promise<string> {
    const firstRow = this.page.locator(".oxd-table-card").first();
    await expect(firstRow).toBeVisible({ timeout: 60000 });

    const employeeId = (
      await firstRow.locator(".oxd-table-cell").nth(1).innerText()
    ).trim();
    expect(employeeId).not.toBe("");
    return employeeId;
  }

  async getFirstEmployeeFromResults(): Promise<{
    employeeName: string;
    employeeId: string;
  }> {
    const firstRow = this.employeeRows.first();
    await expect(firstRow).toBeVisible({ timeout: 60000 });

    const cells = firstRow.locator(".oxd-table-cell");
    const employeeId = (await cells.nth(1).innerText()).trim();
    const firstAndMiddleName = (await cells.nth(2).innerText())
      .replace(/\s+/g, " ")
      .trim();
    const lastName = (await cells.nth(3).innerText())
      .replace(/\s+/g, " ")
      .trim();
    const employeeName = [firstAndMiddleName, lastName]
      .filter(Boolean)
      .join(" ");

    expect(employeeId).not.toBe("");
    expect(employeeName).not.toBe("");
    return { employeeName, employeeId };
  }

  async getDifferentEmployeeName(excludedName: string): Promise<string> {
    const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
    const excluded = normalize(excludedName);
    await expect
      .poll(async () => this.employeeRows.count(), { timeout: 60000 })
      .toBeGreaterThan(0);

    const rowCount = await this.employeeRows.count();
    for (let index = 0; index < rowCount; index += 1) {
      const cells = this.employeeRows.nth(index).locator(".oxd-table-cell");
      const firstAndMiddleName = await cells.nth(2).innerText();
      const lastName = await cells.nth(3).innerText();
      const employeeName = normalize(`${firstAndMiddleName} ${lastName}`);
      if (employeeName && employeeName !== excluded) {
        return employeeName;
      }
    }

    throw new Error(
      `No employee other than "${excludedName}" is available to use as a supervisor.`,
    );
  }

  async getEmployeeWithMostSearchDetails(): Promise<{
    employeeName: string;
    employeeId: string;
    employmentStatus: string;
    jobTitle: string;
    subUnit: string;
    supervisorName: string;
  } | null> {
    await expect
      .poll(async () => this.employeeRows.count(), { timeout: 60000 })
      .toBeGreaterThan(0);
    const rowCount = await this.employeeRows.count();
    let bestEmployee: {
      employeeName: string;
      employeeId: string;
      employmentStatus: string;
      jobTitle: string;
      subUnit: string;
      supervisorName: string;
    } | null = null;
    let bestScore = -1;

    for (let index = 0; index < rowCount; index += 1) {
      const cells = this.employeeRows.nth(index).locator(".oxd-table-cell");
      const values = await Promise.all(
        [1, 2, 3, 4, 5, 6, 7].map(async (cellIndex) =>
          (await cells.nth(cellIndex).innerText()).replace(/\s+/g, " ").trim(),
        ),
      );
      const [
        employeeId,
        firstAndMiddleName,
        lastName,
        jobTitle,
        employmentStatus,
        subUnit,
        supervisorName,
      ] = values;

      if (employeeId && firstAndMiddleName && lastName) {
        const score = [jobTitle, employmentStatus, subUnit, supervisorName]
          .filter((value) => value && value !== "--")
          .length;
        if (score > bestScore) {
          bestScore = score;
          bestEmployee = {
            employeeId,
            employeeName: `${firstAndMiddleName} ${lastName}`,
            jobTitle: jobTitle === "--" ? "" : jobTitle,
            employmentStatus:
              employmentStatus === "--" ? "" : employmentStatus,
            subUnit: subUnit === "--" ? "" : subUnit,
            supervisorName: supervisorName === "--" ? "" : supervisorName,
          };
        }
      }
    }

    return bestEmployee;
  }

  async selectFirstAvailableDropdownOption(dropdown: Locator): Promise<string> {
    await expect(dropdown).toBeVisible({ timeout: 60000 });
    await dropdown.click();

    const optionText = (await this.dropdownOptions.allTextContents())
      .map((text) => text.trim())
      .find((text) => text.length > 0 && text !== "-- Select --");
    if (!optionText) {
      throw new Error("No selectable option was available in the dropdown.");
    }

    const option = this.dropdownOptions.filter({
      hasText: new RegExp(`^${this.escapePimRegExp(optionText)}$`, "i"),
    });
    await expect(option).toBeVisible({ timeout: 20000 });
    await option.click();
    return optionText;
  }

  async selectFirstAvailableSupervisor(
    searchText = "a",
    excludedName = "",
  ): Promise<string> {
    const normalizedSearch = searchText.replace(/\s+/g, " ").trim();
    const searchTerms = [
      normalizedSearch,
      ...normalizedSearch.split(" ").filter((part) => part.length > 1),
    ].filter((term, index, terms) => term && terms.indexOf(term) === index);
    const optionItems = this.page.locator(".oxd-autocomplete-option");
    const suggestions = optionItems.filter({
      hasNotText: /No Records Found|Searching/,
    });
    const normalize = (value: string) => value.replace(/\s+/g, " ").trim();

    for (const term of searchTerms) {
      const supervisorSearchResponse = this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname.endsWith("/api/v2/pim/employees") &&
          response.request().method() === "GET",
        { timeout: 60000 },
      );
      await this.fillInput(this.supervisorNameInput, term);
      await expect(
        this.page.getByRole("option", { name: /Searching/ }),
      ).toBeHidden({ timeout: 20000 });
      const response = await supervisorSearchResponse;
      expect(
        response.ok(),
        `Supervisor search failed: ${response.status()}`,
      ).toBe(true);

      await expect
        .poll(
          async () =>
            (await suggestions.count()) > 0 ||
            (await optionItems.filter({ hasText: /No Records Found/ }).count()) >
              0,
          { timeout: 20000 },
        )
        .toBe(true);

      const suggestionTexts = (await suggestions.allTextContents()).map(normalize);
      const desiredIndex = suggestionTexts.findIndex(
        (name) => name.toLowerCase() === normalizedSearch.toLowerCase(),
      );
      const availableIndex =
        desiredIndex >= 0
          ? desiredIndex
          : suggestionTexts.findIndex(
              (name) =>
                name &&
                (!excludedName ||
                  name.toLowerCase() !== normalize(excludedName).toLowerCase()),
            );
      if (availableIndex < 0) {
        continue;
      }

      const suggestion = suggestions.nth(availableIndex);
      await expect(suggestion).toBeVisible({ timeout: 20000 });
      await suggestion.click();

      const selectedSupervisor = normalize(
        await this.supervisorNameInput.inputValue(),
      );
      expect(selectedSupervisor).not.toBe("");
      if (excludedName) {
        expect(selectedSupervisor.toLowerCase()).not.toBe(
          normalize(excludedName).toLowerCase(),
        );
      }
      return selectedSupervisor;
    }

    throw new Error(
      `No available supervisor suggestion matched "${normalizedSearch}".`,
    );
  }

  async selectEmploymentStatus(status: string) {
    await this.selectDropdownOption(
      this.employmentStatusDropdown,
      this.dropdownOptions,
      status,
    );
  }

  async selectInclude(include: string) {
    await this.selectDropdownOption(
      this.includeDropdown,
      this.dropdownOptions,
      include,
    );
  }

  async selectSupervisor(
    searchText: string,
    supervisorName?: string,
  ): Promise<string | null> {
    const normalize = (value: string) => value.replace(/\s+/g, " ").trim();
    const expectedName = normalize(supervisorName || searchText);
    const nameParts = expectedName.split(" ");
    const searchTerms = [
      normalize(searchText),
      nameParts[0],
      nameParts[nameParts.length - 1],
    ].filter((term, index, terms) => term && terms.indexOf(term) === index);
    const optionItems = this.page.locator(".oxd-autocomplete-option");
    const suggestions = optionItems.filter({
      hasNotText: /No Records Found|Searching/,
    });

    for (const term of searchTerms) {
      const supervisorSearchResponse = this.page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname.endsWith("/api/v2/pim/employees") &&
          response.request().method() === "GET",
        { timeout: 60000 },
      );
      await this.fillInput(this.supervisorNameInput, term);
      const response = await supervisorSearchResponse;
      expect(
        response.ok(),
        `Supervisor search failed: ${response.status()}`,
      ).toBe(true);

      await expect
        .poll(
          async () =>
            (await suggestions.count()) > 0 ||
            (await optionItems.filter({ hasText: /No Records Found/ }).count()) >
              0,
          { timeout: 20000 },
        )
        .toBe(true);

      const suggestionTexts = (await suggestions.allTextContents()).map(normalize);
      const suggestionIndex = suggestionTexts.findIndex((suggestion) => {
        const normalizedSuggestion = suggestion.toLowerCase();
        return (
          normalizedSuggestion.includes(nameParts[0].toLowerCase()) &&
          normalizedSuggestion.includes(
            nameParts[nameParts.length - 1].toLowerCase(),
          )
        );
      });
      if (suggestionIndex < 0) {
        continue;
      }

      await suggestions.nth(suggestionIndex).click();
      const selectedSupervisor = normalize(
        await this.supervisorNameInput.inputValue(),
      );
      expect(selectedSupervisor).not.toBe("");
      expect(selectedSupervisor.toLowerCase()).toContain(
        nameParts[0].toLowerCase(),
      );
      expect(selectedSupervisor.toLowerCase()).toContain(
        nameParts[nameParts.length - 1].toLowerCase(),
      );
      return selectedSupervisor;
    }

    return null;
  }

  async selectJobTitle(jobTitle: string) {
    await this.selectDropdownOption(
      this.jobTitleDropdown,
      this.dropdownOptions,
      jobTitle,
    );
  }

  async selectSubUnit(subUnit: string) {
    await this.selectDropdownOption(
      this.subUnitDropdown,
      this.dropdownOptions,
      subUnit,
    );
  }

  async clickSearch() {
    await expect(this.searchButton).toBeVisible({ timeout: 60000 });
    const searchResponse = this.page.waitForResponse(
      (response) => {
        const url = new URL(response.url());
        if (
          !url.pathname.endsWith("/api/v2/pim/employees") ||
          response.request().method() !== "GET"
        ) {
          return false;
        }
        return true;
      },
      { timeout: 60000 },
    );

    await this.searchButton.click();
    const response = await searchResponse;
    const responseDetails = response.ok() ? "" : await response.text();
    expect(
      response.ok(),
      `Employee search failed: ${response.status()} ${responseDetails}`,
    ).toBe(true);
  }

  async expectEmployeeInResults(
    employeeName: string,
    expectedEmployeeId?: string,
  ): Promise<string> {
    const nameParts = employeeName.trim().split(/\s+/);
    const firstName = this.escapePimRegExp(nameParts[0]);
    const lastName = this.escapePimRegExp(nameParts[nameParts.length - 1]);
    const matchingRows = this.employeeRows.filter({
      hasText: new RegExp(`${firstName}[\\s\\S]*${lastName}`, "i"),
    });

    await expect(matchingRows.first()).toBeVisible({ timeout: 60000 });
    const employeeId = (
      await matchingRows.first().locator(".oxd-table-cell").nth(1).innerText()
    ).trim();
    expect(employeeId).not.toBe("");

    if (expectedEmployeeId) {
      expect(employeeId).toBe(expectedEmployeeId);
    }

    return employeeId;
  }

  async expectEmployeeDetailsInResults(details: {
    employeeName: string;
    employeeId: string;
    jobTitle: string;
    employmentStatus: string;
    subUnit: string;
    supervisorName: string;
  }) {
    const nameParts = details.employeeName.trim().split(/\s+/);
    const firstName = this.escapePimRegExp(nameParts[0]);
    const lastName = this.escapePimRegExp(nameParts[nameParts.length - 1]);
    const row = this.employeeRows.filter({
      hasText: new RegExp(`${firstName}[\\s\\S]*${lastName}`, "i"),
    });

    await expect(row).toHaveCount(1, { timeout: 60000 });
    await expect(row.locator(".oxd-table-cell").nth(1)).toHaveText(
      details.employeeId,
    );
    await expect(row.locator(".oxd-table-cell").nth(4)).toContainText(
      details.jobTitle,
    );
    await expect(row.locator(".oxd-table-cell").nth(5)).toContainText(
      details.employmentStatus,
    );
    await expect(row.locator(".oxd-table-cell").nth(6)).toContainText(
      details.subUnit,
    );
    const supervisorNameParts = details.supervisorName.trim().split(/\s+/);
    const supervisorCell = row.locator(".oxd-table-cell").nth(7);
    await expect(supervisorCell).toContainText(supervisorNameParts[0]);
    await expect(supervisorCell).toContainText(
      supervisorNameParts[supervisorNameParts.length - 1],
    );
  }

  async clickReset() {
    await expect(this.resetButton).toBeVisible({ timeout: 60000 });
    await this.resetButton.click();
  }

  async waitForReviewBeforeSubmit() {
    await this.page.waitForTimeout(30_000);
  }

  async clickAddEmployee() {
    await this.expectEmployeeListOpened();
    await expect(this.addButton).toBeVisible({ timeout: 60000 });
    await expect(this.addButton).toBeEnabled({ timeout: 60000 });
    await Promise.all([
      this.page.waitForURL(/pim\/addEmployee/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.addButton.click(),
    ]);
    await this.expectAddEmployeePageOpened();
  }

  async expectAddEmployeePageOpened() {
    await expect(this.page).toHaveURL(/pim\/addEmployee/, {
      timeout: 60000,
    });
    await expect(
      this.page.getByRole("heading", { name: "Add Employee" }),
    ).toBeVisible({ timeout: 60000 });
    await expect(this.addEmployeeFirstNameInput).toBeVisible({
      timeout: 60000,
    });
    await expect(this.addEmployeeMiddleNameInput).toBeVisible({
      timeout: 60000,
    });
    await expect(this.addEmployeeLastNameInput).toBeVisible({
      timeout: 60000,
    });
    await expect(this.newEmployeeIdInput).toBeVisible({ timeout: 60000 });
    await expect(this.createLoginDetailsCheckbox).toBeVisible({
      timeout: 60000,
    });
    await expect(this.employeePhotoFileInput).toBeAttached({
      timeout: 60000,
    });
    await expect(this.saveEmployeeButton).toBeVisible({ timeout: 60000 });
    await expect(this.cancelEmployeeButton).toBeVisible({ timeout: 60000 });
  }

  async fillNewEmployeeName(details: {
    firstName: string;
    middleName?: string;
    lastName: string;
  }) {
    await this.expectAddEmployeePageOpened();
    await this.fillInput(this.addEmployeeFirstNameInput, details.firstName);
    if (details.middleName) {
      await this.fillInput(
        this.addEmployeeMiddleNameInput,
        details.middleName,
      );
    }
    await this.fillInput(this.addEmployeeLastNameInput, details.lastName);
  }

  async fillNewEmployeeId(employeeId: string) {
    await this.fillInput(this.newEmployeeIdInput, employeeId);
  }

  async enableCreateLoginDetails() {
    await expect(this.createLoginDetailsCheckbox).toBeVisible({
      timeout: 60000,
    });
    if (!(await this.createLoginDetailsCheckbox.isChecked())) {
      await this.createLoginDetailsToggle.click();
    }

    await expect(this.createLoginDetailsCheckbox).toBeChecked();
    await expect(this.newEmployeeUsernameInput).toBeVisible({
      timeout: 30000,
    });
    await expect(this.newEmployeePasswordInput).toBeVisible({
      timeout: 30000,
    });
    await expect(this.confirmNewEmployeePasswordInput).toBeVisible({
      timeout: 30000,
    });
  }

  async fillNewEmployeeLoginDetails(details: {
    username: string;
    password: string;
  }) {
    await this.enableCreateLoginDetails();
    await this.fillInput(this.newEmployeeUsernameInput, details.username);
    await this.fillInput(this.newEmployeePasswordInput, details.password);
    await this.fillInput(
      this.confirmNewEmployeePasswordInput,
      details.password,
    );
  }

  async saveNewEmployee() {
    await expect(this.saveEmployeeButton).toBeVisible({ timeout: 60000 });
    await expect(this.saveEmployeeButton).toBeEnabled({ timeout: 60000 });

    await Promise.all([
      this.page.waitForURL(/pim\/viewPersonalDetails/, { timeout: 60000 }),
      this.saveEmployeeButton.click(),
    ]);

    await expect(
      this.page.getByRole("heading", { name: "Personal Details" }),
    ).toBeVisible({
      timeout: 60000,
    });
  }

  async fillPersonalDetails(details: {
    otherId: string;
    driversLicense: string;
    licenseExpiryDate: string;
    dateOfBirth: string;
  }): Promise<{ nationality: string; maritalStatus: string }> {
    await expect(
      this.page.getByRole("heading", { name: "Personal Details" }),
    ).toBeVisible({ timeout: 60000 });

    await this.fillInput(this.personalDetailsOtherIdInput, details.otherId);
    await this.fillInput(this.driversLicenseInput, details.driversLicense);
    await this.fillInput(
      this.licenseExpiryDateInput,
      details.licenseExpiryDate,
    );
    await this.fillInput(this.dateOfBirthInput, details.dateOfBirth);

    const nationality = await this.selectFirstAvailableDropdownOption(
      this.nationalityDropdown,
    );
    const maritalStatus = await this.selectFirstAvailableDropdownOption(
      this.maritalStatusDropdown,
    );
    await this.page.getByText("Male", { exact: true }).click();
    await expect(this.maleGenderRadio).toBeChecked({ timeout: 10000 });

    return { nationality, maritalStatus };
  }

  async savePersonalDetails() {
    await expect(this.personalDetailsSaveButton).toBeVisible({
      timeout: 60000,
    });
    await expect(this.personalDetailsSaveButton).toBeEnabled({
      timeout: 60000,
    });

    const saveResponse = this.page.waitForResponse(
      (response) => {
        const url = new URL(response.url());
        return (
          url.pathname.includes("/api/v2/pim/employees/") &&
          response.request().method() !== "GET"
        );
      },
      { timeout: 60000 },
    );
    await this.personalDetailsSaveButton.click({ timeout: 30000 });
    const response = await saveResponse;
    expect(
      response.ok(),
      `Personal Details save failed: ${response.status()}`,
    ).toBe(true);
  }

  async fillCustomFields(testFieldValue: string): Promise<string> {
    await expect(this.bloodTypeDropdown).toBeVisible({ timeout: 60000 });
    await expect(this.testFieldInput).toBeVisible({ timeout: 60000 });

    const bloodType = await this.selectFirstAvailableDropdownOption(
      this.bloodTypeDropdown,
    );
    await this.fillInput(this.testFieldInput, testFieldValue);

    return bloodType;
  }

  async saveCustomFields() {
    await expect(this.customFieldsSaveButton).toBeVisible({ timeout: 60000 });
    await expect(this.customFieldsSaveButton).toBeEnabled({ timeout: 60000 });

    const saveResponse = this.page.waitForResponse(
      (response) => {
        const url = new URL(response.url());
        return (
          url.pathname.includes("/api/v2/pim/employees/") &&
          url.pathname.includes("/custom-fields") &&
          response.request().method() !== "GET"
        );
      },
      { timeout: 60000 },
    );
    await this.customFieldsSaveButton.click({ timeout: 30000 });
    const response = await saveResponse;
    expect(
      response.ok(),
      `Custom Fields save failed: ${response.status()}`,
    ).toBe(true);
  }

  private escapePimRegExp(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}