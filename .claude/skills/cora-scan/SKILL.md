---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: 946197a34f3e3ccb9b6f02f822187bcf
name: cora-scan
description: Scan a page of the app for accessibility (a11y) issues with CORA, with the rules the project's CORA config runs, and present what it finds. Name the page after the command, as a URL or a path, such as /checkout.
disable-model-invocation: true
argument-hint: '<URL or path>'
---

# Scanning a page with CORA

The person invoked this skill to have you scan a page with CORA and present what the scan finds. The page is the text they typed with the command: in Claude Code, the `ARGUMENTS:` line at the end of this skill; in Codex, the message beside `$cora-scan`. When they named no page, ask them which page to scan.

1. Call CORA's `scan_url` with the page as `url`, a URL or a path, which CORA resolves against the project's base URL, and with no `rules`, so the scan runs the rules the project's CORA config runs on that page. CORA's tools may be deferred until you look for them, with your tool search or, in Codex's code mode, among `ALL_TOOLS` in `exec`, so look for any of them, not only `scan_url`. Where `scan_url` is missing, tell the person that, and whether other tools of CORA's are there. A setting can hide one of CORA's tools: in Codex, an `enabled_tools` or `disabled_tools` list under CORA's server, and in Claude Code, a `permissions.deny` rule. Say that CORA's MCP server is not connected only with a connection error to show.
2. Present the scan's answer: its `summary` first, as it is, adding no verdict of your own, then each issue it lists, and the path to the run's file, which holds the rest. Where the answer reports the page as not scanned, do what the answer says, and only that.

When the person asks about an issue, answer with `explain_finding` for the issue, or `get_fix_guidance` for its rule. This command changes no file: hand a request to fix what the scan found to CORA's fixer agent, with each issue's ID, rule, element and page in its brief, as CORA's instructions say. In Codex, where you may not start an agent the person did not ask for, ask the person to run `$cora-fix` with their request instead.
