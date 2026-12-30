# Private review report

Select one opening. Replace the example values with verified facts. Keep sensitive evidence in the restricted register.

## No change

> No new commits on the monitored branch. The observed revision matches the last completed revision. The review was skipped and the register was unchanged.

Include the logical branch and observed revision. Stop here. This outcome gives no new assurance about outstanding findings.

## Incomplete

> Review incomplete. Reconcile the last confirmed checkpoint before a retry.

Identify the source, attempted range, blocker, coverage actually completed and outstanding work. If persistence is uncertain, state that the stored result is unknown. Identify the last confirmed revision, if any, without guessing the result of an uncertain save. Include any urgent action, delivery gap and next owner. Do not issue a completed count.

## Completed

Open with **1 new finding**, **N new findings** or **Zero new findings** using only newly allocated IDs. State urgent operator action immediately after the count. Distinguish new IDs from recurrences, updates, resolutions and the number still open.

| Source and branch | Previous checkpoint | Reviewed revision | Date and reviewer | Confirmed register update |
| --- | --- | --- | --- | --- |
| | | | | |

Describe the reviewed range, relevant boundaries, evidence used and coverage limits. Include the prior baseline when available and the starting scope for an initial review.

### New and changed findings

Order by urgency. Repeat only for affected IDs.

- **ID and transition.** Title, priority, confidence, previous and current status, and owner.
- **Evidence.** Revision, file and line or equivalent reference, observed behavior and required conditions.
- **Impact.** Concrete potential consequence and any confirmed exposure, distinguished explicitly.
- **Response.** Recommended correction, behavior to preserve, verification criterion and evidence available for closure.
- **Escalation.** Urgency, operator decision needed, actual delivery state and approved fallback if pending.

### Closeout

State which IDs remain open, which resolutions apply only to source and what the next review should use as its checkpoint. Record the next action, owner and any undelivered alert. End with residual risks and test gaps, including any uncertainty about deployed behavior.
