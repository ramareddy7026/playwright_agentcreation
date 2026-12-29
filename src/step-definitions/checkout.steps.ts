import { When, Then } from "@cucumber/cucumber";
import { testData } from "../support/test-data";
import { CustomWorld } from "../support/world";

When("I add a product to the cart", async function (this: CustomWorld) {
  this.selectedProductName = await this.productsPage.selectFirstProduct();
  await this.productsPage.addFirstProductToCart();
});

When("I click Checkout", async function (this: CustomWorld) {
  await this.cartPage.checkout();
});

When("I enter valid checkout information", async function (this: CustomWorld) {
  await this.checkoutPage.enterInformation(
    testData.checkoutFirstName,
    testData.checkoutLastName,
    testData.postalCode
  );
});

When("I click Continue", async function (this: CustomWorld) {
  await this.checkoutPage.continue();
});

Then("the checkout overview should be displayed", async function (this: CustomWorld) {
  await this.checkoutPage.expectOverview();
});

When("I click Finish", async function (this: CustomWorld) {
  await this.checkoutPage.finish();
});

Then("the successful order confirmation message should be displayed", async function (this: CustomWorld) {
  await this.checkoutPage.expectConfirmation();
});
