# Playwright AI-Powered QA Automation

Playwright end-to-end tests for Didaxis Studio, with Cursor agent skills and GitHub Actions support.

## Run tests

### Requirements

- Node.js 22 or later and npm
- Chromium (install it with Playwright below)
- Valid Didaxis test-environment credentials and API token

### Install and configure

```bash
git clone https://github.com/Ryven25/Playwright-AI-Powered-QA-Automation.git
cd Playwright-AI-Powered-QA-Automation
npm ci
npx playwright install chromium
```

Copy `.env.example` to `.env` and replace the placeholders with credentials for your authorized Didaxis test environment:

```bash
cp .env.example .env
```

PowerShell equivalent:

```powershell
Copy-Item .env.example .env
```

The following variables are required to run the authenticated Playwright suite:

- `DIDAXIS_URL` — base URL for the test environment
- `DIDAXIS_EMAIL` — test account email
- `DIDAXIS_PASSWORD` — test account password
- `DIDAXIS_API_TOKEN` — API bearer token used by test setup and cleanup

Optional permission-probe account variables are `DIDAXIS_ALT_EMAIL` and `DIDAXIS_ALT_PASSWORD`. They are not required for the regular suite.

Never commit `.env` or put real credentials in `.env.example`.

### Run the full suite

```bash
$env:PLAYWRIGHT_JSON_OUTPUT_NAME="test-results/summary.json"; npx playwright test --reporter=dot,json
```

In a POSIX shell:

```bash
PLAYWRIGHT_JSON_OUTPUT_NAME=test-results/summary.json npx playwright test --reporter=dot,json
```

### Run a tagged slice

For example, run tests tagged `@smoke`:

```bash
npx playwright test --grep "@smoke"
```

## Agent / CI setup

These values are **not needed for `npx playwright test` alone**. They are used by the headless agent in `.github/workflows/test-generation.yml` and related integrations:

- `CURSOR_API_KEY` — Cursor CLI key for the headless test-generation agent
- `ATLASSIAN_API_TOKEN` — Jira/Atlassian API token
- `ATLASSIAN_BASE_URL` — Atlassian site URL
- `ATLASSIAN_EMAIL` — Atlassian account email

For GitHub Actions, configure the required values as repository or environment secrets (the workflow uses the `dev1` environment). Configure MCP server tokens in Cursor settings; they are not supplied by this `.env.example`.

## Cursor agents and skills

The `.cursor/` directory contains project rules, hooks, agents, and skills. Open the repository in Cursor to load its project instructions. Review `.cursor/hooks.json` and enable project hooks in Cursor if prompted. Skills under `.cursor/skills/` describe task-specific workflows; invoke them through the matching Cursor agent or skill command. MCP integrations and their credentials are configured in Cursor settings.