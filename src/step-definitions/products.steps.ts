import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

Given("I am on the Products page", async function (this: CustomWorld) {
  await this.productsPage.expectDisplayed();
});

When("I select the first available product", async function (this: CustomWorld) {
  this.selectedProductName = await this.productsPage.selectFirstProduct();
});

When("I click Add to Cart", async function (this: CustomWorld) {
  await this.productsPage.addFirstProductToCart();
});

When("I navigate to the Shopping Cart", async function (this: CustomWorld) {
  await this.productsPage.openCart();
});

When("I select Price low to high sorting", async function (this: CustomWorld) {
  await this.productsPage.sortByPriceLowToHigh();
});

Then("products should be sorted in ascending price order", async function (this: CustomWorld) {
  const prices = await this.productsPage.getPrices();
  const sorted = [...prices].sort((left, right) => left - right);
  expect(prices).toEqual(sorted);
});
