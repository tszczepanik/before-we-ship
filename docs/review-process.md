# Reviewing a change

Choose direct implementation or the full specialist sequence for a change. A separately requested review covers only its assigned scope. Record which route was used so that a direct change never appears to have received independent review.

See the [architecture](architecture.md) for the two routes. The [coordination instructions](../templates/COORDINATION.md) define handoffs, verdicts and approval rules.

## 1. Agree on the task

The maintainer identifies the requested outcome, a failure that must be prevented, affected systems and actions outside the assignment. Record the starting revision and any edits that already exist. A backlog item provides context only.

## 2. Record the evidence

The implementer supplies a candidate, a description of the change and results for the relevant checks. An uncommitted candidate needs a snapshot or a description of the exact diff in addition to the last commit.

For each result record the behavior checked, candidate, test version, relevant environment, observed result and evidence location. Keep credentials and private records out of the handoff.

## 3. Challenge the result

**Direct route.** The implementer checks the result against the acceptance criteria, records any remaining gaps and proceeds to step 4. Label this as self-review. If project policy requires independent review for the intended destination, keep that requirement open.

**Specialist route.** Engineering hands the candidate to QA through the coordinator only at `ready_for_qa`. Keep unfinished work with Engineering. A missing prerequisite blocks the affected step.

QA starts from the agreed behavior. It can add a missing regression test. If a test or fixture changes, identify the revised candidate, check the affected behavior and issue the verdict for that revision. Route application defects to Engineering.

After QA accepts the candidate, Security follows the changed behavior across relevant trust boundaries. Its conclusion covers introduced or worsened risks within that scope.

If Security changes only a test or fixture, return that revision to QA before Security concludes. If the change requires an application correction, restart with Engineering. Preserve the earlier verdicts and their candidate identities.

## 4. Decide what still applies

| Situation | Action |
| --- | --- |
| Checked behavior and all relevant inputs are unchanged | Reference the earlier result and explain why it applies. |
| A dependency, fixture, configuration or implementation changed in a relevant way | Recommend the smallest sufficient recheck. Obtain any required authorization and verify isolation before running it. |
| Evidence is missing or cannot be matched to the candidate | Mark the gap. Obtain new evidence if required. |
| An optional check was omitted | Record it as not run. |
| A reviewer previously approved a different revision | Reassess affected scope and record a decision for the current candidate. |

The reviewer decides whether the evidence supports the claim. A new reviewer can ask a new question without repeating every previous command.

## 5. Separate release review from execution

Stop after task review unless release work is requested. The [sample project policy](../templates/AGENTS.example.md#select-the-route) requires a Release assessment before merging non-documentation changes into the primary branch on either route. Start with a read-only assessment. The reviewer identifies the target, checks candidate identity, records outstanding risks and describes verification and recovery. A technical verdict does not grant permission to merge, migrate or deploy.

Execution mode requires an explicit execution request, a configured procedure, authorized tools and human authorization for the exact action, candidate and destination. A staging decision does not cover production. If a project permits exceptions, preserve both the technical result and the operator's decision. Neither can override external access controls.

After an authorized action, verify the observed destination and version. If interrupted, compare the recorded state with the actual state before retrying.

[Return to the overview](../README.md)
