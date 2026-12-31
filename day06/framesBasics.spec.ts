import test from "@playwright/test";

test("To verify Frames", async({ page })=> {
   
await page.goto("https://leafground.com/frame.xhtml");

//const frameReference = await page.frameLocator("[src='default.xhtml']");
const frameReference = await page.frameLocator("//iframe[@src='default.xhtml']");

await frameReference.getByRole("button", {name : "Click Me"}).click();
    

});