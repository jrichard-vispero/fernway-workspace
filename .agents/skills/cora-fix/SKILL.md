---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: 9eb8ffef0836ad85f58d2e5e3c8e3ca1
name: cora-fix
description: Fix the accessibility (a11y) issues of the app, a page or a component with CORA's fixer agent, or have it report them only, and present its result. Name what to fix after the command, such as a page, a component or report only.
disable-model-invocation: true
argument-hint: '[pages, components or files, and what to do]'
---

# Fixing accessibility with CORA

The person invoked this skill to have CORA's fixer agent carry out their request. Their request is the text they typed with the command: in Claude Code, the `ARGUMENTS:` line at the end of this skill; in Codex, the message beside `$cora-fix`.

1. Dispatch CORA's fixer agent with a brief that stands alone, since the fixer starts in your working directory but does not see this conversation: the person's request as they wrote it; the pages, components or files it names or implies, each page by its URL or its path in the app and each file by its path relative to the working directory the fixer starts in, never an absolute path; what they decided or ruled out, such as report only or no edits; and, for a follow-up on earlier results, each issue's ID, rule, element and page, how its state was reached, and the exact proposal the person chose.
   - In Claude Code, dispatch `cora-a11y-fixer`.
   - In Codex, spawn `a11y_fixer` with the brief in its message, and with `fork_turns` set to `"none"`, or, where `spawn_agent` takes `fork_context` instead, with `fork_context` left out.

   When the request asks only what is wrong, tell the fixer to report findings without fixing them. When the person gave no text, ask it to scan the targets in the project's CORA config and fix what it finds.

   Dispatch it once. When it answers that a tool of CORA's it needs is missing, tell the person what it found, and neither resume nor dispatch it again until they change their settings. When it returns a partial result, such as after running out of turns, resume that fixer to finish rather than dispatching another; when that result names something only the person can restore, such as a missing CORA account, tell the person first. When it answers that CORA's MCP server is not connected and that dispatching it again may connect it, dispatch it again once.

2. Present its result with CORA's `cora-a11y-report` skill.

For this request, don't scan, fix or verify with CORA's tools yourself, or call `get_fix_method`: the fixer keeps those out of this conversation. Answer the person's later questions about its results with `explain_finding` or `get_fix_guidance`.

## Without the fixer

Where no CORA fixer agent is available to dispatch, carry the request out yourself with CORA's tools, and start no other agent for it: call CORA's `get_fix_method` first, follow the method it returns, and present `summarize_fixes`' result with `cora-a11y-report`. CORA's tools may be deferred until you look for them, with your tool search or, in Codex's code mode, among `ALL_TOOLS` in `exec`, so look for any of them, not only `get_fix_method`. Where `get_fix_method` is missing, tell the person that, and whether other tools of CORA's are there. A setting can hide one of CORA's tools: in Codex, an `enabled_tools` or `disabled_tools` list under CORA's server, and in Claude Code, a `permissions.deny` rule. Say that CORA's MCP server is not connected only with a connection error to show.
