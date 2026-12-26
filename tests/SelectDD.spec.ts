import {test, expect} from '@playwright/test'

test('Select tag', async ({page})=>{

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

    // await page.locator('[name = country]').selectOption({label: 'India'});

    // await page.locator('[name = country]').selectOption({index: 10});

    //await page.locator('[name = country]').selectOption({value: 'AX'});

    await page.locator('[name = country]').selectOption('AU');

    await page.waitForTimeout(6000);


})