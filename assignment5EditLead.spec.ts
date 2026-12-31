import { test, expect } from "@playwright/test";

// Create a test to verify the Edit Lead functionality
test("Verify Edit Lead functionality", async ({ page }) => {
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
    await page.locator("[id='ext-gen248']").fill("Nevathitha");

    //Enter Last Name
    await page.getByRole("textbox", {name: "Last name:"}).fill("Prakash");

    //Enter Company Name
    await page.getByRole("textbox", {name: "Company Name:"}).fill("Salesforce");

    //Click on Find Leads
    await page.getByRole("button", {name: "Find Leads"}).click();

    //Matching the right result
    //await page.getByRole("link", {name:"Nevathitha"}).click();
    await page.locator("(//a[text()='Nevathitha'])[1]").click();

    //Try matching with parent child
    // await page.locator("//div[contains(@class, 'firstName')]/a").click();

    //Edit Record
    await page.getByRole("link", {name: "Edit"}).click();

    //Update the Record
    await page.locator("#addDataSourceForm_dataSourceId").selectOption({value:"LEAD_PARTNER"});
    await page.getByRole("button", {name: "Add"}).first().click();
    await page.locator("#updateLeadForm_firstName").fill("Nevathitha Updated");
    await page.locator("#updateLeadForm_lastName").fill("Prakash Updated");
    await page.locator("#updateLeadForm_companyName").fill("Salesforce Updated");
    await page.locator("#updateLeadForm_industryEnumId").selectOption({value:"IND_MEDIA"});

    //save Record
    await page.locator("//input[@name ='submitButton' and @value='Update']").click();

    //Edit mail
    await page.locator("(//form[@name='deleteContactMechForm0']/following-sibling::a/img)[1]").click();

    await page.locator("//input[@id ='emailAddress']").fill("updated@testleaf.com");

    //save the email change
    await page.getByRole("link", {name:"Save"}).click();

    //Edit Phone Number
    await page.locator("//form[@name='deleteContactMechForm1']/following-sibling::a/img").first().click();

    await page.locator("//input[@name='contactNumber']").fill("111111111");

    //save the phone number change
    await page.getByRole("link", {name:"Save"}).click();

    await page.waitForURL(/viewLead\?partyId=\d+/, { timeout: 15000});

    //await page.waitForLoadState();

    //validating the updated firstname,lastname,company name,mail id and ph num
    await expect(page.locator("#viewLead_firstName_sp")).toHaveText("Nevathitha Updated");
    await expect(page.locator("//span[@id='viewLead_lastName_sp']")).toHaveText("Prakash Updated");
    await expect(page.locator("//a[text()='updated@testleaf.com']")).toHaveText("updated@testleaf.com");
    await expect(page.locator("#viewLead_companyName_sp")).toContainText("Salesforce Updated");
    await expect(page.locator("//div[contains(text(),'Primary Email Address')]/parent::td/preceding-sibling::td/div/a")).toHaveText("updated@testleaf.com");
    await expect(page.locator("//div[contains(text(), 'Primary Phone Number')]/parent::td/preceding-sibling::td/div[contains(text(),'111111111')]")).toContainText("111111111");
    console.log("success");


   });