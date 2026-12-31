import {test,expect} from "@playwright/test";
test("To Verify amazon search", async({page})=>{
    //Launch Amazon
    await page.goto("https://www.amazon.in/");
    await page.getByRole("button", {name:"continue shopping"}).click();
    //search Mobile
    await page.getByRole("searchbox", {name:"Search Amazon.in"}).fill("Mobiles");
    //click on search icon
    await page.getByRole("button", {name:"Go",exact:true}).click();
    //locate the element
    await page.locator("(//h2[contains(@class,'a-size-medium')])[2]/span").click();
    await page.waitForTimeout(7000);
});