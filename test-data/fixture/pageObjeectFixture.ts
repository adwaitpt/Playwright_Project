import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { ProductListPage } from '../pages/producrListpage';
import { CartPage } from '../pages/cartPage';

type MyFixtures = {
    loginpage: LoginPage;
    prodListPage: ProductListPage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>({
    loginpage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    prodListPage: async ({ page }, use) => {
        await use(new ProductListPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
});

export { expect } from '@playwright/test';
