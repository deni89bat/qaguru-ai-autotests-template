import { Plugin } from "@opencode/plugin"
import { setupGitGuard } from "../../../tools/hooks/guard_git_opencode.mjs"

export default Plugin.define({
  id: "bookshelf.guard-git",
  setup: setupGitGuard,
})
