Feature: Orange HRM Admin Feature
Scenario: Navigate to Admin tab
Given user is on the OrangeHRM login page
When user enters valid username "Admin"
And user enters valid password "admin123"
And user clicks on login button
And user clicks on the Admin tab
Then user will be navigated to admin page

