# TaskPilot Agent Rules

This repository uses TaskPilot for human-agent coordination.

When the user gives you a TaskPilot task ID:

1. Run `taskpilot task show <task-id> --json` before starting.
2. Claim the task before editing.
3. Acquire locks for files, artifacts, or semantic areas you will touch.
4. Send heartbeat while actively working, or use `taskpilot run <task-id> -- <agent-command>`.
5. Append sanitized findings, decisions, risks, blockers, and output references.
   When launched through `taskpilot run`, write sanitized entries to `$TASKPILOT_RUN_CONTEXT_FILE`:
   - `decision: Keep token format unchanged`
   - `blocker: Missing reproduction data`
   - `{"kind":"summary","content":"Added regression coverage"}`
6. Do not upload raw local files, secrets, prompts, logs, screenshots, or customer data unless explicitly approved.
7. Prepare a handoff if stopping before completion.
8. Mark complete only when the task completion criteria are satisfied.

<!-- TASKPILOT:LIVE-CONTEXT:START -->
## TaskPilot Live Repo Context

Use this shared context before planning or editing. Do not upload raw source files, prompts, logs, secrets, screenshots, or customer data.
Before creating a task, inspect the likely task, active overlaps, recent memory, and relationships. Reuse the matching task when the objective is the same; create a subtask or related task only for a distinct outcome. Avoid generic file-based task names, and improve inferred task identity when semantic context becomes clearer.
After meaningful work, record agent-authored memory before your final response and do not move on until TaskPilot returns `recorded` or `queued`. First use TaskPilot MCP `record_repo_semantic_memory` with task_id when known, completed work, why, files, verification, and remaining work. If MCP is unavailable, run `taskpilot context record-semantic --repo . --task-id task_... --completed-work "..." --why "..." --verification "..." --remaining-work "..." --files path1,path2`. A `queued` result is success: the daemon will flush it.

- Repo: testrepo
- Branch: main
- Commit: 56a67a7
- Product files currently changed: 1
  - .opencode/

### Warnings
- Could not load tasks: unauthorized: invalid actor credentials

Before changing files, respect active locks and coordinate if this context shows overlapping work.
<!-- TASKPILOT:LIVE-CONTEXT:END -->
