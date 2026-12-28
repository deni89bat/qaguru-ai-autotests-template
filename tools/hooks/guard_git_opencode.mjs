// Same policy as guard_git.py: dry-run is blocked too.
// This detects command text, not every possible shell alias or script.
const ARGUMENT = String.raw`(?:"[^"]*"|'[^']*'|[^\s"'])+`
const GIT_WRITE = new RegExp(
  "(?:^|[;&|(`\\s])" +
  String.raw`(?:git(?:\.exe)?|["'](?:[^"'\r\n]*[\\/])?git(?:\.exe)?["'])` +
  String.raw`(?:\s+-[Cc]\s+${ARGUMENT}|\s+--?[\w-]+(?:=${ARGUMENT})?)*` +
  String.raw`\s+(commit|push)(?![\w-])`,
  "i",
)

export function assertGitCommandAllowed(command, allowGitWrite = false) {
  const match = GIT_WRITE.exec(command)
  if (!match || allowGitWrite) return
  throw new Error(
    `BLOCKED: git ${match[1]} запрещен правилами проекта (AGENTS.md). ` +
    "Выполните команду самостоятельно. Разрешение задает человек через " +
    "ALLOW_GIT_WRITE=1 в окружении процесса OpenCode, не внутри команды. " +
    "Хук: .opencode/plugins/guard-git/index.js",
  )
}

export async function setupGitGuard(ctx) {
  // Capture the server's environment, not event.env or assignments in a command.
  const allowGitWrite = process.env.ALLOW_GIT_WRITE === "1"
  await ctx.shell.hook("create.before", (event) => {
    assertGitCommandAllowed(event.command, allowGitWrite)
  })
  await ctx.tool.hook("execute.before", (event) => {
    if (event.tool !== "shell" && event.tool !== "bash") return
    if (typeof event.input?.command !== "string") return
    assertGitCommandAllowed(event.input.command, allowGitWrite)
  })
}
