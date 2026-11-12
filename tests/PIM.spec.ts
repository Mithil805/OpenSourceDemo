import { expect, Locator, test } from "@playwright/test";
import PIMPage from "../PageObject/PIM.page";

async function expectEmployeeName(input: Locator, expected: string) {
  const normalize = (value: string) => value.trim().replace(/\s+/g, " ");
  await expect
    .poll(async () => normalize(await input.inputValue()))
    .toBe(normalize(expected));
}

async function openPimList(pim: PIMPage) {
  await pim.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index",
  );
  await pim.clickPIMMenu();
}

test.describe("PIM", { tag: "@batch" }, () => {
  test.beforeEach(async ({ page }) => {
    test.setTimeout(120000);
    const pim = new PIMPage(page);
    await openPimList(pim);
    await expect(pim.employeeNameInput).toBeVisible();
  });

  test.describe("Employee Management Scenarios", { tag: "@pim" }, () => {
    test(
      "Create employee and save Personal Details and Custom Fields",
      { tag: ["@create-employee", "@regression"] },
      async ({ page }) => {
        test.setTimeout(600000);
        const pim = new PIMPage(page);

        const searchEmployee = await pim.getEmployeeWithMostSearchDetails();
        if (!searchEmployee) {
          throw new Error(
            "No employee with complete search details is available to populate the Employee List filters.",
          );
        }

        const selectedEmployee = await pim.selectEmployee(
          searchEmployee.employeeName,
        );
        const selectedSupervisor = searchEmployee.supervisorName
          ? await pim.selectSupervisor(searchEmployee.supervisorName)
          : await pim.selectFirstAvailableSupervisor();
        if (!selectedSupervisor) {
          throw new Error(
            "Could not select a supervisor for the Employee List search.",
          );
        }
        await pim.fillEmployeeId(searchEmployee.employeeId);
        const selectedEmploymentStatus = searchEmployee.employmentStatus
          ? searchEmployee.employmentStatus
          : await pim.selectFirstAvailableDropdownOption(
              pim.employmentStatusDropdown,
            );
        if (searchEmployee.employmentStatus) {
          await pim.selectEmploymentStatus(searchEmployee.employmentStatus);
        }
        await pim.selectInclude("Current Employees Only");
        const selectedJobTitle = searchEmployee.jobTitle
          ? searchEmployee.jobTitle
          : await pim.selectFirstAvailableDropdownOption(pim.jobTitleDropdown);
        if (searchEmployee.jobTitle) {
          await pim.selectJobTitle(searchEmployee.jobTitle);
        }
        const selectedSubUnit = searchEmployee.subUnit
          ? searchEmployee.subUnit
          : await pim.selectFirstAvailableDropdownOption(pim.subUnitDropdown);
        if (searchEmployee.subUnit) {
          await pim.selectSubUnit(searchEmployee.subUnit);
        }

        await expect(pim.employeeNameInput).toHaveValue(selectedEmployee);
        await expect(pim.employeeIdInput).toHaveValue(
          searchEmployee.employeeId,
        );
        await expect(pim.employmentStatusDropdown).toContainText(
          selectedEmploymentStatus,
        );
        await expect(pim.includeDropdown).toContainText(
          "Current Employees Only",
        );
        await expectEmployeeName(pim.supervisorNameInput, selectedSupervisor);
        await expect(pim.jobTitleDropdown).toContainText(selectedJobTitle);
        await expect(pim.subUnitDropdown).toContainText(selectedSubUnit);
        await pim.clickSearch();
        await expect(page.locator(".oxd-table")).toBeVisible({
          timeout: 60000,
        });
        await expect(pim.employeeNameInput).toHaveValue(selectedEmployee);
        await expect(pim.employeeIdInput).toHaveValue(
          searchEmployee.employeeId,
        );
        await expect(pim.employmentStatusDropdown).toContainText(
          selectedEmploymentStatus,
        );
        await expectEmployeeName(pim.supervisorNameInput, selectedSupervisor);
        await expect(pim.jobTitleDropdown).toContainText(selectedJobTitle);
        await expect(pim.subUnitDropdown).toContainText(selectedSubUnit);
        await pim.waitForReviewBeforeSubmit();

        await pim.clickAddEmployee();

        const employee = {
          firstName: "Playwright",
          middleName: "PIM",
          lastName: `Saved${Date.now()}`,
        };
        const suffix = Date.now().toString();
        const employeeId = `PW${suffix.slice(-8)}`;
        const username = `pim${suffix}`;
        const password = `Pw@${suffix}aA1`;
        await pim.fillNewEmployeeName(employee);
        await pim.fillNewEmployeeId(employeeId);
        await pim.fillNewEmployeeLoginDetails({ username, password });
        await expect(pim.createLoginDetailsCheckbox).toBeChecked();
        await expect(pim.newEmployeeIdInput).toHaveValue(employeeId);
        await expect(pim.newEmployeeUsernameInput).toHaveValue(username);
        await expect(pim.newEmployeePasswordInput).toHaveValue(password);
        await expect(pim.confirmNewEmployeePasswordInput).toHaveValue(password);
        expect(employeeId).not.toBe("");

        await pim.waitForReviewBeforeSubmit();
        await pim.saveNewEmployee();
        await expect(page).toHaveURL(
          /pim\/viewPersonalDetails\/empNumber\/\d+/,
        );
        await expect(
          page.getByRole("heading", {
            name: new RegExp(`${employee.firstName}.*${employee.lastName}`),
          }),
        ).toBeVisible({ timeout: 60000 });
        await expect(page.locator('input[name="firstName"]')).toHaveValue(
          employee.firstName,
          { timeout: 60000 },
        );
        await expect(page.locator('input[name="lastName"]')).toHaveValue(
          employee.lastName,
          { timeout: 60000 },
        );

        const personal = {
          otherId: `OID${Date.now().toString().slice(-8)}`,
          driversLicense: `DL${Date.now().toString().slice(-8)}`,
          licenseExpiryDate: "2030-15-06",
          dateOfBirth: "1990-15-06",
        };
        const selectedDetails = await pim.fillPersonalDetails(personal);
        const testFieldValue = `Playwright ${Date.now()}`;

        await expect(pim.personalDetailsOtherIdInput).toHaveValue(
          personal.otherId,
        );
        await expect(pim.driversLicenseInput).toHaveValue(
          personal.driversLicense,
        );
        await expect(pim.licenseExpiryDateInput).toHaveValue(
          personal.licenseExpiryDate,
        );
        await expect(pim.dateOfBirthInput).toHaveValue(personal.dateOfBirth);
        await expect(pim.nationalityDropdown).toContainText(
          selectedDetails.nationality,
        );
        await expect(pim.maritalStatusDropdown).toContainText(
          selectedDetails.maritalStatus,
        );
        await expect(pim.maleGenderRadio).toBeChecked();

        await pim.waitForReviewBeforeSubmit();
        await pim.savePersonalDetails();

        const bloodType = await pim.fillCustomFields(testFieldValue);
        await expect(pim.bloodTypeDropdown).toContainText(bloodType);
        await expect(pim.testFieldInput).toHaveValue(testFieldValue);
        await pim.waitForReviewBeforeSubmit();
        await pim.saveCustomFields();

        await page.reload();
        await expect(
          page.getByRole("heading", { name: "Custom Fields" }),
        ).toBeVisible({ timeout: 60000 });
        await expect(pim.personalDetailsOtherIdInput).toHaveValue(
          personal.otherId,
        );
        await expect(pim.driversLicenseInput).toHaveValue(
          personal.driversLicense,
        );
        await expect(pim.licenseExpiryDateInput).toHaveValue(
          personal.licenseExpiryDate,
        );
        await expect(pim.dateOfBirthInput).toHaveValue(personal.dateOfBirth);
        await expect(pim.nationalityDropdown).toContainText(
          selectedDetails.nationality,
        );
        await expect(pim.maritalStatusDropdown).toContainText(
          selectedDetails.maritalStatus,
        );
        await expect(pim.maleGenderRadio).toBeChecked();
        await expect(pim.bloodTypeDropdown).toContainText(bloodType);
        await expect(pim.testFieldInput).toHaveValue(testFieldValue);
      },
    );
  });
});
