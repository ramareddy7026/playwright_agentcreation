import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  private readonly checkoutButton = this.page.getByRole("button", { name: "Checkout" });
  private readonly cartBadge = this.page.locator("[data-test='shopping-cart-badge']");
  private readonly cartItems = this.page.locator(".cart_item");

  constructor(page: Page) {
    super(page);
  }

  async expectProductDisplayed(productName: string): Promise<void> {
    await expect(this.cartItems.getByText(productName, { exact: true })).toBeVisible();
  }

  async expectBadgeCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async checkout(): Promise<void> {
    await this.click(this.checkoutButton);
  }
}
