# SauceDemo BDD Cucumber POM Test Plan

## Application Overview

# SauceDemo BDD Cucumber/POM Test Plan

## 1. Application Overview
SauceDemo is a demo commerce application with login, product catalog, sorting, product details, cart, checkout information, checkout overview, checkout completion, navigation menu, and footer links. Live analysis used https://www.saucedemo.com/. No server-side payment is collected; checkout is a simulated flow.

## 2. Application Modules
- Authentication: username/password login, required-field errors, invalid and locked credentials, logout.
- Navigation: burger menu, All Items, Dynamic Catalog, About, Reset App State, logout, close menu.
- Product Catalog: six products, add/remove cart actions, product detail links, sorting.
- Cart: item quantity, item details, remove, continue shopping, checkout.
- Checkout Information: first name, last name, postal code; required-field validation; cancel.
- Checkout Overview: item, payment, shipping, item total, tax, grand total, cancel, finish.
- Checkout Complete: confirmation, Back Home, Generate PDF order.

## 3. Functional Coverage
Positive, negative, boundary, validation, functional, UI, navigation, E2E, smoke, and regression coverage is included. Boundaries are limited to checkout field presence, whitespace-only input, maximum practical cart contents (six unique products), sort options, and repeated add/remove actions. Data-driven credentials and checkout fields use Scenario Outline Examples.

## 4. Test Scenarios
Login, logout, menu navigation, catalog sorting and details, cart add/remove/continue/checkout, checkout validation/cancel/complete, and full purchase flows are covered without duplicate scenarios.

## 5. Detailed BDD Test Cases
Each test below has ID, preconditions, test data, business-readable Gherkin, expected result, priority, type, feasibility, feature file, POM class, reusable steps, and data file mapping. Feature files contain Gherkin only; locators remain in POM step implementations.

## 6. Test Data
- Valid: standard_user / secret_sauce; Jane/Doe/12345; 6 unique products.
- Invalid: invalid_user/wrong_password; locked_out_user/secret_sauce.
- Empty: blank username/password and blank checkout fields.
- Boundary: all 6 products in cart; whitespace-only checkout fields; minimum and maximum practical text values for fields (app does not define constraints).
- Special accounts: problem_user, performance_glitch_user, error_user, visual_user are test inputs for account-behavior regression only; expected behavior must be baselined before asserting a strict functional outcome.

## 7. Smoke Test Scenarios
SD-TC-001, 002, 010, 015, 018.

## 8. Regression Test Scenarios
All scenarios are suitable for regression; P0/P1 are mandatory. Re-run sorting, cart calculations, and special-account behavior after UI or catalog changes.

## 9. End-to-End Test Scenarios
SD-TC-018 and SD-TC-019 cover login-to-confirmation; SD-TC-020 covers logout and re-login.

## 10. Page Object Mapping
LoginPage, ProductsPage, ProductDetailsPage, CartPage, CheckoutPage, CheckoutOverviewPage, CheckoutCompletePage, NavigationMenuPage. Shared HeaderPage and FooterPage may be extracted.

## 11. Feature File Mapping
authentication.feature: SD-TC-001 to 004. navigation.feature: 005 to 007. products.feature: 008 to 010. cart.feature: 011 to 014. checkout.feature: 015 to 017. checkout_complete.feature: 018 to 019. regression_special_users.feature: 020.

## 12. Automation Coverage Summary
All identified UI flows are feasible in Playwright TypeScript. External footer/About navigation is not suitable for deterministic core-suite assertions unless separately mocked or treated as link validation. PDF generation is dependent on browser download support and can be covered as a smoke/download check. Dynamic Catalog is present in the live menu and should be baseline-mapped before automating its behavior.

## 13. Risk and Gap Analysis
Risks: external footer links and About depend on third-party availability; tax is fixed for observed product/one-item flow and should not be asserted from a hard-coded tax model beyond application-visible values; special-user behavior is intentionally unusual and needs an agreed baseline; no documented field length constraints or payment method input exists; PDF/download behavior is browser-dependent. No assumptions are made about non-visible functionality.

## Assumptions and Limitations
Fresh state is assumed for every scenario. Reset App State is used for isolation if available. SauceDemo is a demo app and checkout does not process real payment. The test plan does not invent quantity editing, coupon codes, inventory limits, payment entry, or backend APIs.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. SD-TC-001 - Valid login

**File:** `features/authentication.feature`

**Steps:**
  1. Preconditions: fresh browser state; login page. Test data: standard_user / secret_sauce. POM: LoginPage, ProductsPage. Steps: login.feature reusable steps.
    - expect: Gherkin: Given the SauceDemo login page is displayed; When I enter valid credentials; And I submit the login form; Then the Products page is displayed; And the cart link is visible.
    - expect: Expected: successful navigation to /inventory.html and Products heading. Priority P0. Smoke. Automation: feasible. Mapping: authentication.feature; LoginPage and ProductsPage; loginData.json.
  2. Use the standard login scenario once per fresh test.
    - expect: Success and session state are established.

