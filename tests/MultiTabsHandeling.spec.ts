import {test, expect} from '@playwright/test'

test('Auto Suggestion', async ({page, context})=>{

    await page.goto('https://www.youtube.com/');

    const pagepromise = context.waitForEvent('page');

    // It means script is expecting a new page being created.
    // If we clicked first and then started waiting, the tab might open so fast that Playwright misses the event.
    // By defining the promise first, we are ready to catch the event timely.

    await page.getByRole('link', {name: "OrangeHRm, Inc"}).click;

    const newPage = await pagepromise;

    // Now we await that promise we created
    // Once the click finishes and the browser opens the tab, 
    // pagePromise resolves, and we assign that new tab to the variable newPage. You now have two distinct objects: page (the old tab) and newPage (the new tab).

    console.log(newPage.title());

    await page.bringToFront();

    console.log(page.title());

    await page.waitForTimeout(5000);

})