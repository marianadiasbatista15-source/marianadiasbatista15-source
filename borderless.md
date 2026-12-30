# Borderless Careers

A job can be remote and still exclude someone’s country. In this local browser project, search results depend on what the listing explicitly says. The examples below illustrate the filtering rules.

| Fictional listing | Filter | Expected behavior |
|---|---|---|
| Remote, country unspecified | Netherlands | Leave out of explicit matches. Keep geography unknown. |
| Netherlands, €30 per hour | Annual minimum of €50,000 | Skip the comparison. Weekly hours are unknown. |
| Netherlands, salary missing | Netherlands only | Include the role and leave pay unknown. |

## What happens after a refresh?

The reviewed feed can change while a person is tracking an application. A role disappearing from the feed is insufficient evidence of rejection. The tracker keeps the applicant’s notes separate from the refreshed listings.

The trade-off is portability. Notes stay in browser storage and can disappear if the browser data is cleared. A copy of the source code alone cannot restore them.
