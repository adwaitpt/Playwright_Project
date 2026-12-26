// import {test, expect} from '@playwright/test'
// import {LoginPage} from '../test-data/pages/loginpage'
// import {ProductListPage} from '../test-data/pages/producrListpage'
// import { CartPage } from '../test-data/pages/cartPage';
import {test, expect} from '../test-data/fixture/pageObjeectFixture'
import { TESTDATA } from '../test-data/testData';

test('validateLogin', async ({page, loginpage, prodListPage, cartPage})=>{

    //const loginpage = new LoginPage(page);
    // await loginpage.openApplication();
    // await loginpage.dologin();
    // expect (await page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.goto(TESTDATA.url.inventory);
    await page.waitForTimeout(4000);

})

test('add to cart', async ({page, loginpage, prodListPage, cartPage})=>{

    //const loginpage = new LoginPage(page);
    // await loginpage.openApplication();
    // await loginpage.dologin();
    // expect (await page).toHaveURL("https://www.saucedemo.com/inventory.html");
    await page.goto(TESTDATA.url.inventory);

    await page.waitForTimeout(4000);

   // const prodListPage = new ProductListPage(page);
    await prodListPage.addToCart();
    expect (await prodListPage.cartBadgeIcon).toHaveText('1');
    await prodListPage.header.openAndCloseBurger();
    await prodListPage.clickCartIcon();
    expect (await page).toHaveURL("https://www.saucedemo.com/cart.html");

})

test('Validate cart', async ({page, loginpage, prodListPage, cartPage })=>{

    //const loginpage = new LoginPage(page);
    // await loginpage.openApplication();
    // await loginpage.dologin();
    // expect (await page).toHaveURL(TESTDATA.url.inventory);
    await page.goto(TESTDATA.url.inventory);

    await page.waitForTimeout(4000);

    //const prodListPage = new ProductListPage(page);
    await prodListPage.addToCart();
    expect (await prodListPage.cartBadgeIcon).toHaveText('1');
    await prodListPage.header.openAndCloseBurger();
    await prodListPage.clickCartIcon();
    expect (await page).toHaveURL(TESTDATA.url.cart);

    //const cartPage = new CartPage(page);
    expect (cartPage.cartProduct).toHaveText('Sauce Labs Backpack');

})