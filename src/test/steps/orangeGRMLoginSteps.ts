import {Given, When, Then} from "@cucumber/cucumber"
import { Browser, Page, expect, chromium } from "playwright/test";
let browser : Browser;
let page : Page;
Given('user is on the OrangeHRM login page', async function () {            
    browser = await chromium.launch({headless:false});
    page = await browser.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com");
});

When('user wnters valid name', async function () {
    await page.locator('[name="username"]').fill("Admin");
});

When('user enters valid password', async function () {
    await page.locator('[name="password"]').fill("admin123");
});

When('user clicks on login button', async function () {
    await page.locator('[type="submit"]').click();
});

Then('user will be navigated to dashboard page', async function () {
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toBeVisible();
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText("Dashboard");
});