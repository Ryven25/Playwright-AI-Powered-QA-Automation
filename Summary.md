# AI Powered QA Automation — Course & Project Summary

**Program**: Agentic AI Program · AI Powered QA Automation

 **Demo app**: Didaxis Studio (`DIDAXIS_`* env vars) + a TodoMVC warm-up target early on.

---

## 1. The premise

The course is not "learn Playwright." It's **"direct agents to build, and then own, a production-grade QA automation system."** Every block adds one capability by *asking an agent to build it* — a skill, a subagent, a rule, a hook, a pipeline — never by hand-writing the artifact yourself. By Block 15 the student has a repo a teammate could clone and trust, not a folder of scripts.

The throughline across all 16 blocks:

> Block 1–8: learn the craft (prompts, Playwright, Jira, API, auth, POM).
> Block 9–10: make it run without you (CI, then a failure analyzer reading the red build).
> Block 11–12: stop being the router — build the agent team and the one rule that governs all its output.
> Block 13–14: make the team autonomous — it generates tests unattended, and heals itself when the app drifts.
> Block 15: make it *trustworthy* — team-ready, governed, measured.
> Block 16: (instructor's own surprise — not scripted in the guides).

---



## 2. The four deliverables


| #   | Deliverable                          | Landed in | What it proves                                                                                                   |
| --- | ------------------------------------ | --------- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | **AI-Powered Failure Analyzer**      | Block 10  | The agent reads a red CI run (GitHub MCP), cross-references the repo, and classifies real bug vs test issue      |
| 2   | **CI/CD pipeline**                   | Block 9   | The suite runs on every push/PR with no laptop dependency; report + traces as artifacts                          |
| 3   | **Agentic Test Generation Pipeline** | Block 13  | The agent team runs **unattended** — from the Jira backlog and from crawling the app — opening one PR per ticket |
| 4   | **Self-Healing Test Suite**          | Block 14  | The suite detects locator drift, repairs the POM (never the assertion), proves green, and opens a PR             |


---



## 3. Block-by-block arc


| Block | Title                                 | Core artifact(s) added                                                                                                                                                                                                          |
| ----- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | Course intro, toolchain, demo project | Orchestration console (Cursor/Claude/Codex, Node, Playwright, Playwright MCP); two GitHub repos                                                                                                                                 |
| 2     | Jira, first prompts, GitHub workflow  | Prompt-quality habit; ticket → pasted-prompt → test; `prompt-template.md`                                                                                                                                                       |
| 3     | From test plans to running tests      | Playwright installed and run from the CLI; plan vs running test                                                                                                                                                                 |
| 4     | TodoMVC to the real app               | `dotenv` for credentials; DevTools-driven locators against Didaxis                                                                                                                                                              |
| 5     | Connecting the pipeline: Jira MCP     | Atlassian MCP connected — agent reads tickets directly, no copy-paste                                                                                                                                                           |
| 6     | Agent Skills: teach the agent once    | **Skill #1** `jira-to-gherkin` (→ `jira-ticket-analyzer`), **Skill #2** `jira-bug-reporter`                                                                                                                                     |
| 7     | API testing and the cleanup fixture   | `request` fixture; **Skill #3** `api-cleanup` (self-cleaning test data)                                                                                                                                                         |
| 8     | Auth strategy and Page Object Model   | `storageState` + setup project; **Skill #4** `pom-conventions`                                                                                                                                                                  |
| 9     | Your suite runs without you           | **Deliverable #2** — `.github/workflows/playwright.yml`; secrets in GitHub, not `.env`                                                                                                                                          |
| 10    | The agent reads the red build         | **Deliverable #1** — GitHub MCP; **Skill #5** `ci-failure-triage`                                                                                                                                                               |
| 11    | Stop being the orchestrator           | Subagents `test-writer.md`, `triage.md`, `bug-reporter.md`; first `qa-orchestrator.mdc`                                                                                                                                         |
| 12    | One good Playwright setup             | The comprehensive `playwright-conventions.mdc` (locators, mocking, a11y, assertions, anti-flake)                                                                                                                                |
| 13    | Stop pressing start                   | **Deliverable #3** — **Skill #6** `explore-and-generate`; Cursor Hooks introduced (generation gate); backlog mode; `test-generation.yml` (headless `agent -p`)                                                                  |
| 14    | Monday morning shouldn't be red       | **Deliverable #4** — **Skill #7** `self-heal`; heal-on-red routing; hook generalized to block weakened assertions; Refusals list                                                                                                |
| 15    | From working to trustworthy           | `constitution.mdc` (always-on MUST/SHOULD/WON'T) + enforcement hook; README + `.env.example`; tagging (`@smoke`…`@destructive`); value discipline; `exploratory-charter` skill; `eval-report` skill; confidence gate/governance |
| 16    | *(instructor's surprise)*             | —                                                                                                                                                                                                                               |


---



## 4. The system that gets built — full inventory



### Rules (`.cursor/rules/*.mdc`)


| Rule                         | `alwaysApply`        | Role                                                                                                   | Introduced                                                                          |
| ---------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| `constitution.mdc`           | `true`               | Always-on MUST/SHOULD/WON'T safety floor every agent inherits, + agent governance (confidence gate)    | Block 15                                                                            |
| `playwright-conventions.mdc` | scoped to `tests/**` | Locators, waiting, POM, auth, data, API, mocking, a11y, assertions, anti-flake — with ✅/❌ examples     | Block 12 (consolidated from Block 8–11 decision files)                              |
| `qa-orchestrator.mdc`        | `false` (invoked)    | Coordinator: routes a ticket or red build through triage → heal/file; Backlog mode for unattended runs | Block 11, extended Block 13 (backlog), Block 14 (heal-on-red), Block 15 (eval step) |




### Subagents (`.cursor/agents/*.md`)


| Agent          | Access                       | Role                                                 |
| -------------- | ---------------------------- | ---------------------------------------------------- |
| `test-writer`  | read/write, `model: inherit` | Turns a test plan into a conforming Playwright spec  |
| `triage`       | `readonly: true`             | Diagnoses a red CI run, classifies drift vs real bug |
| `bug-reporter` | `readonly: true`             | Files a structured Jira bug for a confirmed defect   |




### Skills (`.cursor/skills/*/SKILL.md`)


| #   | Skill                     | Triggers on                                                           | Block                       |
| --- | ------------------------- | --------------------------------------------------------------------- | --------------------------- |
| 1   | `jira-ticket-analyzer`    | A Jira ticket reference → Gherkin scenarios                           | 6                           |
| 2   | `jira-bug-reporter`       | A test failure needing investigation + a bug ticket                   | 6                           |
| 3   | `api-cleanup`             | Any test that creates persistent data                                 | 7                           |
| 4   | `pom-conventions`         | Any UI test — enforces Page Object usage                              | 8                           |
| 5   | `ci-failure-triage`       | "This build is red"                                                   | 10                          |
| 6   | `explore-and-generate`    | Ticket-less coverage discovery ("what are we not testing")            | 13                          |
| 7   | `self-heal`               | "The build is red because a locator broke"                            | 14                          |
| —   | `exploratory-charter`     | A charter/session-plan request (optional)                             | 15                          |
| —   | `eval-report`             | Session close, after a heal chain, or `eval-report.md` >14 days stale | 15                          |
| —   | `didaxis-program-deleter` | Ad-hoc test-data cleanup via the Didaxis REST API                     | utility, not block-numbered |




### Hooks (`.cursor/hooks.json` + `.cursor/hooks/`)


| Hook                    | Event / matcher                                                                  | Blocks (exit 2)                                                         |
| ----------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `guard-test-assertions` | `afterFileEdit`, `matcher: "Write"`, scoped to `tests/**` in-script              | Any edit that deletes/comments out/reduces `expect(` calls              |
| `guard-constitution`    | `afterFileEdit`, `matcher: "Write"`, scoped to `tests/**` + `pages/**` in-script | XPath, `waitForTimeout`, hardcoded secrets, `any`, tags on `describe()` |


Both are `failClosed: true` — the mechanically-checkable half of the constitution's WON'T list is a wall, not a request.

### CI/CD (`.github/workflows/`)


| Workflow              | Trigger                                                                         | Job                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `playwright.yml`      | `push` → `@sanity`, `pull_request` → `@smoke`, `workflow_dispatch` → full suite | Runs the tagged slice, uploads report + traces                                                                             |
| `test-generation.yml` | `schedule` (weekday 06:00) + `workflow_dispatch`                                | Headless `agent -p --force --trust` works the "In Progress" Jira backlog (budget 5), opens one PR per ticket, never merges |




### MCPs in use


| MCP                | Used by                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------ |
| **Playwright MCP** | Re-discovering locators (self-heal), crawling for untested flows (explore-and-generate), live exploratory sessions |
| **Atlassian MCP**  | Reading tickets/AC, querying the backlog, labeling tickets                                                         |
| **GitHub MCP**     | Pulling CI logs/artifacts (triage), opening PRs                                                                    |




### Data & value discipline


| Kind of value              | Single source of truth                                                |
| -------------------------- | --------------------------------------------------------------------- |
| Secrets, URLs              | `process.env` (`.env` locally, GitHub Secrets in CI, never committed) |
| Repeated paths/UI messages | Enums                                                                 |
| Happy-path test data       | Faker factories (`test-data/factories/`)                              |
| Curated invalid data       | Static `.ts` sets (`test-data/`)                                      |




### Tagging strategy

One tag per `test()`, never on `describe()`: `@smoke` · `@sanity` · `@regression` · `@api` · `@e2e` · `@destructive` (shared/global state, runs `--workers=1`). `npm run test:<slice>` per tag; any state-mutating test needs an `afterEach`/`afterAll` revert, tag or not.

### Reliability & governance

- `eval-report.md` — flake rate, heal success rate (0 masked regressions), generation-gate pass rate, ask-vs-guess rate. Manually measured from CI logs, PR history, and session review (Cursor has no built-in telemetry).
- **Confidence gate** (`constitution.mdc` → Agent governance) — audit-then-edit: a Proposal block (Scope/Confidence/Rationale/Unknowns) before non-trivial edits; `<5` → ask, `5–7` → proceed with explicit unknowns + approval, `≥8` → proceed. Prompt-only, not hook-enforced.
- **Generation gate** (Block 13) — green + conforming (hook-enforced) + maps-to-AC (human-reviewed at the PR).
- **Heal gate** (Block 14) — re-runs green + assertion unchanged (hook-enforced) + was-drift-not-bug (triage-gated).

---



## 5. Repository map (reference implementation)

```
.
├── .cursor/
│   ├── rules/            constitution.mdc · playwright-conventions.mdc · qa-orchestrator.mdc
│   ├── agents/           test-writer.md · triage.md · bug-reporter.md
│   ├── skills/           10 SKILL.md procedures (see table above)
│   └── hooks/            guard-test-assertions.* · guard-constitution.*
├── .github/workflows/    playwright.yml · test-generation.yml
├── pages/                Page Object classes (locators in constructor, no assertions)
├── tests/                *.spec.ts — one tag each, auth via storageState
├── test-data/            factories/ (Faker) + static invalid-value sets
├── support/              global-setup/teardown, cleanup helpers
├── eval-report.md         reliability metrics
├── README.md · .env.example
└── playwright.config.ts
```

---



## 6. Philosophy the course keeps returning to

- **Green ≠ trustworthy.** A passing test that asserts nothing, a heal that deletes an `expect(`, a suite with no numbers — all "green," none trustworthy. Every block adds a gate that closes one version of this gap.
- **Classify before you act.** Drift vs regression, real bug vs test issue — the agent must diagnose before it repairs or files. Healing a real bug is the single most dangerous failure mode in the whole system.
- **Enforcement beats exhortation.** A rule the agent can rationalize past is a wish; a hook it can't edit around is a wall. The mechanically-checkable half of every convention graduates from prose to a hook over the course.
- **A human is always the merge gate.** Every pipeline — generation, healing, backlog mode — opens a PR and stops. Nothing merges, transitions, or closes a ticket without explicit approval.
- **Ask, don't guess.** The confidence gate is the 2026-hiring-bar habit: an agent that states its confidence and asks on real unknowns is more valuable than one that ships a plausible invention.

---



## 7. Where it's headed

Block 16 is intentionally unscripted in the guides — the instructor's own capstone/surprise for students who now have: a governed constitution, an enforced hook, a tagged and measured suite, an autonomous generation-and-healing pipeline, and the eval discipline to prove all of it works.