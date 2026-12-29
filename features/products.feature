Feature: Products
  As a SauceDemo customer
  I want to manage and sort products
  So that I can find and select items

  @smoke @TC_SMOKE_002
  Scenario: Verify product can be added to cart
    Given I am logged in with valid credentials
    And I am on the Products page
    When I select the first available product
    And I click Add to Cart
    And I navigate to the Shopping Cart
    Then the selected product should be displayed
    And the cart badge count should be 1

  @regression @TC_REG_002
  Scenario: Verify product sorting functionality
    Given I am logged in with valid credentials
    And I am on the Products page
    When I select Price low to high sorting
    Then products should be sorted in ascending price order
