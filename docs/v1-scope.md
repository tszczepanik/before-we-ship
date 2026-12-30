# First edition

The design is platform independent. The first implementation targets Codex. Read the [review process](review-process.md) without installing an adapter.

| Area | Available in this draft | Still to verify |
| --- | --- | --- |
| Review workflow | Four role definitions and a correction cycle | Real handoffs in an independent project |
| Codex | [Manual setup](../adapters/codex/README.md) and three skills | Discovery and behavior in a new session |
| Context | A local Node.js reporter and [state template](../templates/PROJECT_STATE.md) | Use on projects with different layouts |
| Release | Assessment and execution instructions plus a [decision record](../templates/RELEASE_RECORD.md) | Project-specific controls and authorized rehearsal |
| Monitoring | [Optional policy, instructions and examples](../security-monitor/README.md) | Scheduling, notifications and integration testing |
| Evaluation | [Fictional review walkthrough](../examples/qa-rejection/README.md) | Measured comparisons with a single reviewer |

There is no hosted service, automatic enforcement, scheduler or deployment command in this draft. Operators supply their own tools and access controls.

## What a first trial should establish

Use the [first trial guide](first-trial.md) to record outcomes, including missing prerequisites and incorrect decisions.

Use an independent project with fictional inputs. Ask a maintainer to identify the scope, explain a rejection, determine which evidence survives a correction and distinguish approval from execution. Record setup difficulties, false conclusions and the total effort. Do not claim productivity or cost savings from a single example.

A future adapter should preserve those decisions and explain how its host represents each role. Compatibility is a claim to test per platform.
