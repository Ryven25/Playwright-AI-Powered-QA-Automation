---
name: exploratory-charter
description: Turns a feature and a risk into a lightweight exploratory-testing charter and findings template. Use when planning or recording exploratory testing; the tester supplies the thinking and observations.
---

# Exploratory Charter

Keep the structure small. This skill captures a tester's intent; it does not invent risks, findings, or conclusions.

## Input

Ask for or use the supplied **feature** and **risk**. If either is missing, leave a clear prompt for the tester rather than guessing.

## Charter

Produce this before exploration:

```markdown
## Exploratory charter
- **Feature:** <feature or workflow under exploration>
- **Risk:** <what could go wrong and why it matters>
- **Mission:** <one sentence connecting the feature to the risk>
- **Scope / boundaries:** <what is in and out>
- **Questions to explore:** <tester-authored questions or hypotheses>
- **Approach:** <areas, states, data, and variations the tester chooses to probe>
- **Timebox:** <duration>
- **Setup / notes:** <environment, account, starting state, constraints>
```

Do not turn the mission into scripted steps or prescribe test cases unless asked. Keep questions and approach grounded in the tester's feature/risk context.

## Findings template

Use one entry per observation; distinguish a confirmed defect from a question or idea:

```markdown
## Findings

### F-01 — <short observation>
- **Type:** defect | question | risk note | idea
- **Evidence:** <observed behavior, data, and relevant screenshot/trace/log reference>
- **Reproduction / context:** <state and concise actions, if useful>
- **Impact:** <who or what is affected; severity is a human judgment>
- **Status / follow-up:** <open, needs confirmation, ticket/link, or dismissed with reason>
```

If there are no findings, write that explicitly and include what was explored and any meaningful coverage limits. Never manufacture a pass/fail conclusion from an empty findings list.