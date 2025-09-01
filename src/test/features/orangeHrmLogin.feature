Feature: OrangeHRM Login Feature

  Scenario Outline: OrangeHRM Login with Valid Credentials
    Given user is on the OrangeHRM login page
    When user enters valid username "<username>"
    When user enters valid password "<password>"
    When user clicks on login button
    Then user will be navigated to dashboard page

    Examples:
      | username | password   |
      | Admin    | admin123   |
      | Admin    | admin12345 |
