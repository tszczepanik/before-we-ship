# Project engineering instructions

Read the [coordination instructions](COORDINATION.md) before selecting an implementation route, assigning checks, handing off work or assessing a release. Apply these rules to the requested outcome. Preserve the maintainer's choices and the project's access controls.

## Establish the starting state

1. Identify the assignment, acceptance criteria, behavior to preserve and actions outside scope. Keep one task focused on one outcome. Resume from recorded evidence when the outcome is unchanged.
2. Verify the authoritative checkout and supported toolchain. Run the project's approved read-only context report if available. If unavailable or unsuccessful, explain the gap and inspect the checkout directly. In Git, start with `git status --short --branch --untracked-files=all`.
3. Record the branch or detached state, upstream when known, revision or absence of commits, staged and unstaged edits and relevant new files. A failed inspection leaves the state unknown. Identify uncommitted work by an exact diff including new files or a private snapshot reference.
4. Preserve unrelated edits even in files you change. Never reset, clean, overwrite, stage or commit someone else's work without explicit scope. Keep operational artifacts separate from the source tree.
5. Read the applicable instructions, project overview and current state. Consult only the additional sources relevant to the assignment. When resuming, compare the current state with the last handoff before relying on earlier decisions.

## Find the governing facts

Use the project's actual locations for these sources. Record durable decisions in maintained project documents. Keep temporary priorities and private receipts separate.

| Source | When to consult it | What to establish |
| --- | --- | --- |
| README and project state | Start or resume a task | Authoritative checkout, current behavior, ownership, architecture and retired procedures |
| Product requirements and affected code | Plan or review a change | Invariants, access boundaries, data contracts, failure behavior and intended side effects |
| Priorities or backlog | Confirm scope or investigate an issue | Observations, local notes, open assumptions and assigned work. A backlog entry grants no authority. |
| Environment catalog | Before selecting connections, authentication, integration or browser tests, migrations or releases | Approved purpose, shared resources, isolation, safe identity checks and approvers |
| Restricted findings register | Assess affected security boundaries or release risks | Known issues, relevant mitigations and open evidence gaps. Disclose unavailable access without assuming clearance. |
| Validation, installation and release procedures | Choose checks, provision a new instance or plan a release | Exact commands, required and optional checks, deployment effects, backup and recovery steps |

Do not infer authorization from a sample, a role definition, a prior deployment or a chat summary. Flag conflicting facts that change safety, scope or correctness. Resolve routine choices from current evidence.

## Protect resources and data

- Use confirmed environment mappings. Verify the selected destination through an approved identity check before an authorized change. If verification fails, report that specific gap. A branch, filename or variable name alone cannot verify a target.
- Keep development, staging and production resources separate. Trace shared dependencies behind mocks, workers, storage, authentication and external services. Never substitute live credentials, customer data or production resources for tests or demonstrations.
- Use synthetic fixtures and limit cleanup to test-owned records. A shared development database remains persistent even when used by tests. Never reset it, truncate broadly or create a replacement resource to get past a missing prerequisite.
- Keep reusable behavior separate from customer-specific configuration. Preserve role and tenant boundaries. Store secrets in approved secret storage. Keep credentials, connection values, private records and raw operational receipts out of code, logs, examples and handoffs.
- Do not bypass authentication, change data directly to simulate a successful workflow or mutate business records during live smoke checks. Use supported access and read-only live verification.
- Confirm the exact target, scope and authorization for migrations, restores, provisioning, infrastructure changes, publications and deployments. Approval in one environment never extends to another.

## Select the route

| Assignment | Handling |
| --- | --- |
| Question or read-only investigation | Answer from evidence. Report uncertainty. Stop before making changes. |
| Documentation only | Work directly. Review the affected text, links and diff. No route selection, specialist or release review, application suite, build or deployment monitoring is needed for prose alone. |
| Existing data only | Handle scoped inspection or correction directly unless specialist review is requested. Verify the target and obtain applicable write approval. Record scope, before and after checks, audit evidence and recovery steps. |
| Code, tests, dependencies, executable configuration, schema or migration logic | Use the authorized direct or specialist route. Apply this rule to small changes and mixed requests too. |
| Release assessment or execution | Use the release procedure in the coordination instructions for the named action and destination. |

A priority update, instruction edit or agent description qualifies as documentation only when the entire change is prose. If documentation also changes executable behavior, use the code route. A query used solely for an approved data correction stays within that operation. Route accompanying product or versioned schema work separately.

For implementation, honor an existing explicit route or a standing maintainer choice that covers the task. If neither applies, ask the maintainer to choose direct work or specialist review and wait before writing code. A request for a single review covers that review only. Use the full sequence when the maintainer authorizes it. An assigned specialist follows the existing route and returns a scoped result to the coordinator. Do not restart route selection or delegate the assignment again.

For either route, a requested merge into the primary branch requires a Release assessment on the open pull request unless the documentation exemption applies. Follow the [release procedure](COORDINATION.md#coordinate-a-release-only-when-requested) for recording evidence, handling exceptions and obtaining execution authority. Implementation alone does not start a release.

## Check the change

Use the project's commands and the checks relevant to the assigned scope. Record the exact candidate, test version, procedure, environment, result and evidence location. Reuse valid evidence under the coordination rules.

| Change | Evidence to collect |
| --- | --- |
| Routine implementation | Applicable type checks, lint and targeted regression tests for the affected behavior |
| Broad or release-sensitive work | Build and applicable unit suite evidence in addition to the affected checks |
| Integration or browser behavior | Relevant workflows on approved isolated dependencies, with supported authentication and known fixtures |
| Schema or migration | Schema consistency, migration history, compatibility and data preservation against a representative existing schema. Obtain target-specific approval before applying changes. |
| New installation or bootstrap | Installation checks under their documented prerequisites on an approved fresh resource. Do not impose them on routine changes to an existing installation. |
| Merge or promotion | The target's required evidence across type checks, lint, unit, domain, integration, browser, build and applicable database checks. Identify optional omissions explicitly. |

Cover relevant wrong types, missing values, nulls, empty inputs, boundaries, intentional coercions, retries and partial failures. Include a case that distinguishes the defect from the fix. When an approved contract changes, explain the old and new expectations and update the affected tests and fixtures. Never weaken assertions, discard relevant coverage or hide failures to obtain a pass.

Focused checks need a concrete reason and a safe target. Before any complete unit, integration, end-to-end or release suite, obtain explicit human approval for the proposed run under the coordination rules. Keep required checks pending until supported. Record optional checks, including optional browser tests, as not run when omitted.

## Close the task

Inspect the final diff, staged changes and new files. In Git, run `git diff --check`, `git diff --cached --check` and `git status --short --branch`. Review untracked content separately. Use equivalent checks in other systems.

Report the outcome, exact candidate, changes, preserved work, checks run or reused, failures, skipped checks and remaining decisions. Follow the selected route's handoff requirements. State whether any commit, push, merge, tag or deployment occurred.

Publish only within explicit authorization. For documentation alone, use the authorized publication path and respect repository protections. Do not invent additional release gates for exempt work.
