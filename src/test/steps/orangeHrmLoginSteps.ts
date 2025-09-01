import {Given, When, Then} from "@cucumber/cucumber"
import {expect} from '@playwright/test'
import { pageFixture } from "../../hooks/pageFixture";

Given('user is on the OrangeHRM login page', async function () {            
    await pageFixture.page.goto("https://opensource-demo.orangehrmlive.com");
});

When('user enters valid username {string}', async function (username:string) {
    await pageFixture.page.locator('[name="username"]').fill(username);
});

When('user enters valid password {string}', async function (password:string) {
    await pageFixture.page.locator('[name="password"]').fill(password);
});

When('user clicks on login button', async function () {
    await pageFixture.page.locator('[type="submit"]').click();
});

Then('user will be navigated to dashboard page', async function () {
    await expect(pageFixture.page.locator('.oxd-topbar-header-breadcrumb-module')).toBeVisible();
    await expect(pageFixture.page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText("Dashboard");
});