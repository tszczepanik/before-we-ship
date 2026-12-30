---
name: evidence-reuse
description: Decide which verification results still support a claim after a handoff, correction or target change. Identify the smallest justified recheck and any gaps without running tests.
---

# Evidence reuse

Assess the evidence behind each claim. Return a decision and a plan. Recommending a check never authorizes its execution.

## Compare the two states

1. Identify the requirement, original candidate, current candidate, relevant baseline and intended target. Include the exact diff or private snapshot for uncommitted changes. Record any changes made during review.
2. Locate the original result, who obtained it, the command or procedure, scope, observed outcome and reference. Distinguish recorded observations from plans, summaries without provenance and assumptions. Split a broad result into the specific behaviors it actually exercised.
3. Trace what could affect each observation. Compare the exercised code and callers, test version, assertions, fixtures, setup and cleanup, dependencies, configuration, schema, permissions and environment. Include retries, caches, shared state and real dependencies left behind mocks when relevant.
4. Explain equivalence or the specific difference that matters. A new commit can preserve the relevant content. An unchanged commit can run against a changed fixture or service. For a rebase or squash, compare the resulting content with the expected result on the reviewed base.

## Decide once per claim

| Decision | Evidence needed | Next step |
| --- | --- | --- |
| Reuse | A traceable observation supports the same claim under equivalent conditions. | Cite the result and why it applies. Preserve its actual outcome. Only valid passing evidence satisfies a required check. |
| Rerun | A relevant input changed, or a correction needs verification against a known failure. | Name the smallest sufficient check, the expected observation and why earlier evidence cannot answer it. |
| Gap | Provenance, an observation, safe setup or another prerequisite is missing. | State what would close the gap. For previously uncovered behavior propose a new check. Leave the claim open until evidence exists. |

Preserve the earlier status alongside the decision. Failed, skipped, unavailable, incompatible or untrusted results cannot establish a pass. Keep optional omissions visible as not run. A later success can verify a fix without proving what happened during an earlier run.

For example, an isolated receipt formatter may retain valid coverage when an upload test switches quota stores. Recheck the upload with the new store. If the earlier test never observed the shared counter, its earlier value remains unknown. A retry that was never exercised needs its own observation.

## Assign only the work that remains

- Give each proposed execution one owner and a concrete reason. A different reviewer, an unchanged content mapping or a higher test count alone provides no reason to repeat a check.
- Engineering owns implementation checks and affected regressions. QA independently judges acceptance, user-visible behavior and relevant failure paths. Security inspects changed code and trust boundaries first and requests a focused check only for a specific unresolved hypothesis or fix.
- Release assembles one evidence set per candidate and assesses applicability per destination. Identify missing or invalidated requirements without duplicating valid work. On the direct route record who actually checked the result and leave any required independent review open.
- If a prior run may have touched shared state, preserve that uncertainty. Establish safe isolation before recommending execution. Never repeat a potentially unsafe test to discover whether it was safe.
- For a proposed full unit, integration, end-to-end or release suite, give the exact commands, candidate, environment, scope and why existing evidence or focused checks are insufficient. Flag explicit human approval as pending unless it covers that run. Include remote triggers and reruns. Never split a suite into batches, list every file or use indirect commands to bypass approval.

## Return the decision record

Give the reviewer, date, compared versions and target. Use one row per claim.

| Claim | Previous result, version and reference | Relevant changes | Decision | Reason, owner and next check or missing evidence |
| --- | --- | --- | --- | --- |

Identify checks actually run versus results carried forward. Summarize remaining uncertainty and which next steps depend on it. Keep sensitive evidence in restricted storage.

Reassess affected reviews after changes to the implementation, tests, fixtures or target. Preserve prior rejections and record decisions for the revised candidate. Reusing evidence never transfers a review verdict or authorizes a release. When assessing release readiness, keep the technical assessment, human decision and observed result separate per destination. An accepted risk leaves the original outcome intact.
