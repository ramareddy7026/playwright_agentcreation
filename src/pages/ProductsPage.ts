import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  private readonly heading = this.page.locator(".title");
  private readonly firstInventoryItem = this.page.locator(".inventory_item").first();
  private readonly firstProductName = this.firstInventoryItem.locator(".inventory_item_name");
  private readonly firstAddToCart = this.firstInventoryItem.getByRole("button", { name: "Add to cart" });
  private readonly cartLink = this.page.locator("[data-test='shopping-cart-link']");
  private readonly sortDropdown = this.page.getByRole("combobox", { name: "Sort" });
  private readonly prices = this.page.locator(".inventory_item_price");

  constructor(page: Page) {
    super(page);
  }

  async expectDisplayed(): Promise<void> {
    await this.expectText(this.heading, "Products");
  }

  async selectFirstProduct(): Promise<string> {
    return (await this.firstProductName.textContent()) ?? "";
  }

  async addFirstProductToCart(): Promise<void> {
    await this.click(this.firstAddToCart);
  }

  async openCart(): Promise<void> {
    await this.click(this.cartLink);
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortDropdown.selectOption("lohi");
  }

  async getPrices(): Promise<number[]> {
    const values = await this.prices.allTextContents();
    return values.map(value => Number(value.replace("$", "")));
  }
}
