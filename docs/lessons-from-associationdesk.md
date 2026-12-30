# Lessons from AssociationDesk

A financial report showed the right closing balance. An upload test passed. In both cases, the result looked reassuring until we asked what it actually proved.

I reconstructed these two reviews from the project records and regression tests. The accounting example uses fictional properties and amounts. The test counts come from the original reviews.

## Four missing entries left the closing balance intact

A board member looking at a trial balance might want to know both what residents owed at the end of the period and how much activity occurred during it. Those questions need different checks.

In our test, four fictional properties each had an opening entry of 75 **dated inside the reporting period**, a charge of 200 and a payment of 275. The closing balance for each property was zero. I could check the expected totals by hand.

| What the four properties added to receivables | Calculation | Expected |
| --- | --- | ---: |
| Debits during the period | 4 × (75 + 200) | 1,100 |
| Credits during the period | 4 × 275 | 1,100 |
| Change in the closing balance | 1,100 − 1,100 | 0 |

The report counted the opening entries toward the closing balance but excluded them from period activity. That left 800 in debits, a shortfall of 300. A test that checked the closing balance alone would have passed.

The regression test now checks both totals and the closing balance. It also compares the debit total with the underlying transaction details.

**My release decision.** I accepted earlier results for checks that still applied. The new report behavior needed its own evidence. The review covered 39 new unit tests and two new integration tests. I waived the automated end-to-end run for that release based on the local functional checks already completed. That left the full browser workflow unverified by automation on that revision.

## A passing upload test could still affect shared data

My Engineering agent reported 22 passing integration tests. The upload test used simulated file storage. My QA agent followed the calls beyond storage and found that the upload could still update a shared rate-limit counter.

QA stopped before repeating the test. I sent the change back to Engineering to isolate the counter and add a regression test.

Engineering kept the real rate-limit logic and gave it a temporary table inside a transaction. The new test retried the same upload, checked that it created only one attachment and verified that the test user had no counter in the shared table. It also checked cleanup after rollback.

QA reported 23 passing integration tests with no skips. The most useful result was the new check on the shared table. We still had no before-and-after record of the earlier run, so I couldn't say whether it had changed shared data.

## What I ask agents now

- **When a total looks right, what could it be hiding?** For a report, I want an example where a missing entry would leave the final balance unchanged.
- **Before repeating a test, where can it write?** I ask the reviewer to follow the call all the way to the data store, including retries.
- **Which results apply to this version?** I use the [Evidence Reuse skill](../adapters/codex/.agents/skills/evidence-reuse/SKILL.md) to separate earlier results from new checks. In the [release record](../templates/RELEASE_RECORD.md), I keep a waived test marked as skipped and explain why I accepted the risk.

[Back to Before We Ship](../README.md)
