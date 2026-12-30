# Priorities

Keep the active queue here. An entry proposes work. Assignment, permission to execute and confirmation of completion are separate decisions. Preserve local notes and previous findings when updating priorities.

| Last reviewed | Maintainer | Next review trigger |
| --- | --- | --- |
| | | |

## Current priorities

| ID and priority | Outcome and evidence of need | Acceptance criterion | Owner | Status and next decision |
| --- | --- | --- | --- | --- |
| | | | | |

For the optional context report, add a short, shareable priority on its own line beginning with `- [context] `. Keep it current when priorities change. The reporter includes every marked line in this file. Avoid private details and unconfirmed conclusions.

## Investigation record

Copy this section for an issue that needs investigation. Link it to a queue ID. Keep routine tasks in the queue.

- **Report.** What did the user observe? What should have happened? Which workflow, candidate and environment are affected?
- **Impact.** Identify who or what may be affected, urgency, current containment and any unsafe action to avoid.
- **Trace.** Follow the relevant source inputs, transformations, decisions and side effects. Compare the final observation with an independent expectation.

| Hypothesis | Evidence for and against | What would disprove it? | Current conclusion or open question |
| --- | --- | --- | --- |
| | | | |

Record corrected assumptions and why they changed. Keep preliminary explanations separate from confirmed causes. A passing check in a later version cannot establish an earlier unobserved outcome.

### Synthetic reproduction

| Setup and fictional inputs | Steps | Expected result and invariant | Actual observation | Evidence or gap |
| --- | --- | --- | --- | --- |
| | | | | |

Include a distinguishing negative case, boundary or retry where relevant. Identify dependencies that must be isolated before another run.

### Scope and acceptance

- Which behaviors must change and which must remain intact? Define a measurable acceptance criterion for each change.
- Separate reusable product work from any existing-data correction, migration, publication or deployment. Record exclusions and decisions still needed for each.
- Who owns the next check? Which review or approval is required, and what would unblock it?

## Deferred and completed work

| ID | Reason for deferral or verified outcome | Evidence and candidate | Remaining risk or follow-up | Owner and revisit date |
| --- | --- | --- | --- | --- |
| | | | | |

Move an item to completed work only after checking its acceptance criteria. Keep unresolved questions and deferred work visible. Update the [project state](PROJECT_STATE.md) when a verified change alters durable behavior.
