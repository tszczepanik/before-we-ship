# Restricted findings register

Keep the completed copy outside source control. Preserve stable IDs, historical entries and operator notes. Use separate records for independently monitored sources or branches.

## Source and last confirmed review

| Source ID and approved remote branch | Register owner | Authorized writer | Record version |
| --- | --- | --- | --- |
| | | | |

| Starting boundary and provenance | Last completed revision | Previous checkpoint | Completed at and time zone | Reviewer |
| --- | --- | --- | --- | --- |
| | | | | |

Record the agreed coverage, exclusions and any unreviewed history. Leave the completed revision unset until a completed review is confirmed. Never advance it for a scheduled attempt or a pre-merge decision.

## Findings summary

Keep one row per ID. Preserve resolved IDs for matching future recurrences. Record open, pending verification, deferred and resolved in source as distinct states. Reopening returns an issue to open.

| ID | Title and boundary | Priority | Confidence and basis | State | Owner | Last evidence revision | Next decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |

## Finding detail

Repeat for each ID. Allocate the next unused number from the agreed sequence. Never recycle an ID.

- **Identity.** Stable ID, title, first observed date and revision, last observed revision, related IDs and prior review references.
- **Scope.** Affected behavior, protected resource, boundary, required conditions, expected control and observed failure.
- **Evidence.** File and line or stable artifact location at the reviewed revision, supporting observations and limitations. Keep sensitive material in approved storage.
- **Risk.** Priority, confidence, potential impact, scope, mitigating controls and any separately verified exposure. Distinguish potential harm from observed events.
- **Correction.** Recommended outcome, smallest containment measure when relevant, behaviors to preserve and risks introduced by an incomplete fix.
- **Verification.** Resolution criterion, corrective revision, evidence for the criterion, reviewer and remaining gaps. Record deployment evidence separately if available.
- **Decision.** Owner, current status, next action, target review date and any deferral or acceptance with its decision maker, scope and expiry.

| Date and revision | Previous state | New state | Reason and evidence | Reviewer or owner |
| --- | --- | --- | --- | --- |
| | | | | |

## Residual risks and verification gaps

| ID or scope | Unanswered question | Decision affected | Needed evidence | Owner and revisit condition |
| --- | --- | --- | --- | --- |
| | | | | |

## Escalation history

| ID | Urgency and recommended action | Recipient role and channel | Time | Delivery state and receipt | Fallback or next owner |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Completed review history

Append one row with each successful changed range or authorized initial review. Include rows with zero new IDs. Leave this record untouched on an unchanged revision. Report incomplete attempts privately and reconcile uncertain saves before retrying.

| Date and reviewer | Previous and reviewed revisions | Coverage and exclusions | New IDs | Updated, reopened, pending or resolved IDs | Remaining gaps and alert status |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## Operator notes

Preserve unrelated entries and decisions verbatim. Save the summary, finding details, relevant history, notes and checkpoint to the restricted store together. Confirm the saved version before relying on it.
