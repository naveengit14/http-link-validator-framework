@HvacRegulations
Feature: HVAC Regulations FAQ

  Scenario: Expand a few FAQ questions
    Given I open the "hvac regulations" page
    When I expand FAQ items:
      | prefix |
      | After December 31, 2024 |
      | When will R-410A equipment |
      | I've heard A2L refrigerants |
    Then I should see the FAQs section
