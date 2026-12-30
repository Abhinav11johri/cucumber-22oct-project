Feature: Module 2 - Inventory Catalog Validations

Background:
    Given User is logged in with standard credentials

    @smoke @inventory
    Scenario: TC06: Verify Title Header exists on Landing page
    Then Product catalog header should be "Products"

    @regression @inventory
    Scenario: TC07: Adding Single item increments Cart Badge
    When User adds "sauce-labs-backpack" to the cart
    Then Cart badge count should display "1"

    @regression @inventory
    Scenario: TC08: Removing item updates Cart Badge accurately
    When User adds "sauce-labs-backpack" to the cart
    And User removes "sauce-labs-backpack" from the cart
    Then Cart badge should not be visible

    @regression @inventory
    Scenario: TC09: Multiple product selection stacks cart metrics count
    When User adds "sauce-labs-backpack" to the cart
    And User adds "sauce-labs-bike-light" to the cart
    Then Cart badge count should display "2"


    @smoke @inventory
    Scenario: TC10: Successful Session Logout from Burger Drawer Link navigation
    When User triggers logout from side navigation
    Then Current URL should match exact "https://www.saucedemo.com/"