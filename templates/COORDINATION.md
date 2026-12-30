# Coordination instructions

The coordinator is the person or assistant responsible for the assignment. Keep ownership of scope, sequencing and the final report. Use the authorized route. People, agents or a combination can perform the roles. A role label, skill output or progress message alone cannot establish an independent review.

## Open the assignment

- Record the outcome, acceptance criteria, behavior to preserve, exclusions, route and approver. Identify applicable project rules, checks, environment limits and actions that require separate permission.
- Establish the baseline and current candidate. Include the branch and revisions, relevant diff, uncommitted snapshot or new files, and pre-existing edits to preserve. Give reviewers access to the exact material without exposing private data.
- At each transfer pass the assignment, candidate, prior findings, decisions and evidence. Assign each missing check one owner and a reason. Ask for a verdict on a specific scope. Keep detailed logs restricted and send concise results.
- Confirm that required reviewers are available and authorized before assigning them. If one is unavailable, record the unmet requirement and continue only independent work. Never simulate the review or silently switch routes.

## Use the selected route

**Direct work.** The implementer owns the change, affected checks and self-review. Report the outcome against each criterion and any remaining gaps. Do not delegate or announce specialist stages. Keep any independent review required for the intended destination pending. A release request is separate.

**Single review.** If the maintainer requests only one reviewer, supply the baseline, candidate, criteria and evidence available for that scope. Record which other reviews were absent. Return the result without starting another role. Keep any additional reviews required by project policy pending.

**Specialist review.** The coordinator sends work to Engineering, then QA, then Security. Each role returns its own conclusion to the coordinator. Start the next stage only after the preceding decision allows it.

| Role | Assignment | Decision and next step |
| --- | --- | --- |
| Engineering | Implement the assigned change and regression coverage. Verify the implementation and prepare the handoff. | Transfer to QA only on `ready_for_qa` with a complete candidate and valid implementation evidence. Keep `incomplete` with Engineering. Resolve or report `blocked`. |
| QA | Independently check user-visible behavior, failure paths and regression coverage. Maintain authorized tests and fixtures. | Transfer that candidate to Security only on `approved`. Return `rejected` to Engineering with a reproducible defect. Pause on `blocked`. |
| Security | Review introduced or worsened risks in the diff and only the surrounding paths needed to assess them. | Close the scoped review on `no_new_findings`. Return `changes_required` to Engineering through the coordinator. Pause on `blocked`. |

A demonstrated defect warrants correction even if another check is blocked. Preserve both facts. Missing prerequisites alone do not demonstrate a defect. State the smallest step needed to unblock work. A scoped Security result cannot establish the safety of the entire application.

## Route corrections and changed candidates

For direct work, the implementer corrects and self-checks the new version. A standalone reviewer reports what needs correction and stops. Use the sequence below for the full specialist route.

1. Preserve the original finding, failed version, expected and observed behavior, impact, safe reproduction and correction criteria. Route application fixes to Engineering.
2. Engineering reproduces the issue safely or reports why it cannot, corrects the cause and adds or updates the regression. Return a revised handoff identifying the difference, affected checks and remaining uncertainty.
3. After QA rejection, obtain renewed QA approval before starting Security. After a Security correction, repeat Engineering, QA and Security in order. Security checks the original failure conditions and any risks introduced by the fix.
4. A reviewer edit to a test or fixture changes the candidate. Identify the revised state, assign affected checks and renew decisions for that state. QA can review its updated tests before issuing its verdict. If Security changes tests after QA approval, return the revised state through QA before Security concludes.
5. Do not carry an approval across a new candidate. Preserve earlier evidence where its conditions still hold. If the base, target or environment changes, reassess affected claims and decisions before continuing.

## Make progress visible

Use these markers only for work that actually occurs on the full specialist route. Add a brief explanation in the requester's language with the current scope, decision or next unmet condition. Report transfers and actual starts separately.

| Event | Marker |
| --- | --- |
| A specialist starts work | `ENG START`, `QA START`, `SECURITY START` |
| A material finding or change in progress | `ENG UPDATE`, `QA UPDATE`, `SECURITY UPDATE` |
| Implementation is ready, including after correction | `ENG Handoff to QA` |
| QA returns a defect | `QA Handoff to ENG` |
| Security sends a test or fixture edit back for renewed QA | `SECURITY Handoff to QA` |
| QA approves the identified candidate | `QA Handoff to SECURITY` |
| Security requests correction | `SECURITY Handoff to ENG` |
| A prerequisite prevents progress | `ENG BLOCKED`, `QA BLOCKED`, `SECURITY BLOCKED` |
| Security finishes successfully within scope | `SECURITY COMPLETE` |

Repeat the applicable transfers after corrections. Do not announce a downstream start while waiting for a prerequisite. For a separately requested release, use `RELEASE START`, `RELEASE UPDATE`, `RELEASE BLOCKED` and `RELEASE COMPLETE` with the actual mode and destination.

## Own and reuse evidence

Use the following practices with or without installed skills. Skills can support either route. They never supply an independent verdict.

