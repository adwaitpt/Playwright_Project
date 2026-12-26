import { Page, Locator } from "@playwright/test";
import { basePage } from "./basePage";

export class ProductListPage extends basePage{
    page: Page;
    addToCartbutton: Locator;
    cartBadgeIcon: Locator;
    cartIcon: Locator; 
    
    constructor(page:Page)
{
    super(page);
    this.page = page;
    this.addToCartbutton = page.getByRole('button', {name: 'Add to cart'}).first();
    this.cartBadgeIcon = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');

}


    async addToCart(){
        await this.addToCartbutton.click();
    }

    async clickCartIcon(){
        await this.cartIcon.click();
    }
}