import { test, expect } from "@playwright/test";

// Create a test to verify the Create Lead functionality
test("test to verify create lead", async ({ page }) => {

    // Navigate to the Leaftaps login page
    await page.goto("https://leaftaps.com/opentaps/control/logout");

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

    // Locate the Create Lead link using its role and click it
    await page.getByRole("link", { name: "Create Lead" }).click();

    // Enter the Company Name
    await page.locator("#createLeadForm_companyName").fill("Salesforce");

    // Enter the First Name
    await page.locator("[id='createLeadForm_firstName']").fill("Nevathitha");

    // Enter the Last Name
    await page.locator("[id='createLeadForm_lastName']").fill("Prakash");

    //Enter the Phone Number
    await page.locator("[id='createLeadForm_primaryPhoneNumber']").fill("123456789");

    //Enter the email
    await page.locator("[id='createLeadForm_primaryEmail']").fill("sf@gmail.com");

    //Fill description
    await page.locator("[id='createLeadForm_description']").fill("Creating a Lead Record and this is a practice session");

    //Select the dropdown
    await page.locator("#createLeadForm_dataSourceId").selectOption({value:"LEAD_PARTNER"});
    //await page.locator("#createLeadForm_dataSourceId").selectOption({label:"PARTNER"});
    //await page.locator("#createLeadForm_dataSourceId").selectOption({index:3});
    //await page.locator("#createLeadForm_dataSourceId").selectOption([{value:"LEAD_PARTNER"},{value:"LEAD_EMPLOYEE"}]);

    await page.locator("#createLeadForm_industryEnumId").selectOption({value:"IND_FINANCE"});
    await page.locator("#createLeadForm_industryEnumId").selectOption({label:"Real Estate"});
    await page.locator("#createLeadForm_industryEnumId").selectOption({index:7});

    //waiting
    await page.waitForTimeout(7000);
    
   // Click the Submit button
    await page.locator("[name='submitButton']").click();

    

   });
   