| Practice | When | Required output |
| --- | --- | --- |
| Project Context | Start or resume work | Verified checkout, current edits, relevant rules, assumptions and next safe step |
| Engineering Handoff | Deliver an implementation or correction | Outcomes by criterion, version, files and preserved work, decisions, validation, reproduction and remaining work |
| Evidence Reuse | Transfer work, correct a finding or change a target | A decision per claim with the old result, relevant differences, reason and any next owner |

- Engineering owns implementation checks. QA chooses focused functional scenarios for unanswered questions. Security starts with code and needs a specific unresolved hypothesis or fix to justify execution. Release assembles one candidate evidence set and assesses its applicability to each destination.
- Record owner, command or procedure, test version, behavior, candidate, environment, observed result and reference. Separate actual runs from reused evidence and proposed checks. Reviewers exercise independent judgment and can reject unsupported conclusions without rerunning every command.
- Choose **reuse** when the observation is traceable and relevant code, tests, fixtures, configuration, dependencies, schema and environment remain equivalent. Explain the equivalence. A change of reviewer or a new commit with identical relevant content does not justify repeating a suite.
- Choose **rerun** when an input can affect the observation or a fix needs verification. Name the smallest sufficient check. Choose **gap** for missing provenance, unobserved behavior or unsafe setup. State what would close it. Keep prior failures visible. A later success cannot reconstruct an earlier unobserved outcome.
- Apply full-suite approval to everyone, including the coordinator, scripts and remote jobs. Before triggering a complete unit, integration, end-to-end or release suite, present exact commands, candidate, environment, scope and why existing evidence or focused checks are insufficient. Wait for explicit approval covering that execution. Implementation, review or release authorization alone is insufficient.
- Respect the scope of prior approval. Obtain approval for uncovered reruns. Never recreate a full run through batches, file lists, aliases or indirect triggers. Record required unapproved runs as pending. Continue independent work within scope.

## Coordinate a release only when requested

Keep a separate record per action and destination. Project policy sets the protected branches, required reviewers and checks, optional checks, permitted exceptions and authorized operators. Apply the same configured merge requirements to both implementation routes.

### Assessment

Default to read-only assessment. Return the proposed record without edits, comments, job triggers or publication. Report the technical verdict as `ready`, `blocked` for missing prerequisites or `rejected` for failed requirements. Preserve failed, skipped, untrusted and unavailable evidence. A task can pass QA while release validation remains blocked. Record manual checks only when performed and distinguish them from any omitted automation.

For a required pre-merge review, have Release inspect the open pull request against the current target branch. Record the request, base and head revisions, scope, applicable handoffs, checks, deployment effects, isolation, data compatibility, risks, recovery and smoke plan. Return the exact text to the coordinator. Posting belongs to a separately authorized step. Require the current Release verdict and supporting evidence on the open request before merging under that policy. Never substitute the coordinator's approval or approve retroactively.

New commits, conflict resolutions and changes to the target branch require reassessment, affected checks and renewed decisions. Keep the merge pending when a required reviewer or decision is missing. Review instructions alone cannot enforce this in the repository.

### Human decision

Record authorization as `pending`, `declined` or `granted` with the decision maker, action, version, destination and limits. Honor valid existing approval within scope. Technical readiness grants no permission to execute.

Only where policy permits, record an informed human exception for a named condition, candidate, action and destination after disclosing failed and unrun checks and residual risks. Retain the actual technical verdict. Never bypass mandatory controls, repository protections, a denied automated approval or higher-priority instructions. An exception cannot supply a missing review or extend to another operation.

### Execution and verification

- Require an explicit execution request, a configured procedure, authorized tools and human approval for the exact step. Check actual state and automatic effects immediately before acting. For merge or promotion, require `ready` or an applicable permitted exception. Keep the recorded technical outcome unchanged. Keep approvals for comments, merges, tags, migrations, infrastructure, deployments and recovery distinct.
- After an authorized merge, identify the resulting revision. Verify content equivalence after squash or rebase. Stop on unexpected differences. Follow the deployment, confirm destination and deployed version, and verify relevant behavior with safe, read-only live checks. Build success alone cannot establish deployment success.
- For promotion, verify prior environment evidence, remote ancestry, the current target map, any proposed tag, backup scope and freshness, migration order and recovery compatibility. Require approval for every destination affected by a shared trigger. Never move or overwrite an existing tag. A code rollback cannot undo data changes.
- On failure or uncertainty stop further actions. Preserve evidence and report impact and recovery options. Before any retry reconcile remote references, request state, jobs, deployments, migration history and approvals with actual results. Require separate authorization and verification for recovery.
- Report execution and verification as `not attempted`, `uncertain`, `failed` or `verified`. Keep the last confirmed step and any unresolved recovery decision visible. Never report assessment completion as a deployed release. After verification, update assigned release notes and completed backlog items only when authorized. Leave deferred work open.

## Return the final handoff

Include the route, candidate, outcome by criterion, actual participants and verdicts, corrections, checks run and reused, failures, gaps, preserved work, residual risks and next owner. Report authorized actions actually taken. For release work include the separate technical, human and execution records and supporting references per destination. These instructions do not configure CI, repository protections or access permissions.
