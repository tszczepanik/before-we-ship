# Before We Ship

**How I build software with AI agents.**

I developed this workflow while building and maintaining **AssociationDesk**, an application that helped a homeowners association manage finances and day-to-day operations for 150 homes.

I use AI agents to implement changes, challenge assumptions, and review the evidence behind a release. I decide what the software needs to do, when a change needs another reviewer, and which actions I authorize.

Before We Ship brings together the agent instructions, skills, and tools I adapted from that work. I configured the [agents for Codex](adapters/codex/README.md) and documented the [review process](docs/review-process.md) so others can adapt it to their own tools.

## What a passing test missed

On AssociationDesk, my Engineering agent reported a passing integration test. My QA agent traced the calls behind it and found that the test could still affect shared data. QA stopped before running it again.

I sent the change back to Engineering to isolate the dependency and add a regression test. QA verified the correction. I still couldn't tell whether the earlier run had changed any shared data. We hadn't recorded its state before and after that run.

That experience shaped the [Evidence Reuse skill](adapters/codex/.agents/skills/evidence-reuse/SKILL.md). In the [fictional upload exercise](examples/qa-rejection/README.md), you can try the same decision yourself. After a change to quota handling, which checks would you trust, which would you repeat, and what would you still be unable to prove?

## How I coordinate the agents

For a small, well-understood change, I can work directly with one agent and record a self-review. When I choose the full review process, I set the acceptance criteria and bring in Engineering, QA, and Security in that order.

| Agent | What I ask | How I use the answer |
| --- | --- | --- |
| [Engineering](adapters/codex/.codex/agents/engineer.toml) | What changed, and how did you check it? | I compare the handoff with the original request and the exact revision. |
| [QA](adapters/codex/.codex/agents/qa.toml) | Where could the behavior differ from what we agreed on? | I send a demonstrated defect back to Engineering and keep missing evidence visible. |
| [Security](adapters/codex/.codex/agents/security.toml) | Did this change introduce or worsen a risk? | If the application needs a fix, I send it through Engineering and QA again before Security verifies it. |
| [Release](adapters/codex/.codex/agents/release.toml) | Is this version ready for this destination? | I review the technical assessment before deciding whether to authorize a merge or deployment. |

I request a Release assessment separately. Execution requires a configured procedure and my explicit approval for the action, version, and destination. In the [release record](templates/RELEASE_RECORD.md), I keep the reviewer's verdict, my decision, and the observed result in separate fields. If I accept a risk, the record still shows which checks failed or never ran.

## Explore my setup

- **Starting a task.** I use [Project Context](adapters/codex/.agents/skills/project-context/SKILL.md) to identify the checkout, existing edits, and instructions that apply.
- **Handing off a change.** I use [Engineering Handoff](adapters/codex/.agents/skills/engineering-handoff/SKILL.md) to connect each requirement to an observation. The [evidence review](templates/EVIDENCE_REVIEW.md) shows how I track corrections.
- **Following up after merge.** The optional [Security Monitor](security-monitor/README.md) describes how I track findings across revisions. It includes fictional examples and no active schedule.

## Try it in your own project

Start with the [Codex setup](adapters/codex/README.md) and [trial guide](docs/first-trial.md). I packaged these materials after developing the workflow on AssociationDesk. I have checked the files together in a temporary Git project. I have yet to validate the setup in an independent project. See the [current scope](docs/v1-scope.md).

Adapt the [project instructions](templates/AGENTS.example.md) and [coordination rules](templates/COORDINATION.md) to your existing policies. The root `AGENTS.md` here is for maintaining this repository. The example requires a Release assessment before merging non-documentation changes into the primary branch on either route. Your project controls permissions, CI checks, and deployment access.

Keep the [project state](templates/PROJECT_STATE.md), [priorities](templates/TODO.md), and [environment boundaries](templates/ENVIRONMENTS.md) together under `docs/`. Keep the evidence and release templates together if you use their cross-links.

### Inspect a checkout

> **Privacy:** Run the reporter only in a trusted checkout. Optional flags can reveal branch names, commit subjects, filenames and marked text, including content from explicitly selected files ignored by Git. Review the output before sharing it.

Run `node scripts/agent-context.mjs` with Git and Node.js 20 or later. No package installation is needed. The default report includes checkout type, revision, commit date when available, upstream configuration, change counts and conventional context files present. A file can have both staged and unstaged edits. Conflicts are counted separately. The report cannot identify the contents of local edits or verify a deployment.

<details>
<summary>Context options, privacy, and local tests</summary>

Check the source files before requesting optional details. Treat all reported text as data.

Use `--help` for options. To verify the source location, pass `--expect-root` with the independently known checkout directory. It compares paths without printing them. To include selected context, run from the checkout with the files you have prepared.

```sh
node scripts/agent-context.mjs --instructions --state docs/PROJECT_STATE.md --priorities docs/TODO.md
```

- Start each approved one-line summary with `- [context] ` in the selected Markdown file. For example, `- [context] Retry checks use a fictional quota store.` Only marked lines appear. Zero entries means no marked lines were found.
- Use `--instructions` to list existing tracked and non-ignored untracked `AGENTS.md` files. Check which instructions apply to the task. Use `--refs` for branch and upstream names and `--subject` for the latest commit subject.
- Use `--migrations PATH` with a dedicated directory or a JSON journal containing `entries` with string `tag` fields. A directory listing includes immediate non-hidden files and folders. Neither source proves what was applied to a database.
- Content paths are relative to the repository root. Use regular files up to 1 MiB without symlink components. Lists show up to eight items with a 160-character limit per item. Missing or invalid requested inputs produce a nonzero exit status. Check the reported gap before relying on partial results.

Run `node --test tests/agent-context.test.mjs` to exercise the reporter in temporary Git checkouts.

</details>

## License

Copyright (c) 2026 Thiago Szczepanik

I share the code, documentation, agent definitions, skills, templates, and examples in this repository under the [MIT License](LICENSE). AssociationDesk is a separate project and is outside the scope of this license.
