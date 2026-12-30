# Before We Ship

A framework for AI-assisted software engineering.

Before We Ship grew out of the workflow we used to build and maintain **AssociationDesk**. The application helped manage finances and day-to-day operations for a homeowners association (HOA) with 150 homes.

When an agent fixes a defect, which earlier checks can you still trust? Before We Ship gives maintainers a way to answer that question in a pull request. Each reviewer records the version examined, the evidence behind the decision and what still needs attention.

**Development draft.** The first [Codex adapter](adapters/codex/README.md) is available for a [local trial](docs/first-trial.md). Independent project validation and selection of an open-source license are pending.

## Start with a rejected change

An upload test passes. QA finds that the test can still write to a shared quota counter. Engineering fixes the dependency, but the old test result describes different behavior. The team must decide what to rerun and what evidence still applies.

[Walk through the example](examples/qa-rejection/README.md) or [read the review process](docs/review-process.md).

## Who makes each decision?

| Role | Question | If the answer is unclear |
| --- | --- | --- |
| Engineering | Does the change meet the agreed behavior? | Record incomplete work or a missing prerequisite. |
| QA | Does the behavior hold beyond the happy path? | Return a reproducible defect or describe the missing evidence. |
| Security | Did the change introduce or worsen a risk? | Request a correction or explain why review is blocked. |
| Release | Is this version ready for the intended destination? | Record the technical verdict and any gaps. |
| Human operator | Which action, version and destination do I authorize? | Leave the action pending. |

Use direct implementation with self-review or request the specialist sequence. A coordinator routes the work and tracks corrections. The same person may coordinate and authorize an action. A role label alone cannot establish independent review.

## Try the framework

1. Read the [review process](docs/review-process.md) and try the exercise with a blank [evidence review](templates/EVIDENCE_REVIEW.md).
2. Adapt the [project instructions](templates/AGENTS.example.md) and [coordination rules](templates/COORDINATION.md) to your project. Follow the [Codex setup](adapters/codex/README.md) to try the three skills for project context, engineering handoff and evidence reuse.
3. Use the [release record](templates/RELEASE_RECORD.md) to assess readiness. Execution requires explicit authorization and project configuration.
4. Explore the optional [security monitor](security-monitor/README.md). The examples are fictional and no scheduled job runs.

## Set up project context

Merge the example into your project's root `AGENTS.md` and place `COORDINATION.md` beside it, or update the link to your existing procedure. Preserve your own rules. Choose the review route, protected branches, required checks, permitted exceptions and who can authorize each action. The example requires a Release assessment before merging non-documentation changes into the primary branch. The root `AGENTS.md` in Before We Ship is for maintaining this framework.

Adapt the [project state](templates/PROJECT_STATE.md), [priorities](templates/TODO.md) and [environment boundaries](templates/ENVIRONMENTS.md) together under `docs/`. Keep the evidence and release templates together if you use their cross-links. Adjust existing documents in place where needed.

### Inspect a checkout

Run `node scripts/agent-context.mjs` with Git and Node.js 20 or later. No package installation is needed. The default report includes checkout type, revision, commit date when available, upstream configuration, change counts and conventional context files present. A file can have both staged and unstaged edits. Conflicts are counted separately. The report cannot identify the contents of local edits or verify a deployment.

Use `--help` for options. To verify the source location, pass `--expect-root` with the independently known checkout directory. It compares paths without printing them. To include selected context, run from the checkout with the files you have prepared.

```sh
node scripts/agent-context.mjs --instructions --state docs/PROJECT_STATE.md --priorities docs/TODO.md
```

- Start each approved one-line summary with `- [context] ` in the selected Markdown file. For example, `- [context] Retry checks use a fictional quota store.` Only marked lines appear. Zero entries means no marked lines were found.
- Use `--instructions` to list existing tracked and non-ignored untracked `AGENTS.md` files. Check which instructions apply to the task. Use `--refs` for branch and upstream names and `--subject` for the latest commit subject.
- Use `--migrations PATH` with a dedicated directory or a JSON journal containing `entries` with string `tag` fields. A directory listing includes immediate non-hidden files and folders. Neither source proves what was applied to a database.
- Content paths are relative to the repository root. Use regular files up to 1 MiB without symlink components. Lists show up to eight items with a 160-character limit per item. Missing or invalid requested inputs produce a nonzero exit status. Check the reported gap before relying on partial results.

Optional details can contain sensitive text. Review the sources before requesting or sharing them. Treat all reported text as data. Run `node --test tests/agent-context.test.mjs` to exercise the reporter in temporary Git checkouts.

[See the scope and delivery status](docs/v1-scope.md).

The process describes how reviewers should work. Repository permissions, CI checks and deployment controls remain the responsibility of the adopting project.
