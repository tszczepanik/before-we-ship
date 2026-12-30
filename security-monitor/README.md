# Optional security monitor

The monitor tracks security decisions about changes already merged into one approved branch. The pre-merge Security reviewer evaluates a proposed candidate. Only the monitor records how far the periodic review has progressed. Neither decision proves what is deployed.

This module provides instructions, blank records and a fictional rehearsal. It includes no live scanner, scheduler, credentials or notification integration. A person or an authorized assistant can follow the same procedure.

## Set up a review

1. Use the [monitoring policy](monitoring-policy.md) to agree on the authoritative source, remote branch, starting point, owner, cadence and access limits.
2. Copy the [blank register](templates/security-findings.md) into restricted storage outside source control. Keep the copy private. Use a separate checkpoint for each monitored source and branch.
3. Agree on [severity and escalation](severity-classification.md), including the operator, approved private channel and fallback when delivery is unavailable.
4. Follow the [review instructions](review-instructions.md). Return a [private report](templates/security-report.md) for the observed outcome. Report access and delivery gaps honestly.

## Rehearse without connecting a repository

Use the letters below as fictional revisions. Start with a completed checkpoint at A. At each step decide whether to write the register, which IDs change and what the next reviewer should use as the baseline.

| Observed range | Outcome | Register after the step |
| --- | --- | --- |
| [A to B](examples/new-finding.md) | One new finding | B with F-01 open |
| [B to C](examples/resolved-finding.md) | A verified correction, zero new findings | C with F-01 resolved in source |
| [C to C](examples/no-changes.md) | No new revision | Unchanged at C |
| [C to D](examples/incomplete-review.md) | Recurrence observed, save failed | Still C until reconciliation |
| [C to D again](examples/reopened-finding.md) | Same issue reopened, zero new IDs | D with F-01 open again |

The examples use simulated evidence and delivery states. No review, write or notification occurs by reading them.

## Boundaries

Keep the register, review output and operational receipts private. Route fixes to an authorized implementation task. Use the project's release process for deployment decisions. Running a periodic review grants no authority to change code, accept risk, stop a service or publish a report.
