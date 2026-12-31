import test from "@playwright/test";

test("Test nested frames", async ({ page }) => {

    // Load the URL
    await page.goto("https://leafground.com/frame.xhtml");

    // const outerFrame = page.frameLocator("[src='page.xhtml']");
    //const innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");

    //Using a single variabe instead of two variables to navigate through frames

    const frameReferance = page.frameLocator("[src='page.xhtml']").frameLocator("[src='framebutton.xhtml']");

    await frameReferance.getByRole("button", { name: "Click Me"}).click();

   // await page.waitForTimeout(5000);

    //console.log("success");


});