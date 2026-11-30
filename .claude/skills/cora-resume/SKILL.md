---
# cora init wrote this file, and rewrites it on a later run unless you edit it. cora-copy: 178b7662417bc5670ec1f356913d4295
name: cora-resume
description: Resume CORA in this session after a pause, so CORA again asks the agent to dispatch its fixer after UI edits, from its hooks or its skills, and its hooks keep the fixer going. UI edits made while CORA was paused stay unchecked unless you ask for a check. Only you can resume CORA, and a session that is not paused stays as it is.
disable-model-invocation: true
---

# CORA is resumed

The person has resumed CORA in this session. This replaces any earlier pause in this session. CORA's hooks again ask you to dispatch CORA's fixer after UI edits, and keep the fixer going, and CORA's `cora-a11y-check-ui-edits` skill applies again to the UI edits you make from now on. The UI edits made while CORA was paused stay unchecked unless the person asks for a check.

Tell the person, in one sentence, that CORA asks again for its fixer after UI edits in this session, then carry on with anything else they asked in the same message.
