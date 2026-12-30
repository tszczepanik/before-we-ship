# Architecture

Before We Ship helps a maintainer answer three questions about a change. What behavior did we check? Which results still apply to this version? Who authorized the next action?

## What belongs where

| Component | Responsibility | Boundary |
| --- | --- | --- |
| [Review process](review-process.md) | Defines the decisions, who makes them and how to return a failed change. | Works with people, agents or a combination. |
| [Records](../templates/EVIDENCE_REVIEW.md) | Connect a claim to the version, check, result and relevant conditions. | The adopting project decides where to store records and who can read them. |
| [Codex adapter](../adapters/codex/README.md) | Expresses four roles as agent instructions and three recurring tasks as skills. | The host controls permissions and tool access. |
| [Local context reporter](../scripts/agent-context.mjs) | Summarizes Git state and available context files. [Optional inputs](../README.md#inspect-a-checkout) add selected local facts, priorities, instruction paths and migration entries. | It cannot identify uncommitted content or verify a deployment. |
| [Security monitor](../security-monitor/README.md) | Describes a separate periodic review of changes already merged. | The draft supplies instructions and examples. Scheduling and alert delivery belong to the adopter. |

The coordinator is a responsibility of the person or assistant managing the task. It routes work, preserves prior decisions and reports which reviewers actually participated. It does not require a fifth agent.

## How a change moves through review

The maintainer chooses a route. Both routes produce a record of what happened. Implementation ends at the task record. A requested merge can require a separate release assessment on either route.

```mermaid
flowchart TD
    scope[Agree on scope and acceptance criteria] --> route{Review route}
    route -->|Direct| direct[Implement and self-check]
    route -->|Specialists| eng[Engineering]
    eng -->|Ready| qa[QA]
    qa -->|Defect| eng
    qa -->|Accepted| sec[Security]
    sec -->|Correction required| eng
    sec -->|Test or fixture edit only| qa
    sec -->|No new findings in scope| record[Record evidence and gaps]
    direct --> record
    record -->|Release work requested| assess[Read-only assessment per action and target]
```

When a prerequisite is missing, pause the affected step and record what would unblock it. If a required reviewer is unavailable, leave the review pending. A direct check cannot stand in for an independent verdict.

## What travels between roles

The coordinator passes the original acceptance criteria, the candidate under review, the relevant changes and the supporting results. A candidate is a specific version of the work. If it includes uncommitted edits, preserve an identifiable snapshot of those edits.

- **Project Context** identifies the starting state, relevant instructions and unresolved assumptions.
- **Engineering Handoff** ties each requirement to an observation and highlights what still needs review.
- **Evidence Reuse** compares the old and new conditions for each claim. A result may stay valid even when a reviewer needs to issue a fresh decision.

The [upload example](../examples/qa-rejection/README.md) shows why a receipt formatting check can survive a correction that invalidates the upload test.

## Where execution begins

A [release record](../templates/RELEASE_RECORD.md) keeps three facts separate.

| Question | Example for a fictional staging target |
| --- | --- |
| Is the candidate technically ready? | Ready for staging after the required checks passed. |
| Has the operator authorized the action? | Pending. The operator requested an assessment only. |
| What happened on the target? | No deployment attempted. |

Execution requires an explicit request, a configured procedure, authorized tools and human approval for the action, version and destination. Before proceeding, verify that the assessed version and actual target still match the request. If either changed, reassess the affected decision. If a previous attempt has an uncertain outcome, inspect the target before considering a retry.

## Adding another platform

An adapter can change file formats and how a reviewer is invoked. It should preserve the same decision points. Test it with a rejected change, a corrected candidate, an unavailable reviewer and a ready candidate with no authorization. Record which outcomes the host enforces and which rely on instructions.
