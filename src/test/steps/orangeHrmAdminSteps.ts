import {Given, When, Then} from "@cucumber/cucumber"
import { expect} from "playwright/test";
import { pageFixture } from "../../hooks/pageFixture";
When('user clicks on the Admin tab', async function () {
    await pageFixture.page.locator('//*[@id="app"]/div[1]/div[1]/aside/nav/div[2]/ul/li[1]/a').click();
});

Then('user will be navigated to admin page', async function () {
    await expect(pageFixture.page.locator('h6:has-text("Admin")')).toBeVisible();
});