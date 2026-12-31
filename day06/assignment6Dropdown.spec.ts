import {test,expect} from "@playwright/test";

test("Dropdowns", async({page})=>{

    test.setTimeout(60000);

    //LaunchingURL
    await page.goto("https://leafground.com/select.xhtml");

    //select automation tool
    await page.locator("//select[@class='ui-selectonemenu']").selectOption({value:"Playwright"});
    
    //get the count
    let dropdown = page.locator("//select[@class='ui-selectonemenu']/option");
    let dropdownCount = await dropdown.count();
    console.log(`DropdownCount:${dropdownCount}`);

    //print the options
    let dropdownOptions = await dropdown.allTextContents();
    console.log(dropdownOptions);

    //Choose Country
    await page.locator("//div[@role='combobox']").first().click();
    await page.locator("//li[text()='India']").click();
    //check if cities are loaded
    await page.locator("//label[@id='j_idt87:city_label']").click();
    let cityValues = page.locator("//ul[@id='j_idt87:city_items']/li");
    await expect(cityValues).toHaveCount(4);
    await expect(cityValues).toHaveText(["Select City","Bengaluru","Chennai","Delhi"]);

    //Choose courses
    await page.getByRole("button", {name:"Show Options"}).click();
    await page.locator("//span[@id='j_idt87:auto-complete_panel']//li").nth(2).click();
    await page.getByRole("button", {name:"Show Options"}).click();
    await page.locator("//span[@id='j_idt87:auto-complete_panel']//li").nth(4).click();
    await page.getByRole("button", {name:"Show Options"}).click();
    await page.locator("//span[@id='j_idt87:auto-complete_panel']//li").nth(3).click();

    //Choose language
    await page.locator("//label[@id='j_idt87:lang_label']").click();
    await page.locator("//li[text()='Tamil']").click();

    //Options irrespective of Language
    await page.locator("//div[@id='j_idt87:value']").click();
    page.locator("//ul[@id='j_idt87:value_items']/li").nth(3).click();
    let selectedOption = await page.locator("//ul[@id='j_idt87:value_items']/li[2]");
    await selectedOption.click();
    await page.waitForTimeout(5000);

});