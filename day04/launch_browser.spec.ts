import test, { webkit } from "@playwright/test";
test("To Verify Browser Launch", async()=>{
    //Open browser
const browser=await webkit.launch();
//open context
const context=await browser.newContext();
//open page
const page=await context.newPage();
//launch url
await page.goto("https://www.amazon.in/");
await page.waitForTimeout(5000);
await browser.close();
});