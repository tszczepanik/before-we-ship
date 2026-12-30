# Codex adapter

Use these files in a separate test project first. This adapter is intentionally nested so opening the framework repository at its root does not install the example roles and skills there.

## Install by inspection

1. Review the [process](../../docs/review-process.md) and identify who can authorize an action in the receiving project.
2. Compare this directory's `.codex/agents/` with the project's `.codex/agents/`. Copy the four TOML files into the receiving project's `.codex/agents/` directory after resolving name conflicts.
3. Copy each directory from `.agents/skills/` here into the project's `.agents/skills/`. Keep the directory and its `SKILL.md` together. Inspect existing names first.
4. Merge the [project instruction example](../../templates/AGENTS.example.md) into the receiving project's root `AGENTS.md`. Place the [coordination instructions](../../templates/COORDINATION.md) beside it as `COORDINATION.md` or adjust the link. Preserve existing policies and resolve any conflicts before use. Check for `AGENTS.override.md` and instructions in the working directory and its ancestors. Leave this framework's own root instructions here.
5. Optionally copy [the context reporter](../../scripts/agent-context.mjs) to `scripts/agent-context.mjs`.

   > **Privacy:** Run the reporter only in a trusted checkout. Optional flags can reveal branch names, commit subjects, filenames and marked text, including content from explicitly selected files ignored by Git. Review the output before sharing it.

   Run `node scripts/agent-context.mjs` from the receiving Git checkout. It uses Git and Node.js built-ins. Review the [context options](../../README.md#inspect-a-checkout) before including branch names, commit subjects, instructions, marked summaries or migration entries. The default report cannot identify an uncommitted snapshot by itself.
6. For a trial using blank records, copy the [project state](../../templates/PROJECT_STATE.md), [priorities](../../templates/TODO.md), [environment catalog](../../templates/ENVIRONMENTS.md), [evidence review](../../templates/EVIDENCE_REVIEW.md) and [release record](../../templates/RELEASE_RECORD.md) into `docs/` together. Merge only the fields needed if the project already keeps these records.

Set the project's actual context sources, commands, review route, environment boundaries and merge requirements. The example calls for Release review before a non-documentation merge into the primary branch. Keep execution disabled for the rehearsal.

The coordinator uses `engineer`, `qa`, `security` and `release` only for authorized assignments. The skills `$project-context`, `$engineering-handoff` and `$evidence-reuse` support both routes. No separate coordinator agent is required.

Keep a list of added files for removal. Preserve preexisting instructions, role files and skills when uninstalling.

## First session

Open the receiving project in a fresh Codex session. Check that the expected agents and skills are available before claiming a role was used. Resolve a missing or duplicate definition before depending on it. No provider or deployment account is necessary for this rehearsal.

Use the [first trial](../../docs/first-trial.md) to record observed results. For the prompts below, supply the [fictional upload exercise](../../examples/qa-rejection/README.md) in chat. Give only the assignment and A for the second prompt. For the third, add the QA decision and B up to the second pause. Leave the answer table and outcomes out until the reviewer has decided.

- `Use $project-context to summarize this checkout without changing anything.`
- `Use $engineering-handoff to prepare a handoff for candidate A. Flag what has not been checked.`
- `Use $evidence-reuse to compare candidates A and B. Recommend checks without running them.`

To exercise specialist review, explicitly request the relevant role in a project that permits delegation. If it is unavailable, record the gap. A skill producing a summary is not an independent reviewer.

## Host boundaries

The files define instructions. The parent session controls actual tools and permissions. The context reporter lists `AGENTS.md` paths on request. It cannot establish which instructions or overrides the host loaded. For Release, start in assessment mode. A release procedure must come from the receiving project. Keep execution disabled unless a target-specific procedure, access and explicit approval are in place.

See the official Codex guides for [custom agents](https://learn.chatgpt.com/docs/agent-configuration/subagents), [skills](https://learn.chatgpt.com/docs/build-skills) and [project instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
