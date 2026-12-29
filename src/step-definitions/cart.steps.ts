import { Then } from "@cucumber/cucumber";
import { CustomWorld } from "../support/world";

Then("the selected product should be displayed", async function (this: CustomWorld) {
  await this.cartPage.expectProductDisplayed(this.selectedProductName);
});

Then("the cart badge count should be 1", async function (this: CustomWorld) {
  await this.cartPage.expectBadgeCount(1);
});
