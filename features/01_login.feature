Feature: Module 1 - Login Page Validations

  Background:
    Given User navigates to the login page

    @smoke @login
    Scenario: TC01: Successful Login with Valid Credentials
    When User logs in with "standard_user" and "secret_sauce"
    Then Current URL should match "/.*inventory.html/"

    @regression @login
    Scenario: TC02: Login Failure with Invalid Credentials
    When User logs in with "wrong_user" and "wrong_pass"
    Then Login error message should be visible
    And Login error message should match "Username and password do not match"

    @regression @login
    Scenario: TC03: Login Failure with Locked Out User Profile
    When User logs in with "locked_out_user" and "secret_sauce"
    Then Login error message should be visible
    And Login error message should match "Sorry, this user has been locked out"

    @regression @login
    Scenario: TC04: Login Validation Error when Password field is empty
    When User enters username "standard_user" without password
    And User clicks login button
    Then Login error message should match "Password is required"

    @regression @login
    Scenario: TC05: Verification of visual placeholders fields availability
    Then Username input placeholder should be "Username"
    And Password input placeholder should be "Password"
