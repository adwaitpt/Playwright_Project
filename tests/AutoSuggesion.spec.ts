import {test, expect} from '@playwright/test'

test('Auto Suggestion', async ({page})=>{

    await page.goto('https://www.youtube.com/');

    await page.locator('input[name="search_query"]').fill("playwright");

    await page.waitForTimeout(3000);

    const allSuggesstions = await page.locator('.ytSuggestionComponentLeftContainer');

    const countss = await allSuggesstions.count();
    console.log(countss);

    for (let i=0 ; i<countss ; i++)
    {
        const text = await allSuggesstions.nth(i).textContent();
        console.log(text);
        expect (text).toContain('playwright');
    }









})

