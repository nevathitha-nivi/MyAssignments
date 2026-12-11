import {test,expect} from "@playwright/test";
test("To Verify Salesforce Login", async({page})=>{
    await page.goto("https://login.salesforce.com/");
    //Navigating to Login with UserName Page
    await page.getByRole("link", {name:"Log In with Username"}).click();
    console.log("Navigated");
    //Fill out valid Username 
    await page.getByRole("textbox", {name:"Username"}).fill("niviprakash1996.4ee3e07eedba@agentforce.com");
    //Check if LogIn button is visible
    await expect(page.getByRole("button", {name:"Log In"})).toBeVisible();
    //Check if Checkbox for Remember me is visible
    await expect(page.getByRole("checkbox",{name:"Remember me"})).toBeVisible();
    //Check if Remember me text is present
    await expect(page.getByText("Remember me", { exact: true })).toBeVisible();
    //Check if Forgot your password? link is present
    await expect(page.getByRole("link", {name:"Forgot Your Password?"})).toBeVisible();
    //Check if Use Custom Domain link is present
    await expect(page.getByRole("link", {name:"Use Custom Domain"})).toBeVisible();
    //Click on login
    await page.getByRole("button", {name: "Log In"}).click();
    //Fill in the password
    await page.getByLabel("Password").fill("Sun061291@");
    //click on login
    await page.getByRole("button", {name: "Log In"}).click();
    //Adding timeout to enter password manually
    await page.waitForTimeout(7000);
    //Click on verify after entering the code manually
    await page.getByRole("button",{name: "Verify"}).click(); 
    //Adding timeout for the page to load
    await page.waitForTimeout(12000);
    //navigating to the log out option
    await page.getByRole("tooltip",{name: "View profile"}).click();
    await page.getByRole("link",{name: "Log Out"}).click();
    await page.waitForTimeout(6000);
});