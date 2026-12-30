# Mariben · From signup to welcome

The working materials include mobile and desktop signup layouts, a confirmation email and a welcome email. The question for launch is whether a subscriber can tell what to do next at each step.

## Proposed acceptance checklist

| Test | What the subscriber should see | What to verify internally |
|---|---|---|
| Submit a new test address on a narrow phone screen | A readable prompt to check the inbox | One pending record and one confirmation email |
| Submit the same address twice | Clear instructions without exposing account status | No duplicate subscriber |
| Open the confirmation link | Confirmation and a clear next step | One confirmed record and one welcome email |
| Reopen the link | A stable confirmation page | No second welcome email |

If the welcome email arrives before confirmation, pause the welcome automation and inspect its trigger. Retest with a fresh test address and record the result before resuming. These are proposed checks, not production results.
