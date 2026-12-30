---
name: engineering-handoff
description: Prepare or revise an implementation handoff for a coordinator, reviewer or requester. Tie each acceptance criterion, correction and validation result to the delivered candidate.
---

# Engineering handoff

Report what the implementer delivered and what another person can verify. Use the assigned scope and actual evidence. For direct work, label self-review accurately. Preparing the handoff does not start a review, change the candidate or authorize a test run.

## Establish the candidate

Compare the starting state with the final state. In a Git checkout, inspect the relevant staged and unstaged diffs, run `git diff --check`, `git diff --cached --check` and `git status --short --branch`, and inspect new files separately. Use equivalent checks elsewhere. If working from supplied artifacts alone, state which inspections were unavailable.

Match each result to the version actually checked. Account for later edits to tests, fixtures, configuration and generated inputs. If the reviewed content cannot be identified, report the gap. Never stage, commit or publish work to simplify identification. If a required full suite lacks explicit approval for that execution, mark it pending and report the missing evidence.

## Return seven parts

1. **Outcome and acceptance.** Compare the request with the delivery. Give one row per criterion, including unmet requirements. Separate actual observations from expected results and inferences.

   | Expected behavior | Observed result | Check and environment | Evidence reference | Remaining gap |
   | --- | --- | --- | --- | --- |

2. **Version.** Give the starting and final revisions, branch or detached state and exact candidate to review. For uncommitted work identify the relevant diff, including staged changes and new files, or cite a private snapshot. Distinguish an initial checkout without commits from an unknown revision.
3. **Scope.** List implementation, test, fixture and documentation changes. Separate work already present, including unrelated edits within the same files. Flag any unexpected differences and unresolved diff checks.
4. **Decisions.** Explain material trade-offs, limitations, changed expectations and findings addressed. When an authorized requirement changed, identify the old and new expectations and why the test changed.
5. **Validation.** Record each required check once and reference it from the acceptance rows. Include the owner, command or procedure, behavior covered, version, environment, result and evidence location. Distinguish new runs, reused results with reasons and unrun checks with reasons. Preserve failures, skips and missing prerequisites. Separate confirmed pre-existing failures from suspected causes. Summarize long logs and keep private evidence restricted.
6. **Reproduction.** Give the minimum safe setup, synthetic inputs, steps, expected outcome and observable side effects. Include the most revealing negative case, such as a retry that must leave shared state unchanged. Distinguish proposed scenarios from checks actually performed. Flag unsafe dependencies before recommending a rerun.
7. **Remaining work.** Identify the next owner, open checks, decisions and approvals needed. Report staging, commits, pushes and other authorized operations actually performed. State when no commit or push occurred. Mark unknown actions as unknown.

## Update after a correction

Keep the earlier finding and rejected candidate visible. State how the issue was reproduced or why reproduction was unavailable, what changed, which regression covers it and what was observed on the revised candidate. Explain which results survive and which checks or reviews must be renewed.

On the specialist route, return the handoff through the coordinator. A QA rejection goes back to Engineering. A Security correction returns through Engineering and renewed QA before Security rechecks it. A missing prerequisite pauses the affected step. Never attribute an independent verdict to a self-review.

A passing command cannot establish behavior it did not observe. Leave unsupported criteria open. Do not ask the next reviewer to repeat valid checks solely because the owner changed.

## End with one implementation status

- `ready_for_qa` when implementation is complete, acceptance criteria have support and all required implementation checks have valid passing evidence. This describes readiness even when the direct route was chosen. It never starts QA or grants approval.
- `blocked` when a missing prerequisite, decision or authorization prevents completion. Name the blocker and what would resolve it.
- `incomplete` when implementation, investigation or required verification remains within the implementer's control. Give the next concrete step.
