# Incremental review instructions

Use the [operating agreement](monitoring-policy.md) and applicable project instructions. Work from approved source material and existing evidence. Return a private report. Do not start a scheduler or make application changes.

## 1. Establish the range

1. Read the restricted register before each review. Verify its source and branch, last completed revision, review date and record version. Read open findings, past resolutions, accepted risks, outstanding alerts and owner notes.
2. Confirm the authoritative source and obtain a fresh remote branch revision through the approved read-only interface. A local branch, stale tracking reference or previous job summary is insufficient. Record the observation time and immutable end revision.
3. On first use, follow the [checkpoint rules](monitoring-policy.md#checkpoint-rules). For an authorized initial review, assess the agreed scope at the fixed revision, omit the prior revision and continue with the evidence and recording steps below. Stop for reconciliation if an expected register or its history is missing.
4. For a recurring review, compare the end revision to the last confirmed checkpoint. If identical, return the short no-change response and stop without writing anything. Otherwise confirm that the previous revision belongs to the observed history and that the whole assigned range is available. Fix the range for this run. Later commits belong to the next review. If the branch moves in a way that invalidates the range, reconcile before saving.

## 2. Account for coverage

- Follow changes from the previous checkpoint, exclusive, through the fixed end revision, inclusive. Account for merged changes, additions, removals, renames, configuration and dependencies. A summary, partial diff or first finding cannot establish complete coverage.
- Compare the approved behavior with the observed change and relevant surrounding contracts. Consider access and ownership, data handling, input and output controls, external services, file handling, secrets, configuration and automated decisions where affected. Stay within the assigned scope.
- Record the areas covered and any exclusions. A changed revision with no net file differences still requires an explanation of the history reviewed. Check whether intervening changes leave an unresolved operational question.
- Use existing evidence only when it matches the relevant revision, scope and conditions. Document missing verification. If a required area cannot be reviewed, stop short of claiming completion. A remaining optional test gap can stay visible in a completed record.

## 3. Reconcile the findings

For each supported control failure, identify the affected behavior, required conditions, evidence at the fixed revision, concrete potential impact and a corrective outcome. Distinguish actual observations from possible consequences. Put unsupported concerns in the evidence gaps section.

Match by affected boundary, behavior and underlying cause. Check existing IDs, including those created during pre-merge review. A renamed file, different line number or changed severity alone does not establish a new issue.

| Observation | Register action |
| --- | --- |
| Distinct supported issue | Allocate the next unused stable ID in the project's sequence. Add one entry and one summary row. |
| Same cause, still present | Update the existing ID with new evidence or changed exposure. Preserve prior decisions and notes. |
| Previously resolved issue recurs | Reopen the same ID and reference the prior correction. Count it separately from new IDs. |
| Corrective change without sufficient evidence | Keep the issue open or pending verification. Identify the missing criterion. |
| Correction and relevant verification both support closure | Record the reviewed revision, correction, verification evidence, limitations and date. Mark resolved in source only. |
| Owner defers work or accepts risk | Record the decision maker, scope, reason and revisit condition. Keep residual risk visible. |

Preserve untouched entries. A finding absent from the latest diff remains in its existing state. Never infer deployment or incident resolution from source evidence. Escalate urgent issues immediately under the [severity guide](severity-classification.md), including recurrences. Do not wait for the final save.

## 4. Save one consistent record

- Reconcile new, updated, reopened, pending and resolved IDs with the summary. Count a finding once by its final transition in this review. Retain intermediate observations in the detail history.
- Prepare the review date, reviewer, prior and reviewed revisions, scope, supporting evidence, residual risks, verification gaps, alert status and next owners. Include a history row for every completed changed range, even with zero new IDs.
- Confirm that the register version and previous checkpoint still match. With authorized write access, save the entire update together and verify the stored result. Only then report the new checkpoint as confirmed.
- On a conflict, unavailable store or ambiguous outcome, return an incomplete report. Identify the last confirmed point and any unpersisted observations. Re-read the actual record before retrying. Preserve intervening edits and reconcile IDs and delivery receipts before repeating any work.

## 5. Return the outcome

Use the [report template](templates/security-report.md). For a completed range give the new count first, then other transitions, reviewed revisions, record confirmation and any urgent operator action. Distinguish no changes from zero new findings. End with residual risks or missing verification. Never report a draft alert as delivered.