#### 1.2. SD-TC-002 - Invalid login

**File:** `features/authentication.feature`

**Steps:**
  1. Preconditions: fresh login page. Test data: invalid_user / wrong_password.
    - expect: Gherkin: Given the SauceDemo login page is displayed; When I enter invalid credentials; And I submit the login form; Then an authentication error is displayed; And I remain on the login page.
    - expect: Expected: Epic sadface: Username and password do not match any user in this service. Priority P0. Negative. Automation: feasible.

#### 1.3. SD-TC-003 - Required login fields

**File:** `features/authentication.feature`

**Steps:**
  1. Preconditions: fresh login page. Test data: blank username/password combinations.
    - expect: Gherkin: Given the SauceDemo login page is displayed; When I submit the login form with <username> and <password>; Then the appropriate required-field error is displayed. Examples: blank/blank => Username is required; standard_user/blank => Password is required.
    - expect: Expected: no authentication occurs. Priority P1. Scenario Outline.

#### 1.4. SD-TC-004 - Locked-out account and logout

**File:** `features/authentication.feature`

**Steps:**
  1. Preconditions: fresh login page. Test data: locked_out_user / secret_sauce for lockout; standard_user for logout.
    - expect: Gherkin: Given the login page is displayed; When I attempt to log in with a locked-out account; Then the account-lockout error is displayed. Given a logged-in standard user; When I open the menu and choose Logout; Then the login page is displayed.
    - expect: Expected: locked account cannot enter; logout clears session. Priority P0. Negative/UI.

#### 1.5. SD-TC-005 - Invalid login dismiss

**File:** `features/authentication.feature`

**Steps:**
  1. Preconditions: invalid login error visible.
    - expect: Gherkin: Given an authentication error is displayed; When I dismiss the error; Then the error is removed; And I can retry login.
    - expect: Expected: alert dismisses without page navigation. Priority P2. UI.

#### 1.6. SD-TC-006 - Navigation menu and close

**File:** `features/navigation.feature`

**Steps:**
  1. Preconditions: logged in standard user.
    - expect: Gherkin: Given I am on the Products page; When I open the navigation menu; Then All Items, Dynamic Catalog, About, Logout, and Reset App State are available; When I close the menu; Then the catalog is displayed.
    - expect: Expected: menu opens/closes; no state loss. Priority P1. UI/navigation.

#### 1.7. SD-TC-007 - All Items and reset state

**File:** `features/navigation.feature`

**Steps:**
  1. Preconditions: logged in with an item in cart.
    - expect: Gherkin: Given I am on the cart page; When I choose All Items from the navigation menu; Then the Products page is displayed. Given I have cart contents; When I choose Reset App State; Then cart contents and add/remove state are reset.
    - expect: Expected: All Items navigates; reset clears temporary state. Priority P1. Regression.

### 2. Catalog and Cart

**Seed:** `tests/seed.spec.ts`

#### 2.1. SD-TC-008 - Product catalog and details

**File:** `features/products.feature`

**Steps:**
  1. Preconditions: logged in standard user.
    - expect: Gherkin: Given I am on the Products page; Then six products are displayed; And each product has a name, description, price, image, and add-to-cart action. When I open a product detail; Then that product's name and details are displayed; And I can return to the catalog.
    - expect: Expected: correct catalog and detail navigation. Priority P1. Functional.

#### 2.2. SD-TC-009 - Catalog sort options

**File:** `features/products.feature`

**Steps:**
  1. Preconditions: logged in standard user. Test data: Name A-Z, Name Z-A, Price low-high, Price high-low.
    - expect: Gherkin: Given I am on the Products page; When I sort by <sort_option>; Then products are ordered according to <expected_order>. Examples cover all 4 options.
    - expect: Expected: each sort option produces the correct ascending/descending order. Priority P1. Data-driven.

#### 2.3. SD-TC-010 - Add product to cart

**File:** `features/products.feature`

**Steps:**
  1. Preconditions: logged in; empty cart.
    - expect: Gherkin: Given I am on the Products page; When I add a product to the cart; Then the add action changes to Remove; And the cart badge reflects the added quantity.
    - expect: Expected: product is added and badge increments. Priority P0. Smoke.

#### 2.4. SD-TC-011 - Remove product from cart

**File:** `features/cart.feature`

**Steps:**
  1. Preconditions: one item in cart.
    - expect: Gherkin: Given I have an item in the cart; When I remove it from the cart; Then the item is no longer listed; And the cart badge is empty.
    - expect: Expected: cart state updates and empty state is shown. Priority P1. Functional.

#### 2.5. SD-TC-012 - Continue shopping

**File:** `features/cart.feature`

**Steps:**
  1. Preconditions: cart page with one item.
    - expect: Gherkin: Given I am on the Cart page; When I choose Continue Shopping; Then the Products page is displayed; And my cart contents remain available.
    - expect: Expected: navigation preserves cart. Priority P1.

