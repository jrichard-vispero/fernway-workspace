---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: ee5a930f47572253fa35ea198fa4a2eb
name: cora-pause
description: Pause CORA in this session until you resume it, so CORA stops asking the agent to dispatch its fixer after UI edits, from its hooks or its skills, and its hooks stop keeping the fixer going. Its hooks still flag edits of CORA's baseline, its config, your user config, comments that turn accessibility checks off or down, and entries of ESLint's bulk suppressions that do. Only you can pause CORA. Resume it with CORA's resume skill; a new session starts unpaused.
disable-model-invocation: true
---

# CORA is paused

The person has paused CORA in this session, until they resume it. This replaces any earlier resume in this session. CORA's hooks no longer ask you to dispatch CORA's fixer after UI edits, and no longer keep the fixer going. Don't dispatch it after UI edits on your own either, as CORA's `cora-a11y-check-ui-edits` skill would have you.

Tell the person, in one sentence, that CORA is paused for this session, then carry on with anything else they asked in the same message.

What stays:

- CORA's guards still flag edits of its baseline, its config, the person's user config, comments that turn accessibility checks off or down, and entries of ESLint's bulk suppressions (`eslint-suppressions.json`) that do.
- The person can still ask for a CORA scan or ask about its results, which you answer with CORA's tools, or for a fix, which you hand to CORA's fixer.
