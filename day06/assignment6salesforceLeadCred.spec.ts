import {test,expect} from "@playwright/test";

test.use({storageState:"SSData/login_salesforce.json"});

test("To create and edit Lead in Salesforce", async({page})=>{
    test.setTimeout(60000);

    //Launching salesforce URL - URL after login
    await page.goto("https://orgfarm-26650aca9d-dev-ed.develop.lightning.force.com/lightning/page/home");
  /*  await page.getByRole("button", {name:"App Launcher"}).click();
    await page.getByRole("button", {name:"View All Applications"}).click();
    //Create New Lead
    await page.locator("//p[text()='Manage your sales process with accounts, leads, opportunities, and more']/preceding-sibling::a//span/p").click();
    await page.getByRole("link", {name:"Leads", exact: true}).click();
    await page.getByRole("button", {name:"New", exact:true}).click();
    await page.getByRole("combobox", {name:"Salutation"}).click();
    await page.getByRole("option", { name: "Ms." }).click();
    await page.getByRole("textbox", { name: "Last Name" }).fill("Antony");
    await page.getByRole("textbox", { name: "First Name" }).fill("Mark");
    await page.getByRole("textbox", { name: "Company" }).fill("Google");
    await page.getByRole("button", {name:"Save", exact:true}).click();
    console.log("Lead Created Successfully");
    //Edit Lead
    await page.getByRole("button", {name:"Show more actions"}).click();
    await page.locator("//runtime_platform_actions-action-renderer[@apiname='Edit']").click();
    await page.locator("//button[@data-value='Ms.']").click();
    await page.getByRole("textbox", { name: "Last Name" }).fill("AntonyA");
    await page.getByRole("textbox", { name: "First Name" }).fill("MarkM");
    await page.getByRole("textbox", { name: "Company" }).fill("Google Updated");
    await page.getByRole("button", {name:"Save", exact:true}).click();
    console.log("Lead Updated Successfully");
    //verifying the updated details
    await page.getByRole("tab", { name: "Details" }).click();
    await expect(page.locator("//slot[@name='outputField']/lightning-formatted-text[text()='Google Updated']"));
    await page.locator("//slot[@name='outputField']/lightning-formatted-name[text()='Ms. AntonyA MarkM']");
    console.log("Details veified successfully");

    //Create Individual
    await page.getByRole("button", {name:"App Launcher"}).click();
    await page.getByRole("button", {name:"View All Applications"}).click()
    await page.locator("//span[@part='formatted-rich-text']/p[text()='Individuals']").click();
    await page.locator("//a[@title='New']").click();
    await page.getByRole("textbox", { name: "Last Name" }).fill("Stark");
    await page.getByRole("button", {name:"Save", exact:true}).click();*/

    //Search and Edit Individual
    await page.getByRole("button", {name:"App Launcher"}).click();
    await page.getByRole("button", {name:"View All Applications"}).click();
    await page.locator("//span[@part='formatted-rich-text']/p[text()='Individuals']").click();
    const search = page.getByRole("searchbox", { name: "Search this list..." });
    await search.fill("Stark");
    await search.press("Enter");
    await page.locator("//a[@class='slds-truncate']/slot/span[text()='Stark']").first().click();
    await page.getByRole("button", {name:"Edit", exact:true}).click();
    await page.getByRole("combobox", {name: "Salutation --None--"}).click();
    await page.getByRole("option", { name: "Mr." }).click();
    await page.locator("//input[@placeholder='First Name']").fill("Tony");
    await page.getByRole("button", {name:"Save", exact:true}).click();
    await page.getByRole("tab", { name: "Details" }).click();
    let fullName = await page.locator("//div[@class='test-id__field-label-container slds-form-element__label']/following-sibling::div/span/span[text()='Mr. Tony Stark']").textContent();
    //let fullName = await page.locator("//div[@role='listitem']/div/div[@class='test-id__field-label-container slds-form-element__label']/following-sibling::div/span/span").first().textContent();
    let splitName = fullName?.trim().split(/\s+/);
    expect(splitName?.[1]).toBe("Tony");
    console.log("Individual Verified Successfully");
    
    //navigating to the log out option
    await page.locator("[data-aura-class='uiImage']").nth(0).click();
    await page.getByRole("link",{name: "Log Out"}).click();

});