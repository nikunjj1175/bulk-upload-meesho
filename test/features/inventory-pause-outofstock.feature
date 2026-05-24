@meesho @inventory-pause
Feature: Inventory - Pause open listings in Out of Stock
  As a Meesho seller
  I want to pause all open items in Out of Stock
  So that they are not active for sale

  Scenario: Pause selected items in Out of Stock and refresh
    Given I am on the Meesho supplier login page
    When I sign in with credentials from environment
    Then I should land on the supplier dashboard
    When I go to Inventory tab
    And I open Out of Stock
    And I pause all out of stock items until one or fewer remain

