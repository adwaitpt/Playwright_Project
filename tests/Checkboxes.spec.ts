import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

        await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/');

        const allcheckboxes = await page.locator('input[type="checkbox"]');

        //await allcheckboxes.first().check();

        // console.log(await allcheckboxes.first().isChecked());
        // console.log(await allcheckboxes.nth(4).isEnabled());

        //await expect(allcheckboxes.first()).toBeChecked();
        await expect(allcheckboxes.first()).not.toBeChecked();
    
        await page.waitForTimeout(4000);

        //await allcheckboxes.first().uncheck();

})