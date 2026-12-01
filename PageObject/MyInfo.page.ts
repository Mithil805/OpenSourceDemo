import { Locator, Page, expect } from "@playwright/test";
import BasePage from "./Base.page";

export type MyInfoSection =
  | "Personal Details"
  | "Contact Details"
  | "Emergency Contacts"
  | "Dependents"
  | "Immigration"
  | "Job"
  | "Salary"
  | "Report-to"
  | "Qualifications"
  | "Memberships";

export default class MyInfoPage extends BasePage {
  readonly myInfoMenu: Locator;
  readonly sectionLinks: Record<MyInfoSection, Locator>;
  readonly sectionContent: Record<MyInfoSection, Locator>;
  readonly sectionRoutes: Record<MyInfoSection, string>;
  readonly sectionNames: MyInfoSection[] = [
    "Personal Details",
    "Contact Details",
    "Emergency Contacts",
    "Dependents",
    "Immigration",
    "Job",
    "Salary",
    "Report-to",
    "Qualifications",
    "Memberships",
  ];

  constructor(page: Page) {
    super(page);

    this.myInfoMenu = page.getByRole("link", { name: "My Info" });
    this.sectionLinks = {
      "Personal Details": page.getByRole("link", {
        name: "Personal Details",
        exact: true,
      }),
      "Contact Details": page.getByRole("link", {
        name: "Contact Details",
        exact: true,
      }),
      "Emergency Contacts": page.getByRole("link", {
        name: "Emergency Contacts",
        exact: true,
      }),
      Dependents: page.getByRole("link", { name: "Dependents", exact: true }),
      Immigration: page.getByRole("link", { name: "Immigration", exact: true }),
      Job: page.getByRole("link", { name: "Job", exact: true }),
      Salary: page.getByRole("link", { name: "Salary", exact: true }),
      "Report-to": page.getByRole("link", { name: "Report-to", exact: true }),
      Qualifications: page.getByRole("link", {
        name: "Qualifications",
        exact: true,
      }),
      Memberships: page.getByRole("link", {
        name: "Memberships",
        exact: true,
      }),
    };
    this.sectionRoutes = {
      "Personal Details": "viewPersonalDetails",
      "Contact Details": "contactDetails",
      "Emergency Contacts": "viewEmergencyContacts",
      Dependents: "viewDependents",
      Immigration: "viewImmigration",
      Job: "viewJobDetails",
      Salary: "viewSalaryList",
      "Report-to": "viewReportToDetails",
      Qualifications: "viewQualifications",
      Memberships: "viewMemberships",
    };
    this.sectionContent = {
      "Personal Details": page.getByText("Employee Full Name", {
        exact: true,
      }),
      "Contact Details": page.getByText("Address", { exact: true }),
      "Emergency Contacts": page.getByText("Assigned Emergency Contacts", {
        exact: true,
      }),
      Dependents: page.getByText("Assigned Dependents", { exact: true }),
      Immigration: page.getByText("Assigned Immigration Records", {
        exact: true,
      }),
      Job: page.getByText("Job Details", { exact: true }),
      Salary: page.getByText("Assigned Salary Components", { exact: true }),
      "Report-to": page.getByText("Assigned Supervisors", { exact: true }),
      Qualifications: page.getByRole("heading", {
        name: "Qualifications",
        exact: true,
      }),
      Memberships: page.getByText("Assigned Memberships", { exact: true }),
    };
  }

  async openMyInfo(): Promise<void> {
    await expect(this.myInfoMenu).toBeVisible({ timeout: 60000 });
    await this.myInfoMenu.click();
    await expect(this.page).toHaveURL(
      /pim\/viewPersonalDetails\/empNumber\/\d+/,
      { timeout: 60000 },
    );
    await expect(this.sectionContent["Personal Details"]).toBeVisible({
      timeout: 30000,
    });
  }

  async openSection(section: MyInfoSection): Promise<void> {
    const sectionLink = this.sectionLinks[section];
    await expect(sectionLink).toBeVisible({ timeout: 30000 });
    const sectionUrl = new RegExp(
      `pim/${this.sectionRoutes[section]}/empNumber/\\d+`,
    );
    await Promise.all([
      this.page.waitForURL(sectionUrl, { timeout: 60000 }),
      sectionLink.click(),
    ]);
    await expect(this.sectionContent[section]).toBeVisible({
      timeout: 30000,
    });
  }
}
