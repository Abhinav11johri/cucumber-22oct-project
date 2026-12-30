Feature: Module 3 - Shopping Cart Validations

Background:
   Given User is logged in with standard credentials
   And User adds "sauce-labs-backpack" to the cart
   And User navigates to the cart page

   @smoke @cart
    Scenario: TC11: Navigation to Cart via Cart Icon Click
    Then Current URL should match exact "https://www.saucedemo.com/cart.html"    

   @regression @cart
    Scenario: TC12: Assert product information transfers cleanly to the cart items list
    Then Cart items list should contain 1 items   

   @regression @cart
    Scenario: TC13: Ability to drop items directly from inside the cart review section
    When User removes item from cart review list
    Then Cart items list should contain 0 items

   @regression @cart
    Scenario: TC14: Continue Shopping action returns execution focus back to inventory
    When User clicks continue shopping
    Then Current URL should match exact "https://www.saucedemo.com/inventory.html"

    @smoke @cart
    Scenario: TC15: Checkout button redirection links directly onto client forms mapping wizard steps   
    When User clicks checkout button
    Then Current URL should match exact "https://www.saucedemo.com/checkout-step-one.html"