// Managed by TaskPilot. Re-run `taskpilot agent configure opencode` to refresh.
export const TaskPilotOpenCodePlugin = async ({ $, directory, worktree, client }) => {
  const repo = worktree || directory || "."

  const renderContext = async () => {
    try {
      return await $`taskpilot context render --repo ${repo} --format markdown`.text()
    } catch (err) {
      const message = err && err.message ? err.message : String(err)
      return "## TaskPilot Live Repo Context\n\nTaskPilot context render failed: " + message
    }
  }

  const checkpoint = async (reason) => {
    try {
      await $`taskpilot context checkpoint --repo ${repo} --source agent-hook --reason ${reason}`.quiet()
    } catch (err) {
      if (client && client.app && client.app.log) {
        await client.app.log({
          body: {
            service: "taskpilot",
            level: "warn",
            message: "TaskPilot checkpoint failed",
            extra: { reason, error: err && err.message ? err.message : String(err) },
          },
        })
      }
    }
  }

  return {
    "experimental.chat.system.transform": async (_input, output) => {
      output.system.push(await renderContext())
    },
    event: async ({ event }) => {
      if (event.type === "session.idle") {
        await checkpoint("session_idle")
      }
    },
  }
}
