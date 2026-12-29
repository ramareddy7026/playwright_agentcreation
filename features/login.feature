Feature: Login
  As a SauceDemo user
  I want to authenticate
  So that I can access the application

  @smoke @TC_SMOKE_001
  Scenario: Verify successful login
    Given I navigate to the SauceDemo application
    When I enter valid username and password
    And I click the Login button
    Then I should be navigated to the Products page
    And the Products heading should be displayed

  @regression @TC_REG_001
  Scenario: Verify login with invalid credentials
    Given I navigate to the SauceDemo application
    When I enter a valid username and invalid password
    And I click the Login button
    Then an appropriate authentication error should be displayed
    And I should remain on the login page
