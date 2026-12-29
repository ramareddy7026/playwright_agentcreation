Feature: Checkout
  As a SauceDemo customer
  I want to complete checkout
  So that I can receive order confirmation

  @regression @TC_REG_003
  Scenario: Verify complete checkout process
    Given I am logged in with valid credentials
    When I add a product to the cart
    And I navigate to the Shopping Cart
    And I click Checkout
    And I enter valid checkout information
    And I click Continue
    Then the checkout overview should be displayed
    When I click Finish
    Then the successful order confirmation message should be displayed
