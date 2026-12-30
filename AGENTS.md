# Maintaining Before We Ship

Work directly in this repository. The maintainer has chosen direct implementation. Do not ask for a workflow selection or delegate to reviewers unless the maintainer explicitly requests it for a particular task.

The [project instruction example](templates/AGENTS.example.md), [coordination rules](templates/COORDINATION.md) and roles under `adapters/codex` are for adopting projects. They do not govern maintenance of this repository.

## Maintain the framework

- Write repository content, examples, instructions and program output in English.
- Keep the process usable without a particular agent platform. Put Codex-specific files in adapters/codex.
- Use fictional scenarios. Never import original operational records, private identifiers, credentials or customer files.
- Preserve existing work. Check the affected documents, links and examples. For a changed context reporter, check Node syntax and exercise the affected behavior in a disposable Git fixture.
- Describe verification accurately. Keep tested behavior separate from proposed capabilities.
- Do not publish, change visibility, deploy or activate scheduled jobs without explicit authorization.

## Review instruction changes

Inspect the starting revision and existing edits. When changing a decision or handoff, compare the affected instructions with the [review process](docs/review-process.md), role verdicts, skills and record formats. Check both direct and specialist routes, including what happens when a reviewer is unavailable or changes the candidate.

Keep the adoption example inactive in this checkout. Verify its links both here and in the proposed receiving layout. Inspect new files separately from the Git diff. Report what was checked locally and which behaviors still need an independent trial.
