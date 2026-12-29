import { Given, When, Then } from "@cucumber/cucumber";
import { testData } from "../support/test-data";
import { CustomWorld } from "../support/world";

Given("I navigate to the SauceDemo application", async function (this: CustomWorld) {
  await this.loginPage.open();
});

When("I enter valid username and password", async function (this: CustomWorld) {
  await this.loginPage.enterCredentials(testData.validUsername, testData.validPassword);
});

When("I enter a valid username and invalid password", async function (this: CustomWorld) {
  await this.loginPage.enterCredentials(testData.validUsername, testData.invalidPassword);
});

When("I click the Login button", async function (this: CustomWorld) {
  await this.loginPage.submit();
});

Given("I am logged in with valid credentials", async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.enterCredentials(testData.validUsername, testData.validPassword);
  await this.loginPage.submit();
});

Then("I should be navigated to the Products page", async function (this: CustomWorld) {
  await this.productsPage.expectDisplayed();
});

Then("the Products heading should be displayed", async function (this: CustomWorld) {
  await this.productsPage.expectDisplayed();
});

Then("an appropriate authentication error should be displayed", async function (this: CustomWorld) {
  await this.loginPage.expectLoginError(
    "Epic sadface: Username and password do not match any user in this service"
  );
});

Then("I should remain on the login page", async function (this: CustomWorld) {
  await this.loginPage.expectLoginPage();
});
