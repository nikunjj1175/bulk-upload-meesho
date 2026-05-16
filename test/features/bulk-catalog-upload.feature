@meesho @bulk-upload
Feature: Meesho Bulk Catalog Upload
  As a Meesho seller
  I want to upload filled Excel templates in bulk one by one
  So that each file is processed only after the previous upload succeeds

  @smoke
  Scenario: Upload all Excel files sequentially from upload-files folder
    Given I am on the Meesho supplier login page
    When I sign in with credentials from environment
    Then I should land on the supplier dashboard
    When I navigate to the bulk catalog upload page
    And I upload each excel file one by one waiting for success before the next
    Then all files from the upload folder should be uploaded successfully