#### 2.6. SD-TC-013 - Cart maximum unique products

**File:** `features/cart.feature`

**Steps:**
  1. Preconditions: fresh logged-in session. Test data: all six catalog products.
    - expect: Gherkin: Given I add every available product to the cart; When I open the cart; Then all six unique products are listed; And the cart badge shows six items.
    - expect: Expected: no duplicate or omitted item; all six products remain. Priority P1. Boundary.

#### 2.7. SD-TC-014 - Product detail in cart

**File:** `features/cart.feature`

**Steps:**
  1. Preconditions: product in cart.
    - expect: Gherkin: Given I am on the Cart page; When I open a listed product's details; Then the corresponding product detail page is displayed.
    - expect: Expected: item links route to correct product. Priority P2.

#### 2.8. SD-TC-015 - Checkout from cart

**File:** `features/cart.feature`

**Steps:**
  1. Preconditions: at least one item in cart.
    - expect: Gherkin: Given I am on the Cart page; When I choose Checkout; Then the Checkout Information page is displayed.
    - expect: Expected: checkout entry page loads with three fields and Continue/Cancel. Priority P0. Smoke.

### 3. Checkout and Completion

**Seed:** `tests/seed.spec.ts`

#### 3.1. SD-TC-016 - Checkout required fields

**File:** `features/checkout.feature`

**Steps:**
  1. Preconditions: checkout information page with cart item. Test data: blank/blank/blank and partial combinations.
    - expect: Gherkin: Given I am on the Checkout Information page; When I continue with <first_name>, <last_name>, and <postal_code>; Then <validation_message> is displayed; And checkout does not advance. Examples cover first name, last name, and postal code required.
    - expect: Expected: specific required-field message for first missing field. Priority P0. Scenario Outline.

#### 3.2. SD-TC-017 - Whitespace checkout inputs

**File:** `features/checkout.feature`

**Steps:**
  1. Preconditions: checkout information page.
    - expect: Gherkin: Given I am on the Checkout Information page; When I enter whitespace-only values in required fields; And I continue; Then required-field validation prevents checkout.
    - expect: Expected: whitespace-only values are not accepted as meaningful input. Priority P1. Boundary/negative.

#### 3.3. SD-TC-018 - Full purchase E2E

**File:** `features/checkout.feature`

**Steps:**
  1. Preconditions: fresh state; valid login and checkout data. Test data: standard_user/secret_sauce; Jane/Doe/12345; Sauce Labs Backpack.
    - expect: Gherkin: Given I am logged in; And I add one product to the cart; When I checkout and enter valid information; And I review the order; And I finish the order; Then the order confirmation is displayed; And the cart is empty; And I can return home.
    - expect: Expected: visible confirmation, empty cart, and Back Home action. Priority P0. E2E/smoke.

#### 3.4. SD-TC-019 - Checkout totals and cancel

**File:** `features/checkout.feature`

**Steps:**
  1. Preconditions: one cart item; valid checkout information.
    - expect: Gherkin: Given I am on the Checkout Overview page; Then item total, tax, and total are displayed; And the total equals item total plus tax. When I cancel; Then I return to the Products page. Then repeat a valid purchase and verify Finish.
    - expect: Expected: overview values reconcile and cancel/finish routes work. Priority P1. Functional.

#### 3.5. SD-TC-020 - Checkout cancel from information

**File:** `features/checkout.feature`

**Steps:**
  1. Preconditions: cart with item; checkout information page.
    - expect: Gherkin: Given I am on the Checkout Information page; When I choose Cancel; Then I return to the Cart page; And the cart contents remain.
    - expect: Expected: cancel preserves cart. Priority P1.

#### 3.6. SD-TC-021 - Completion actions

**File:** `features/checkout_complete.feature`

**Steps:**
  1. Preconditions: completed order.
    - expect: Gherkin: Given I am on the Checkout Complete page; Then a success heading and dispatch message are displayed; And Back Home returns to Products; And Generate PDF order is available.
    - expect: Expected: completion actions are present and Back Home works; PDF availability is browser/download dependent. Priority P1.

#### 3.7. SD-TC-022 - Special account behavior

**File:** `features/regression_special_users.feature`

**Steps:**
  1. Preconditions: fresh login page. Test data: problem_user, performance_glitch_user, error_user, visual_user.
    - expect: Gherkin: Given I log in with <account>; Then the observed application behavior matches the approved baseline for that account. Examples include problem_user, performance_glitch_user, error_user, and visual_user.
    - expect: Expected: no strict claim until baseline is agreed. Priority P2. Regression.

#### 3.8. SD-TC-023 - Footer link navigation

**File:** `features/navigation.feature`

**Steps:**
  1. Preconditions: logged in or logged out page with footer.
    - expect: Gherkin: Given I am on a SauceDemo page with the footer; When I activate a social footer link; Then the corresponding external destination opens or is correctly validated.
    - expect: Expected: X, Facebook, and LinkedIn links resolve to configured destinations. Priority P3. External dependency.
