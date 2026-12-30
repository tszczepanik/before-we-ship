# Project state

Keep a short account of verified behavior. Record proposed work in [priorities](TODO.md) and resource mappings in the [environment catalog](ENVIRONMENTS.md). Use logical names and sanitized evidence references.

| Last verified | Verified by | Revision or snapshot | Update owner |
| --- | --- | --- | --- |
| | | | |

## Current snapshot

What does a new contributor need to know before choosing a workflow? Record deployed behavior separately from behavior seen only in the checkout. Flag facts that remain unverified.

| Capability or invariant | Observed behavior | Where and when verified | Evidence | Limitation |
| --- | --- | --- | --- | --- |
| | | | | |

For the optional context report, add a short, shareable fact on its own line beginning with `- [context] `. The reporter reads every marked line in the selected file, regardless of heading. Leave private details and plans unmarked.

## Source and workspace boundaries

- Which repository and checkout are authoritative? How can contributors verify them without exposing workstation paths?
- Which copies, generated outputs, operational workspaces and private records must stay separate?
- Which instructions apply to the affected paths? Where are the product requirements, validation commands and release procedures maintained?
- Which roles, data boundaries and observable behaviors must a change preserve?

## Runtime and schema status

| Logical target | Last verified version | Observed schema or migration state | Evidence date | Unverified differences |
| --- | --- | --- | --- | --- |
| | | | | |

Identify any difference between the source revision, migration journal and actual target. Record the supported installation path, how changes reach existing instances and which actions require a separate decision. Refer to the catalog for target selection and verification.

## Working assumptions and retired procedures

| Assumption | Supporting evidence | What would invalidate it? | Owner or next check |
| --- | --- | --- | --- |
| | | | |

| Retired procedure or corrected assumption | Replacement | Reason and decision date |
| --- | --- | --- |
| | | |

## Refresh triggers

Update the verification date and affected facts after material changes to ownership, checkout layout, supported environments, schema, installation, deployment or recovery. Review stale facts before relying on them. Keep the detailed history in the corresponding decision or release record.
