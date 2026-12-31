import test from "@playwright/test";

test("verify nested frames", async({page}) => {

   // test.setTimeout(60000);

await page.goto("https://leafground.com/frame.xhtml");

const outerFrame = page.frameLocator("[src='page.xhtml']");

let innerFrame = outerFrame.frameLocator("[src='framebutton.xhtml']");

await innerFrame.getByRole("button", {name: "Click Me"}).click();
})