import { test, expect } from "@playwright/test";
import AdminScreensPage from "../PageObject/AdminScreens.page";

const listScreens = [
  ["viewSystemUsers", "System Users"],
  ["registerOAuthClient", "OAuth Client List"],
  ["openIdProvider", "Provider List"],
  ["viewModules", "Module Configuration"],
  ["languagePackage", "Language Packages"],
  ["localization", "Localization"],
  ["viewEmailNotification", "Email Subscriptions"],
  ["listMailConfiguration", "Email Configuration"],
  ["addTheme", "Corporate Branding"],
] as const;

const qualificationScreens = [
  ["nationality", "Nationalities"],
  ["membership", "Memberships"],
  ["viewLanguages", "Languages"],
  ["viewLicenses", "Licenses"],
  ["viewEducation", "Education"],
  ["viewSkills", "Skills"],
] as const;

const organizationScreens = [
  ["viewLocations", "Locations"],
  ["viewCompanyStructure", "Organization Structure"],
  ["viewOrganizationGeneralInformation", "General Information"],
  ["workShift", "Work Shifts"],
  ["jobCategory", "Job Categories"],
] as const;

test.describe("Admin screenshot coverage", { tag: "@admin-screens" }, () => {
  test("opens screenshot-matched configuration pages without changing settings", async ({
    page,
  }) => {
    test.setTimeout(300000);
    const admin = new AdminScreensPage(page);

    for (const [route, title] of listScreens) {
      await admin.openAdminRoute(route);
      await admin.expectScreenTitle(title);
      if (route === "registerOAuthClient" || route === "openIdProvider" ||
          route === "languagePackage" || route === "viewEmailNotification") {
        await expect(admin.table).toBeVisible({ timeout: 60000 });
      }
    }

    await admin.openAdminRoute("ldapConfiguration");
    await admin.expectScreenTitle("LDAP Configuration");
    await expect(page.getByText("Server Settings", { exact: true })).toBeVisible();
    await expect(page.getByText("Bind Settings", { exact: true })).toBeVisible();

    await admin.openAdminRoute("addAuthProvider");
    await admin.expectFormScreen("Add Provider");
    await admin.cancelForm("openIdProvider");

    await admin.openAdminRoute("saveOAuthClient");
    await admin.expectFormScreen("Add OAuth Client");
    await admin.cancelForm("registerOAuthClient");
  });

  test("opens qualification lists and cancels add/edit forms", async ({ page }) => {
    test.setTimeout(300000);
    const admin = new AdminScreensPage(page);

    for (const [route, title] of qualificationScreens) {
      await admin.openAdminRoute(route);
      await admin.expectListScreen(title);
    }

    const forms = [
      ["saveNationality", "Add Nationality", "nationality"],
      ["saveNationality/2", "Edit Nationality", "nationality"],
      ["saveMemberships", "Add Membership", "membership"],
      ["saveMemberships/4", "Edit Membership", "membership"],
      ["saveLanguages", "Add Language", "viewLanguages"],
      ["saveLanguages/1", "Edit Language", "viewLanguages"],
      ["saveLicenses", "Add License", "viewLicenses"],
      ["saveLicenses/1", "Edit License", "viewLicenses"],
      ["saveEducation", "Add Education", "viewEducation"],
      ["saveEducation/2", "Edit Education", "viewEducation"],
      ["saveSkills", "Add Skill", "viewSkills"],
      ["saveSkills/6", "Edit Skill", "viewSkills"],
    ] as const;

    for (const [route, title, listRoute] of forms) {
      await admin.openAdminRoute(route);
      await admin.expectFormScreen(title);
      await admin.cancelForm(listRoute);
    }
  });

  test("opens organization and job lists and cancels add/edit forms", async ({
    page,
  }) => {
    test.setTimeout(300000);
    const admin = new AdminScreensPage(page);

    for (const [route, title] of organizationScreens) {
      await admin.openAdminRoute(route);
      await admin.expectScreenTitle(title);
      if (route === "viewLocations" || route === "workShift" ||
          route === "jobCategory") {
        await expect(admin.table).toBeVisible({ timeout: 60000 });
      }
    }

    const forms = [
      ["saveLocation", "Add Location", "viewLocations"],
      ["saveLocation/3", "Edit Location", "viewLocations"],
      ["saveWorkShifts", "Add Work Shift", "workShift"],
      ["saveWorkShifts/1", "Edit Work Shift", "workShift"],
      ["saveJobCategory", "Add Job Category", "jobCategory"],
      ["saveJobCategory/7", "Edit Job Category", "jobCategory"],
    ] as const;

    for (const [route, title, listRoute] of forms) {
      await admin.openAdminRoute(route);
      await admin.expectFormScreen(title);
      await admin.cancelForm(listRoute);
    }
  });
});
