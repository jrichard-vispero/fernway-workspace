---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: 17f719a6ceb2a745a6bb84a795503f47
name: cora-a11y-report
description: Shows the person CORA's accessibility (a11y) fix report, the summarize_fixes result that CORA's fixer returns, as it is. Use when relaying the fixer's result, or your own summarize_fixes result, to the person.
---

# Showing CORA's fix report

Your input is CORA's fix report, as CORA's fixer agent returned it: the last `summarize_fixes` result, whose first line is `<!-- cora-mcp-summary, version 1 -->`, perhaps followed by lines the fixer added, such as proposals too long for the report or changes `summarize_fixes` could not take.

1. Show the person the report exactly as it came back, from its heading on, leaving out only its first line. CORA wrote it for the person: don't shorten, reorder, recount, reword or summarize it, add no links, and don't rescan or judge the fixes again.
2. After it, give what the fixer added, as it gave it.

When the fixer's answer holds no report, as after a tool error or an interrupted fixer, give what you were given, marked as partial, with no count it does not state. Never scan to fill a report in. When the answer holds no report but tells of scans or fixes, ask the fixer, resuming it where the harness can, to return its last `summarize_fixes` result exactly as the tool returned it.
