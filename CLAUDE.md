# Claude Repository Instructions

This repository uses TaskPilot for shared agent context.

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
