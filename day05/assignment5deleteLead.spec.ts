import { test, expect } from "@playwright/test";

// Create a test to verify the Delete Lead functionality
test("Verify Delete Lead functionality", async ({ page }) => {
    test.setTimeout(40000);

    // Navigate to the Leaftaps login page
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Locate the Username textbox using XPath and enter the username
    await page.locator("//input[@id='username']").fill("Demosalesmanager");

    // Locate the Password field using its associated label and enter the password
    await page.getByLabel("Password").fill("crmsfa");

    // Locate the Login button using its role and click it
    await page.getByRole("button", { name: "Login" }).click();

    // Locate the CRM/SFA text and click it
   await page.getByText("CRM/SFA").click();

    // Locate the Leads text exactly and click it
    await page.getByText("Leads", { exact: true }).click();

    // Locate the Find Lead link using its role and click it
    await page.getByRole("link", { name: "Find Leads" }).click();

    //Enter the first Name
    await page.locator("[id='ext-gen248']").fill("Nikhil");

     //Enter Last Name
    await page.getByRole("textbox", {name: "Last name:"}).fill("Prakash");

    //Enter Company Name
    await page.getByRole("textbox", {name: "Company Name:"}).fill("Salesforce");

    //Click on Find Leads
    await page.getByRole("button", {name: "Find Leads"}).click();

    //Matching the right result
    await page.locator("(//a[text()='Nikhil'])[1]").click();

    //Delete Lead
    await page.getByRole("link", {name: "Delete"}).click();

    await expect(page.locator("#sectionHeaderTitle_leads")).toHaveText("My Leads");

    await page.getByRole("link",{name:"Find Leads"}).click();
    await page.getByRole("textbox",{name:"First name:"}).fill("Nikhil");
    await page.getByRole("button",{name:"Find Leads"}).click();
    await expect (page.locator(".x-paging-info")).toHaveText("No records to display");
});