WORKFLOW.md - Comparing a Vague Prompt and a Precise Prompt
Objective

The purpose of this experiment was to compare how Cursor responds to the same feature request when given two different prompts. The first prompt was intentionally vague, while the second clearly described the expected functionality. The comparison focuses on implementation quality, validation, accessibility, and testing.

Private Specification (Not Shared with Cursor)

The settings form was expected to include the following features:

Email field with proper format validation
Display name between 3 and 30 characters
Notification preference (Email or Push)
Password change fields with a minimum of 8 characters and password confirmation
Submit button disabled until every field is valid
Inline validation messages
Full keyboard accessibility
Proper labels for screen readers
Round 1: Vague Prompt

Branch: feature/vague-prompt

Prompt

Add a settings form to this app

No additional instructions or clarification were provided.

Files Generated
SettingsForm.jsx
SettingsForm.css
Updates to App.jsx

The generated code was accepted without any manual changes.

What Worked

The implementation was functional and reasonably well structured.

Input labels were correctly linked using htmlFor and id.
Settings were loaded from localStorage using a try/catch block.
The component rendered correctly without runtime errors.
Missing Requirements

Although the form appeared complete, several required features were missing.

Requirement	Result
Email validation	Missing. The field only used type="email" with no validation or error messages.
Display name length (3 to 30)	Missing. No length restrictions were applied.
Password change	Not implemented.
Email or Push notification preference	Missing.
Submit disabled until valid	Missing. The button was always enabled.
Inline validation messages	Missing.
Screen reader confirmation	Missing. The success message was visual only and had no aria-live region.
Error handling while saving	Missing. localStorage.setItem() was not wrapped in error handling.

Cursor also added a theme selector, even though it was never requested, while leaving out the password change feature that was part of the specification.

Observation

The vague prompt produced code that looked complete but did not satisfy most of the actual requirements. Instead of asking for clarification, Cursor filled in the missing details based on its own assumptions.

Round 2: Precise Prompt

Branch: feature/precise-prompt

The second prompt explicitly described every required field, validation rule, accessibility requirement, disabled submit behavior, and requested automated tests.

Implementation

The generated form included all required functionality.

Display name field with required validation and a 3 to 30 character limit
Email field with format validation
Email and Push notification preference as a radio group
New password and confirm password fields
Password mismatch validation
Submit button disabled until the entire form was valid
Inline validation messages for every field
Save confirmation displayed inside an aria-live="polite" region
Automated Tests

Cursor also generated a test suite named SettingsForm.test.jsx.

The following tests all passed.

Submit button remains disabled when required fields are invalid.
Required validation messages appear after leaving empty fields.
Password mismatch is detected correctly.
Valid settings are saved to localStorage, and a success message is displayed.

Result: 4 out of 4 tests passed.

Issue Found During Testing

While writing the tests, an accessibility issue became apparent.

Both the email text field and the Email notification radio button had the accessible name "Email". As a result, the query

getByLabelText(/^email$/i)

matched more than one element, making the test fail.

The issue was resolved by replacing it with

getByRole("textbox", { name: /^email$/i })

for the email input. This query only matches text boxes and avoids the radio button. The remaining fields continued using getByLabelText() because their labels were unique.

This showed that testing can uncover accessibility and usability issues that are easy to overlook during implementation.

Comparison
Requirement	Vague Prompt	Precise Prompt
Email validation	No	Yes
Display name validation	No	Yes
Email or Push notification	No	Yes
Password change and confirmation	No	Yes
Submit disabled until valid	No	Yes
Inline validation messages	No	Yes
Keyboard accessibility	Yes	Yes
Proper labels	Yes	Yes
Screen reader confirmation	No	Yes
Automated tests	None	4 of 4 passed
Conclusion

The experiment shows that prompt quality had a significant impact on the generated implementation.

With the vague prompt, Cursor produced a working interface that appeared complete but failed to satisfy most of the actual requirements. It also introduced features that were never requested instead of seeking clarification.

The precise prompt produced a much more accurate implementation. All required validation rules, accessibility features, and expected behaviors were implemented correctly. Cursor also generated automated tests, and all of them passed successfully.

Testing also revealed an accessibility issue caused by two controls sharing the same accessible name, "Email". Although the implementation met the functional requirements, this issue only became obvious during testing. This demonstrates that even with a detailed prompt, automated verification remains important for identifying problems that are not immediately visible during implementation.