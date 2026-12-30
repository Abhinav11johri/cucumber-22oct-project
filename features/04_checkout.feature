Feature: Module 4 - Checkout Processor Validations

Background:
   Given User is logged in with standard credential
   And User adds "sauce-labs-backpack" to the cart
   And User navigates to the cart page
   And User clicks checkout button

@regression @checkout
  Scenario: TC16: Form Validation Requirement triggers missing input error if First Name field is absent
  Then User fills shipping info with last name "press" and zip "1232456"
  And User clicks continue shipping
  Then Checkout error banner should display "Error: First Name is required"

@regression @checkout
    Scenario: TC17: Complete Delivery Validation maps to Review Step Two
    When User fills complete customer shipping information
    Then Current URL should match exact "https://www.saucedemo.com/checkout-step-two.html"


@regression @checkout
    Scenario: TC18: Financial Total Price Calculation summary details presence verification
    When User fills complete customer shipping information
    Then Checkout total label should be visible
    And Checkout total label should contain "Total: $"

@smoke @checkout
    Scenario: TC19: Successful final confirmation order submission
    When User fills complete customer shipping information
    And User completes the order
    Then Order completion message should be "Thank you for your order!"

@regression @checkout
    Scenario: TC20: System tracking coordinates revert back directly into clean catalog layout state after final reset confirmation
    When User fills complete customer shipping information
    And User completes the order
    And User clicks back to products button
    Then Current URL should match exact "https://www.saucedemo.com/inventory.html"



