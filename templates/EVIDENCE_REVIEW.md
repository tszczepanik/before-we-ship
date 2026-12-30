# Evidence review

Use one record for a defined scope. Reference restricted evidence by a safe identifier. Leave full logs, private data and credentials out of the handoff.

## Assignment and identity

| Outcome and exclusions | Route and actual participants | Reviewer and date | Intended environment or destination |
| --- | --- | --- | --- |
| | | | |

| Baseline | Earlier candidate | Current candidate | Relevant difference | Existing work preserved |
| --- | --- | --- | --- | --- |
| | | | | |

Include the branch or detached state, exact revisions and any revised tests or fixtures. For uncommitted work identify the diff including new files or a private snapshot. Record the evidence that connects each check to the content reviewed.

## Acceptance and reproduction

| Criterion | Expected behavior | Observed behavior | Evidence ID | Uncovered case |
| --- | --- | --- | --- | --- |
| | | | | |

Give the minimum safe setup, fictional inputs, steps and expected side effects. Include a negative scenario. Mark proposed checks separately from observed results. Identify any dependency that makes a rerun unsafe.

## Check ledger

Record each check once. Reference it from multiple claims where appropriate. Keep how a result was obtained separate from whether it passed.

| ID and owner | Candidate and test version | Command or procedure and scope | Environment and relevant inputs | Run, reused or not run | Actual result or reason | Reference |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Identify required and optional checks, missing prerequisites, skipped tests and failures. Distinguish verified pre-existing defects from suspected causes. Record any full-suite approval separately with the exact scope and execution it covers.

## Reassess each claim

| Claim | Previous result and evidence ID | Changes that matter | Decision | Reason and next check | Owner |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

- **Reuse** a traceable observation when the relevant behavior, tests, fixtures, dependencies, configuration, schema and environment remain equivalent. Explain why. Only a valid pass satisfies a required check.
- **Rerun** the smallest sufficient check when a relevant input changed or a fix requires verification. State what the check should observe. A recommendation grants no authority to run it.
- **Gap** applies when provenance, a safe setup or an observation is missing. Record how to close it. Keep an unobserved historical outcome unknown even if a later candidate passes.

## Corrections and decisions

| Finding and original version | Impact and reproduction | Correction and regression | Revised evidence | Remaining gap or renewed verdict |
| --- | --- | --- | --- | --- |
| | | | | |

Preserve the original rejection. Record changes made during review, results invalidated and decisions that need renewal. On the full specialist route, an application correction requested by Security goes through Engineering and QA before Security verifies the revised candidate. For a test-only edit by Security, renew QA before Security concludes.

| Role or self-review | Candidate and scope | Verdict and reason | Evidence and limitations | Next owner |
| --- | --- | --- | --- | --- |
| | | | | |

## Handoff

Summarize the outcome by criterion, changed files and preserved edits, implementation decisions, checks run and reused, reproduction, limitations, outstanding actions and approvals. State whether any commit or push occurred. Identify unavailable reviewers explicitly. Never present self-review as independent approval.

For release work, carry the relevant evidence IDs into a separate [release record](RELEASE_RECORD.md) per action and destination.
