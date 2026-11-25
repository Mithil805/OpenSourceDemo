
import { expect, Page, Locator } from "@playwright/test";

export default class ReportsPage {
  readonly page: Page;

  // Reports navigation
  readonly reportsTab: Locator;
  readonly reportsDropdown: Locator;

  // Reports dropdown options
  readonly projectReportsOption: Locator;
  readonly employeeReportsOption: Locator;
  readonly attendanceSummaryOption: Locator;
  

  // Project Reports fields
  readonly projectReportHeading: Locator;
  readonly projectNameInput: Locator;
  readonly projectFromDate: Locator;
  readonly projectToDate: Locator;
  readonly projectApprovedTimesheets: Locator;
  readonly projectViewButton: Locator;

  // Employee Reports fields
  readonly employeeReportHeading: Locator;
  readonly employeeNameInput: Locator;
  readonly employeeProjectNameInput: Locator;
  readonly activityNameDropdown: Locator;
  readonly employeeFromDate: Locator;
  readonly employeeToDate: Locator;
  readonly employeeApprovedTimesheets: Locator;
  readonly employeeViewButton: Locator;

  // Attendance Summary fields
  readonly attendanceSummaryHeading: Locator;
  readonly attendanceEmployeeNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly subUnitDropdown: Locator;
  readonly employmentStatusDropdown: Locator;
  readonly attendanceFromDate: Locator;
  readonly attendanceToDate: Locator;
  readonly attendanceViewButton: Locator;

  // Common dropdown options
  readonly selectDropdownOptions: Locator;

  constructor(page: Page) {
    this.page = page;

    // Reports navigation
    this.reportsTab = page
      .locator(".oxd-topbar-body-nav-tab")
      .filter({ hasText: "Reports" });

    this.reportsDropdown = page.locator(
      ".oxd-dropdown-menu:visible"
    );

    // Reports dropdown options
    this.projectReportsOption = this.reportsDropdown.getByText(
      "Project Reports",
      { exact: true }
    );

    this.employeeReportsOption = this.reportsDropdown.getByText(
      "Employee Reports",
      { exact: true }
    );

    this.attendanceSummaryOption = this.reportsDropdown.getByText(
      "Attendance Summary",
      { exact: true }
    );

    // Project Reports
    this.projectReportHeading = page.getByText(
      "Project Report",
      { exact: true }
    );

    this.projectNameInput = page.getByPlaceholder(
      "Type for hints..."
    ).nth(0);

    this.projectFromDate = page.getByPlaceholder(
      "From",
      { exact: true }
    );

    this.projectToDate = page.getByPlaceholder(
      "To",
      { exact: true }
    );

    this.projectApprovedTimesheets = page.getByText(
      "Only Include Approved Timesheets",
      { exact: true }
    );

    this.projectViewButton = page.getByRole("button", {
      name: "View",
      exact: true,
    });

    // Employee Reports
    this.employeeReportHeading = page.getByText(
      "Employee Report",
      { exact: true }
    );

    this.employeeNameInput = page.getByPlaceholder(
      "Type for hints..."
    ).nth(0);

    this.employeeProjectNameInput = page.getByPlaceholder(
      "Type for hints..."
    ).nth(1);

    this.activityNameDropdown = page.locator(
      ".oxd-select-text"
    ).nth(0);

    this.employeeFromDate = page.getByPlaceholder(
      "From",
      { exact: true }
    );

    this.employeeToDate = page.getByPlaceholder(
      "To",
      { exact: true }
    );

    this.employeeApprovedTimesheets = page.getByText(
      "Only Include Approved Timesheets",
      { exact: true }
    );

    this.employeeViewButton = page.getByRole("button", {
      name: "View",
      exact: true,
    });

    // Attendance Summary
    this.attendanceSummaryHeading = page.getByText(
      "Attendance Total Summary Report",
      { exact: true }
    );

    this.attendanceEmployeeNameInput = page.getByPlaceholder(
      "Type for hints..."
    );

    this.jobTitleDropdown = page.locator(
      ".oxd-select-text"
    ).nth(0);

    this.subUnitDropdown = page.locator(
      ".oxd-select-text"
    ).nth(1);

    this.employmentStatusDropdown = page.locator(
      ".oxd-select-text"
    ).nth(2);

    this.attendanceFromDate = page.getByPlaceholder(
      "From",
      { exact: true }
    );

    this.attendanceToDate = page.getByPlaceholder(
      "To",
      { exact: true }
    );

    this.attendanceViewButton = page.getByRole("button", {
      name: "View",
      exact: true,
    });

    // Common dropdown options
    this.selectDropdownOptions = page.locator(
      ".oxd-select-dropdown"
    );
  }

  // ==========================================
  // REPORTS NAVIGATION METHODS
  // ==========================================

  async openReportsDropdown(): Promise<void> {
    await expect(this.reportsTab).toBeVisible({
      timeout: 30000,
    });

    await this.reportsTab.click();

    await expect(
      this.reportsDropdown.last()
    ).toBeVisible({ timeout: 15000 });
  }

