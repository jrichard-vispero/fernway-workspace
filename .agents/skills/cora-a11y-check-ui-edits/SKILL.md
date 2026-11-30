---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: 64de7cf95abdcf434a8596bf89691c0a
name: cora-a11y-check-ui-edits
description: "Use whenever a request has you create or change a web app's UI, such as pages, components, forms, layouts, templates, styles or markup, in a project that uses CORA: once the changes are done, it checks them for accessibility (a11y) by dispatching CORA's fixer agent. Not for CORA's fixer, and not while the person has paused CORA. The fixer agent is cora-a11y-fixer in Claude Code, and a11y_fixer in Codex."
user-invocable: false
---

# Checking UI edits with CORA

Where CORA's hooks run, they ask you to dispatch CORA's fixer after UI edits. This skill asks the same where they do not, such as with hooks turned off. You cannot tell whether they run, so follow it either way: one dispatch covers a set of edits.

## When to do nothing

- You are CORA's fixer: you check your own edits.
- The person paused CORA in this session, with `/cora-pause` in Claude Code or `$cora-pause` in Codex, and has not resumed it since, with `/cora-resume` or `$cora-resume`. A request of theirs for a fix still goes to the fixer, and one for a scan you carry out with CORA's tools.
- You made the edits while CORA was paused: they stay unchecked once the person resumes it, unless they ask for a check.
- The app whose files you edited does not use CORA: neither its `package.json` nor its workspace root's lists `@vispero/cora`.
- The fixer already has these edits: you dispatched it after making them. A CORA hook that asks you to dispatch it for the same edits asks for this same dispatch, so make it once. Edits you make after a dispatch need checking too: while the fixer still runs, they go to it, as [While the fixer runs](#while-the-fixer-runs) says, or, once its result has arrived, dispatch it again.

## Dispatch the fixer

Once you have made the UI edits the request needs, and before you finish your turn:

1. Dispatch CORA's fixer agent once for all of them, with a brief that stands alone, since the fixer starts in your working directory but does not see this conversation: anything the person asked about accessibility, quoted as they wrote it; the UI files you changed, each by its path relative to the working directory the fixer starts in, never an absolute path, named apart from the request as files you changed, which only say where to scan; the pages or states that show them, each by its URL or its path in the app; and anything the person ruled out, such as no edits. Ask it to scan the pages that render the files for accessibility issues and fix what it finds.
   - In Claude Code, dispatch `cora-a11y-fixer`.
   - In Codex, spawn `a11y_fixer` with the brief in its message, and with `fork_turns` set to `"none"`, or, where `spawn_agent` takes `fork_context` instead, with `fork_context` left out.
2. If you can wait for its result before you finish your turn, do. Otherwise end your turn: its result arrives later. When it arrives, present it with CORA's `cora-a11y-report` skill, as its answer asks.

For these edits, don't scan the pages, fix or verify with CORA's tools yourself, or call `get_fix_method`: the fixer keeps those out of this conversation. Answer the person's later questions about its results with `explain_finding` or `get_fix_guidance`.

## While the fixer runs

Where it runs in the background, as in Claude Code by default and in Codex, your turn can end before its result arrives, and the person's next request can start while it still works. Its scans and verdicts describe the files as they were when it checked them, so until its result arrives:

- Edit the files you handed it only as the person's requests need, not for changes of your own, and don't dispatch another fixer for them.
- After each such edit, and after an edit of other UI files the pages it scans render, send the fixer a message that starts `UI files changed outside you:` and names the files you changed: in Claude Code with `SendMessage`, in Codex with `followup_task`, or `send_input` where Codex offers that instead. CORA's hooks may pass the same files to it; a repeat is harmless.
- Once its result has arrived, edits you make after it need a dispatch of their own, as above.

## When you cannot dispatch the fixer

- If you are a subagent with no tool to dispatch agents, call none of CORA's tools: end your answer by naming the UI files you changed, so the agent that dispatched you has the fixer check them.
- If you are the main agent and have no CORA fixer to dispatch, check the pages that render the files yourself with CORA's tools, and start no other agent for it: scan them, fix what the scans find and verify each fix, by the method CORA's `get_fix_method` returns, then present `summarize_fixes`' results with `cora-a11y-report`. CORA's tools may be deferred until you look for them, with your tool search or, in Codex's code mode, among `ALL_TOOLS` in `exec`, so look for any of them, not only `get_fix_method`. Where `get_fix_method` is missing, tell the person that CORA did not check the edits, since `get_fix_method` is missing, and whether other tools of CORA's are there. A setting can hide one of CORA's tools: in Codex, an `enabled_tools` or `disabled_tools` list under CORA's server, and in Claude Code, a `permissions.deny` rule. Say that CORA's MCP server is not connected only with a connection error to show.
