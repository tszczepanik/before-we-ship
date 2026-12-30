# Release record

Use one record per action and destination. Keep history across attempts. In assessment mode return a proposed record without writing files or posting comments. Store authorized records in the project's approved location and keep sensitive receipts restricted.

## Candidate and scope

| Record ID and date | Requested action | Destination | Mode | Reviewer and scope |
| --- | --- | --- | --- | --- |
| | | | | |

| Current deployed version | Request and base revision | Candidate head or artifact | Proposed tag or reference | Observed result version |
| --- | --- | --- | --- | --- |
| | | | | |

Describe intended behavior, dependencies, resource isolation, automatic effects and exclusions. For a shared trigger enumerate every affected destination and its separate decision. Verify remote ancestry and tag availability before any authorized publication.

## Evidence and open risks

| Required or optional check | Version and environment | Command or procedure | Run, reused or not run | Observed result | Reason and evidence ID |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Record the implementation route, actual review verdicts and [supporting evidence](EVIDENCE_REVIEW.md). Preserve skipped, failed and unavailable checks. Record manual verification only when performed. Explain why earlier evidence applies or which changes invalidate it.

| Existing or new risk | Impact and mitigation | Recommendation | Decision, owner and remaining exposure |
| --- | --- | --- | --- |
| | | | |

## Preflight and recovery plan

| Item | Expected state | Observed evidence and time | Gap, owner or required decision |
| --- | --- | --- | --- |
| Target identity, effective role and protected resources | | | |
| Open request, current base and head, checks and protections | | | |
| Workflow triggers, prior environment results and affected destinations | | | |
| Schema compatibility, migration history and data preservation | | | |
| Backup scope, freshness, job reference and recovery evidence | | | |
| Prior version, rollback compatibility and separate restore procedure | | | |
| Change-specific smoke checks and stop conditions | | | |

Explain any inapplicable item. For a migration or reconciliation record the order, target-specific approval, recovery procedure and post-checks. A completed backup job alone cannot demonstrate restore readiness or notification delivery. Rolling back code cannot undo a data migration.

## Three separate decisions

1. **Technical assessment** — ready, blocked or rejected. Record the reviewer, date, exact candidate, target, unmet conditions and limitations. For a required pre-merge review, return the proposed verdict text during assessment. Record the reference after an authorized posting to the open request. Reassess a changed base, head, conflict resolution or target.
2. **Human authorization** — pending, declined or granted. Record the decision maker, time, exact action, version, destination, reference and limits. If policy allows an exception, preserve the actual verdict, disclosed failures, unrun checks, accepted risk and named exception. Honor mandatory controls.
3. **Execution and verification** — not attempted, uncertain, failed or verified. Record the last confirmed step, actual destination and version, workflow and deployment evidence, functional observations and any recovery decision. A successful build alone cannot verify deployment.

| Decision | Recorded status | Who and when | Scope and evidence | Remaining condition |
| --- | --- | --- | --- | --- |
| Technical assessment | | | | |
| Human authorization | | | | |
| Execution and verification | | | | |

## Execution history and resumption

| Attempt and time | Authorized step | Observed result and reference | Side effects or uncertainty | Next safe action |
| --- | --- | --- | --- | --- |
| | | | | |

- Verify the resulting revision and content after merge, including squash or rebase. Record the deployed version separately. Keep live smoke checks read-only.
- Stop further actions on failure or uncertainty. Before retrying, reconcile remote references, request state, jobs, deployment, migration history and approvals. Do not repeat a publication or data operation with an unknown outcome.
- Record recovery authorization separately. Verify the recovered version, compatibility and behavior. Keep the original failure visible.
- Close only the verified scope. Identify pending destinations, deferred risks, notes or backlog updates, and the next owner. Record any publications, merges or tags actually performed.
