import {test,expect} from "@playwright/test";

test("To test Checkbox", async({page})=>{

    test.setTimeout(60000);

    //Launching URL
    await page.goto("https://leafground.com/checkbox.xhtml");
    await page.locator(".ui-chkbox-box.ui-widget.ui-corner-all.ui-state-default").first().click();
    await page.locator("//span[@class='ui-chkbox-label' and text()='Ajax']").click();
    await expect(page.getByText("Checked", {exact:true})).toBeVisible();
    await page.locator("//span[@class='ui-chkbox-label' and text()='Ajax']").click();
    await expect(page.getByText("Unchecked", {exact:true})).toBeVisible();
    await page.locator("//label[text()='Javascript']").click();
    await page.locator("//div[contains(@class,'ui-chkbox-box')]").nth(7).click();
    await expect(page.getByText("State has been changed.", {exact:true})).toBeVisible();
    await expect(page.getByText("State = 1", {exact:true})).toBeVisible();
    await page.locator("//div[@class='ui-toggleswitch ui-widget']").click();
    await expect(page.getByText("Checked", {exact:true})).toBeVisible();
    await expect(page.locator("//input[@type='checkbox' and @aria-label='Disabled']")).toBeDisabled();
    await page.locator("//div[contains(@class,'ui-selectcheckboxmenu-multiple')]").click();
    await page.locator("//label[text()='Miami']").nth(1).click();
    await page.locator("//label[text()='Berlin']").nth(1).click();
    await page.close();
});