  async openProjectReports(): Promise<void> {
    await this.openReportsDropdown();

    await this.projectReportsOption.click();

    await expect(this.projectReportHeading).toBeVisible({
      timeout: 30000,
    });
  }

  async openEmployeeReports(): Promise<void> {
    await this.openReportsDropdown();

    await this.employeeReportsOption.click();

    await expect(this.employeeReportHeading).toBeVisible({
      timeout: 30000,
    });
  }

  async openAttendanceSummary(): Promise<void> {
    await this.openReportsDropdown();

    await this.attendanceSummaryOption.click();

    await expect(this.attendanceSummaryHeading).toBeVisible({
      timeout: 30000,
    });
  }

  // ==========================================
  // PROJECT REPORT METHODS
  // ==========================================

  async verifyProjectReportFields(): Promise<void> {
    await expect(this.projectReportHeading).toBeVisible();
    await expect(this.projectNameInput).toBeVisible();
    await expect(this.projectFromDate).toBeVisible();
    await expect(this.projectToDate).toBeVisible();
    await expect(this.projectApprovedTimesheets).toBeVisible();
    await expect(this.projectViewButton).toBeVisible();
  }

  async enterProjectName(projectName: string): Promise<void> {
    await this.projectNameInput.fill(projectName);
  }

  async enterProjectDateRange(
    fromDate: string,
    toDate: string
  ): Promise<void> {
    await this.projectFromDate.fill(fromDate);
    await this.projectToDate.fill(toDate);
  }

  async clickProjectView(): Promise<void> {
    await expect(this.projectViewButton).toBeEnabled();
    await this.projectViewButton.click();
  }

  // ==========================================
  // EMPLOYEE REPORT METHODS
  // ==========================================

  async verifyEmployeeReportFields(): Promise<void> {
    await expect(this.employeeReportHeading).toBeVisible();
    await expect(this.employeeNameInput).toBeVisible();
    await expect(this.employeeProjectNameInput).toBeVisible();
    await expect(this.activityNameDropdown).toBeVisible();
    await expect(this.employeeFromDate).toBeVisible();
    await expect(this.employeeToDate).toBeVisible();
    await expect(this.employeeApprovedTimesheets).toBeVisible();
    await expect(this.employeeViewButton).toBeVisible();
  }

  async enterEmployeeName(employeeName: string): Promise<void> {
    await this.employeeNameInput.fill(employeeName);
  }

  async enterEmployeeProjectName(projectName: string): Promise<void> {
    await this.employeeProjectNameInput.fill(projectName);
  }

  async openActivityNameDropdown(): Promise<void> {
    await this.activityNameDropdown.click();

    await expect(this.selectDropdownOptions).toBeVisible({
      timeout: 15000,
    });
  }

  async enterEmployeeDateRange(
    fromDate: string,
    toDate: string
  ): Promise<void> {
    await this.employeeFromDate.fill(fromDate);
    await this.employeeToDate.fill(toDate);
  }

  async clickEmployeeView(): Promise<void> {
    await expect(this.employeeViewButton).toBeEnabled();
    await this.employeeViewButton.click();
  }

  // ==========================================
  // ATTENDANCE SUMMARY METHODS
  // ==========================================

  async verifyAttendanceSummaryFields(): Promise<void> {
    await expect(this.attendanceSummaryHeading).toBeVisible();
    await expect(this.attendanceEmployeeNameInput).toBeVisible();
    await expect(this.jobTitleDropdown).toBeVisible();
    await expect(this.subUnitDropdown).toBeVisible();
    await expect(this.employmentStatusDropdown).toBeVisible();
    await expect(this.attendanceFromDate).toBeVisible();
    await expect(this.attendanceToDate).toBeVisible();
    await expect(this.attendanceViewButton).toBeVisible();
  }

  async enterAttendanceEmployeeName(
    employeeName: string
  ): Promise<void> {
    await this.attendanceEmployeeNameInput.fill(employeeName);
  }

  async openJobTitleDropdown(): Promise<void> {
    await this.jobTitleDropdown.click();

    await expect(this.selectDropdownOptions).toBeVisible({
      timeout: 15000,
    });
  }

  async openSubUnitDropdown(): Promise<void> {
    await this.subUnitDropdown.click();

    await expect(this.selectDropdownOptions).toBeVisible({
      timeout: 15000,
    });
  }

  async openEmploymentStatusDropdown(): Promise<void> {
    await this.employmentStatusDropdown.click();

    await expect(this.selectDropdownOptions).toBeVisible({
      timeout: 15000,
    });
  }

  async enterAttendanceDateRange(
    fromDate: string,
    toDate: string
  ): Promise<void> {
    await this.attendanceFromDate.fill(fromDate);
    await this.attendanceToDate.fill(toDate);
  }

  async clickAttendanceView(): Promise<void> {
    await expect(this.attendanceViewButton).toBeEnabled();
    await this.attendanceViewButton.click();
  }
}
