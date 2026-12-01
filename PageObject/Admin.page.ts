import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export default class AdminPage extends BasePage {
  readonly adminMenu: Locator;
  readonly UsernameSearchInput: Locator;
  readonly UserRoledropdownInput: Locator;
  readonly EmployeeNameSearchInput: Locator;
  readonly StatusdropdownInput: Locator;
  readonly SearchButton: Locator;
  readonly ResetButton: Locator;
  readonly AddButton: Locator;
  readonly saveButton: Locator;
  readonly CancelButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly UserRoleOptions: Locator;
  
  readonly StatusOptions: Locator;

  constructor(page: Page) {
    super(page);

    this.adminMenu = page.getByRole("link", { name: "Admin" });
    this.UsernameSearchInput = page.locator(
      "//label[normalize-space()='Username']/following::input[1]", 
      
    );
    this.UserRoledropdownInput = page.locator(
      "//label[normalize-space()='User Role']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );
    this.EmployeeNameSearchInput = page.locator(
      "//label[normalize-space()='Employee Name']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.StatusdropdownInput = page.locator(
      "//label[normalize-space()='Status']/ancestor::div[contains(@class,'oxd-input-group')]//div[contains(concat(' ',normalize-space(@class),' '),' oxd-select-text ')]",
    );

    this.SearchButton = page.getByRole("button", {
      name: "Search",
      exact: true,
    });
    this.ResetButton = page.getByRole("button", { name: "Reset" });
    this.AddButton = page.getByRole("button", { name: /Add/ });
    this.saveButton = page.getByRole("button", { name: "Save" });
    this.CancelButton = page.getByRole("button", { name: "Cancel" });

    this.usernameInput = page.locator(
      "//label[normalize-space()='Username']/ancestor::div[contains(@class,'oxd-input-group')]//input",
    );
    this.passwordInput = page.locator(
      "//label[normalize-space()='Password']/following::input[1]",
    );
    this.confirmPasswordInput = page.locator(
      "//label[normalize-space()='Confirm Password']/following::input[1]",
    );

    this.UserRoleOptions = page.locator(".oxd-select-option");
    this.StatusOptions = page.locator(".oxd-select-option");
  }

  async clickAdminMenu() {
    await expect(this.adminMenu).toBeVisible({ timeout: 30000 });
 
    await this.adminMenu.scrollIntoViewIfNeeded();
 
    await this.adminMenu.click({ force: true });
 
    await this.page.waitForLoadState('networkidle');
  }

  async expectAdminPageOpened() {
    await expect(this.page).toHaveURL(/admin\/viewSystemUsers/);
  }

  async ClickOnSearchUser() {
    await this.fillInput(this.UsernameSearchInput, "Admin");
  }

  async UserRole() {
    await this.selectUserRole("Admin");
  }

  async selectUserRole(role: string) {
    await this.selectDropdownOption(
      this.UserRoledropdownInput,
      this.UserRoleOptions,
      role,
    );
  }

  async EmployeeNameRole(
    searchText: string,
    employeeName?: string,
  ): Promise<string> {
    return this.selectEmployee(searchText, employeeName);
  }

  async selectEmployee(
    searchText: string,
    employeeName?: string,
  ): Promise<string> {
    await this.fillInput(this.EmployeeNameSearchInput, searchText);
    await expect(
      this.page.getByRole("option", { name: /Searching/ }),
    ).toBeHidden({ timeout: 15000 });

    const suggestions = this.page
      .getByRole("listbox")
      .getByRole("option")
      .filter({ hasNotText: /No Records Found|Searching/ });
    const suggestion = employeeName
      ? suggestions.filter({
          hasText: new RegExp(
            `^${employeeName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
            "i",
          ),
        })
      : suggestions.first();

    await expect(suggestion).toBeVisible({ timeout: 20000 });
    await this.EmployeeNameSearchInput.press("ArrowDown");
    await this.EmployeeNameSearchInput.press("Enter");

    const selectedEmployee = await this.EmployeeNameSearchInput.inputValue();
    if (employeeName) {
      expect(selectedEmployee).toBe(employeeName);
    } else {
      expect(selectedEmployee).not.toBe(searchText);
    }
    return selectedEmployee;
  }

  async StatusRole() {
    await this.selectStatus("Enabled");
  }

  async selectStatus(status: string) {
    await this.selectDropdownOption(
      this.StatusdropdownInput,
      this.StatusOptions,
      status,
    );
  }

  async ClickSearchButton() {
    await expect(this.SearchButton).toBeVisible({ timeout: 60000 });
    await this.SearchButton.click();
  }

  async ClickResetButton() {
    await expect(this.ResetButton).toBeVisible({ timeout: 60000 });
    await this.ResetButton.click();
  }

  async ClickAddButton() {
    await this.clickAddButton();
  }

  async clickAddButton() {
    await expect(this.AddButton).toBeVisible({ timeout: 60000 });
    await expect(this.AddButton).toBeEnabled({ timeout: 60000 });
    await Promise.all([
      this.page.waitForURL(/admin\/saveSystemUser/, {
        timeout: 60000,
        waitUntil: "domcontentloaded",
      }),
      this.AddButton.click(),
    ]);
  }

  async fillUsername(username: string) {
    await this.fillInput(this.usernameInput, username);
  }

  async PasswordInput(password: string) {
    await this.fillPassword(password);
  }

  async fillPassword(password: string) {
    await this.fillInput(this.passwordInput, password);
  }

  async ConfirmPasswordInput(password: string) {
    await this.fillConfirmPassword(password);
  }

  async fillConfirmPassword(password: string) {
    await this.fillInput(this.confirmPasswordInput, password);
  }

  async clickSaveButton(successMessage = "Successfully Saved") {
    await expect(this.saveButton).toBeVisible({ timeout: 60000 });
    await expect(this.saveButton).toBeEnabled({ timeout: 60000 });
    await Promise.all([
      this.page.waitForURL(/admin\/viewSystemUsers/, { timeout: 60000 }),
      expect(
        this.page.getByText(successMessage, { exact: true }),
      ).toBeVisible({ timeout: 60000 }),
      this.saveButton.click(),
    ]);
  }

  async searchForUsername(username: string) {
    await this.fillInput(this.UsernameSearchInput, username);
    await this.ClickSearchButton();
  }

  async expectUsernameInResults(username: string) {
    const userRow = this.page
      .locator(".oxd-table-card")
      .filter({ hasText: username });
    await expect(userRow).toHaveCount(1, { timeout: 60000 });
  }

  async expectUserDetailsInResults(
    username: string,
    role: string,
    employeeName: string,
    status: string,
  ) {
    const userRow = this.page
      .locator(".oxd-table-card")
      .filter({ hasText: username });

    await expect(userRow).toHaveCount(1, { timeout: 60000 });
    await expect(userRow.locator(".oxd-table-cell").nth(1)).toHaveText(
      username,
    );
    await expect(userRow.locator(".oxd-table-cell").nth(2)).toHaveText(role);
    const employeeNameParts = employeeName.trim().split(/\s+/);
    const employeeCell = userRow.locator(".oxd-table-cell").nth(3);
    await expect(employeeCell).toContainText(employeeNameParts[0]);
    await expect(employeeCell).toContainText(
      employeeNameParts[employeeNameParts.length - 1],
    );
    await expect(userRow.locator(".oxd-table-cell").nth(4)).toHaveText(status);
  }

  async ClickCancelButton() {
    await this.clickCancelButton();
  }

  async clickCancelButton() {
    await expect(this.CancelButton).toBeVisible({ timeout: 60000 });
    await this.CancelButton.click();
    await expect(this.page).toHaveURL(/admin\/viewSystemUsers/, {
      timeout: 60000,
    });
  }

  async ClickEditButton(username: string) {
    const userRow = this.page
      .locator(".oxd-table-card")
      .filter({
        has: this.page
          .locator(".oxd-table-cell")
          .nth(1)
          .getByText(username, { exact: true }),
      });
    const editButton = userRow.getByRole("button").last();

    await expect(userRow).toBeVisible({ timeout: 60000 });
    await expect(editButton).toBeVisible({ timeout: 60000 });
    await editButton.click();
    await expect(this.page).toHaveURL(/admin\/saveSystemUser\/\d+/);
  }
}
