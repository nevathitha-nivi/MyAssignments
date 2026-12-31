import test from "@playwright/test";

test("verify frames method", async({page})=>{

    await page.goto("https://leafground.com/frame.xhtml");

    let allFrames = page.frames();
   // let allFramesLength =allFrames.length;
    await allFrames[1].getByRole("button", {name: "Click Me"}).click();

    await page.waitForTimeout(5000);

});