import { Page, Locator } from "@playwright/test";
import { basePage } from "./basePage";

export class CartPage extends basePage{

    page: Page;
    cartProduct: Locator;

    constructor(page: Page){
        super(page);
        this.page = page;
        this.cartProduct = page.locator('.inventory_item_name');
    }

    

}