# A panel interview moves across a clock change

Fictional work sample · All names and availability are invented. No invitations were sent.

On Friday, March 26, 2027, a panelist cancels a 45-minute interview. Alex, the candidate, can meet between 09:00 and 11:00 in New York. The Amsterdam panel can meet from 15:00 to 17:00. Both teams are available on Monday and Tuesday. The original slot was 14:00 UTC on Friday.

**Decision.** Offer Monday at 09:00 or Tuesday at 10:00 New York time. Amsterdam changes clocks on Sunday. Reusing the Friday invite would put Monday at 16:00 in Amsterdam, still feasible but an hour later locally than Friday. Moving it to 15:00 UTC would put the end outside the panel window.

| Date | UTC | New York | Amsterdam |
|---|---|---|---|
| Fri Mar 26 · cancelled | 14:00 | 10:00 | 15:00 |
| Mon Mar 29 · A | 13:00 | 09:00 | 15:00 |
| Tue Mar 30 · B | 14:00 | 10:00 | 16:00 |

Run `node schedule.mjs` with Node 20+ to check all three conversions and a rejected slot.

## Candidate message

Hi Alex,

I’m sorry we need to move Friday’s interview. A panelist is unavailable. Would Monday, March 29 at 9 am or Tuesday, March 30 at 10 am work for you? Both times are in New York time. The interview takes 45 minutes and your preparation stays the same.

If neither works, feel free to send two windows that suit you. I’ll send a new calendar invitation once we agree on a time.

Thanks,  
Mari

## Handoff for the next coordinator

| Record | Stage | Owner | Next update |
|---|---|---|---|
| DEMO-07 | Panel pending confirmation | Mari | Fri Mar 26, 16:00 UTC |

- Remove the cancelled invitation, hold both options internally and log the outreach time in the applicant tracking system.
- If Alex replies, recheck calendars, send one invite with a working video link, release the other hold and update the existing record. Keep the interview stage unchanged until the panel happens.
- If there is no reply by the checkpoint, alert the recruiter before releasing Monday’s hold. Send Alex an update with remaining options.
- After the panel, check for missing feedback and assign each open item to its interviewer. Keep assessment notes inside the recruiting system.
