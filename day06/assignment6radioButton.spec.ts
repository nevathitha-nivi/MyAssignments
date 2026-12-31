import {test,expect} from "@playwright/test";

test("Radiobuttons", async({page})=>{

    test.setTimeout(60000);

    //LaunchingURL
    await page.goto("https://leafground.com/radio.xhtml");

    //Identify and assert the default selected radio button.
    await expect(page.locator("//input[@name='j_idt87:console2' and @value='Option3']")).toBeChecked();
    await expect(page.locator("//input[@name='j_idt87:age' and @value='21-40 Years']")).toBeChecked();

    //Click your most favorite browser and assert that the browser is enabled.
    await page.locator("//label[@for='j_idt87:console1:1']").check();
    await expect(page.locator("//input[@name='j_idt87:console1' and @id='j_idt87:console1:1']")).toBeChecked();

    //Click one of the cities
    await page.locator("//label[@for='j_idt87:city2:1']").check();

    //Select the age group.
    await page.locator("//label[@for='j_idt87:age:0']").check();
    //Assert the default selected button.
    await expect(page.locator("//input[@name='j_idt87:age' and @value='21-40 Years']")).not.toBeChecked();

    console.log("SUCCESS");
    await page.waitForTimeout(5000);
});