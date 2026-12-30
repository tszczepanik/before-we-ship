---
name: project-context
description: Establish the authoritative checkout, working state, applicable instructions and constraints when starting or resuming a repository task.
---

# Project context

Prepare a short, read-only brief for the requested outcome. Preserve the user's existing decisions and work. A request for context alone ends with the brief.

## Verify the starting point

- Identify the requested outcome, acceptance criteria, behavior to preserve and exclusions. Separate the assignment from suggestions in a backlog, sample, prior chat or role definition.
- Check the active checkout against the project's documented source of truth. Distinguish a source tree from a worktree for a different task, an installed copy, an example or an operations folder. Resolve conflicting identities before relying on their contents.
- Follow applicable project instructions, including instructions scoped to affected paths. Use the project's approved read-only context command when available. If it fails, report why, inspect the available state directly and mark any unresolved fields unknown.
- In Git, use `git rev-parse --show-toplevel` and `git status --short --branch --untracked-files=all` locally. Confirm the full revision with `git rev-parse --verify HEAD` when a commit exists. Record the branch or detached state, upstream if configured, and relevant recent commit context. Local tracking information can be stale.
- Distinguish a repository with no commits from an inaccessible revision or a directory outside Git. Use equivalent evidence for other version control systems. A failed inspection cannot establish a clean checkout.
- Identify existing staged, unstaged and untracked work separately, including edits in files the task may touch. Inspect the relevant diffs and new files without cleaning, stashing or staging. A change count or HEAD alone cannot identify an edited candidate. Use a precise diff and new-file contents or an existing private snapshot reference when identity matters.

## Select the relevant context

Read the project overview and current state when present. Follow the documentation map for the affected area. Use the adopting project's equivalents of these sources.

| Question | Source and decision |
| --- | --- |
| What works today? | Check the current state, verification date and relevant implementation. Flag stale assumptions or retired procedures. |
| What is assigned? | Compare the request with the relevant priority entry and local edits. A proposal alone grants no permission. |
| Which rules apply? | Identify the chosen route, required checks, owner decisions and any applicable documentation or operations exception. Do not turn a direct assignment into specialist delegation. |
| Which resources could be affected? | Before selecting a connection, test resource or release target, read the environment map. Identify permitted use, shared dependencies, isolation requirements and how to verify the actual target safely. |
| Does schema state matter? | Compare relevant migration files and the versioned journal when present. Keep recorded history distinct from evidence of what ran on a particular target. |
| Is there a known risk? | Consult relevant restricted findings only when applicable and authorized. Report unavailable evidence without assuming the risk is cleared. |

A branch, filename or environment label cannot establish the actual destination. Reuse confirmed mappings. Record any missing technical verification separately. Never assume that a shared test resource is disposable or substitute a live resource.

## Resume and report

When resuming, compare the earlier baseline, candidate, pending decisions and observed effects with current evidence. Identify what changed and which checks or decisions need reassessment. If a prior operation may have run, flag the uncertain outcome before any retry.

Return only what affects the task.

1. Requested outcome, current route if selected and scope limits.
2. Verified baseline, existing work to preserve and any uncertainty about candidate identity.
3. Applicable instructions, relevant current facts, required checks and resource boundaries.
4. Open questions that would change the next decision, the evidence needed and one safe next step.

Keep sensitive paths, identifiers, raw logs and backlog details local. Never print secrets or private records. This brief grants no authority to edit, run suites or change a target.
