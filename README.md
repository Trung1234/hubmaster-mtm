# HUB Harness — Master The Machine (MTM) 2026 Finals

Workspace for **Team HUB (HubMaster)** containing the **HUB Harness** (`team-sdlc-pack` v2.0.90) — an autonomous multi-agent SDLC runtime for Codex — along with final presentation decks, architecture diagrams, and Q&A preparation materials.

> **Core design principle:** *Model handles reasoning · Deterministic code holds deadlines & gates · Shared state lives on disk.*

---

## Repository Structure

```text
hackathon/
├── hub-team-pack/                              # Core harness source code (team-sdlc-pack v2.0.90)
│   ├── agents/                                 # 5 Codex agent role definitions (*.toml)
│   ├── bin/runtime-server.mjs                  # MCP JSON-RPC stdio server (mtm_hub)
│   ├── config/codex.toml                       # Codex runtime policy, concurrency & MCP settings
│   ├── contracts/                              # JSON schemas (progress events, agent results)
│   ├── docs/                                   # General principles & 7 stack playbooks
│   ├── notes/                                  # Maintainer playbook & match history (not installed)
│   ├── scripts/                                # Pack installer & distribution checks
│   ├── setup/                                  # Pre-match config, watchdog & token reporting
│   ├── skills/                                 # 5 role skills (SKILL.md)
│   ├── src/
│   │   ├── runtime-session.mjs                 # Control plane: Game Master I/O, timers, gates, merges, log harvest
│   │   ├── rubric.mjs                          # Grader-aligned pre-submit validator & test-integrity guards
│   │   └── tools/                              # 21 zero-dependency deterministic Node/Python tools
│   ├── test/                                   # 5 automated test suites (smoke, tools, reliability, oracle, injection)
│   ├── install.ps1                             # PowerShell installer into a TeamWorkspace
│   ├── prep.ps1                                # Pre-match environment verification & safe auto-fix
│   ├── stop-dev.ps1                            # Stop running local dev servers
│   ├── package.json                            # Pack metadata (ESM, zero runtime npm dependencies)
│   ├── team-pack-info.json                     # Team ID (HUB / HubMaster) & version
│   └── team-runtime.json                       # MTM protocol v4 runtime manifest
├── diagrams/                                   # Architecture & score charts (HTML/SVG/PNG + make-diagrams.mjs)
├── MTM_FinalPresentation_HubMaster_2026_CASAN.pptx  # Latest finals presentation deck (CASAN aligned)
├── MTM_FinalPresentation_HubMaster_2026_CASAN.pdf   # Exported PDF of the latest deck
├── MTM_FinalPresentation_HubMaster_2026.pptx/.pdf   # Earlier finals presentation deck
├── HUB-Harness-Handbook.html                   # Harness handbook
├── HUB-Harness-v13-speaker-QA.md               # Speaker script, timing & Q&A prep
├── HUB-Harness-v15-script.html                 # Updated speaker script
├── HUB-Finals-QA-Bank.html                     # Extended Q&A bank
└── HUB-Finals-Slide-Brainstorm.html            # Slide structure brainstorm
```

> **Security note:** Never commit or package local credential files (such as plaintext match login notes or `.env` files) when distributing this repository. Runtime secrets belong only in `<TeamWorkspace>/team-sdlc-pack/local-env/`.

---

## Architecture

HUB Harness is organized into three layers:

```text
┌──────────────────────────────────────────────────────────────────────┐
│ 1. AGENTS (Codex)                                                    │
│    team_orchestrator · env_builder · ticket_worker ·                 │
│    pi_responder · ticket_reviewer (spec / diff / council)            │
├──────────────────────────────────────────────────────────────────────┤
│ 2. CONTROL PLANE (MCP Server: bin/runtime-server.mjs)                │
│    src/runtime-session.mjs + src/rubric.mjs                          │
│    • Holds credentials in memory only; all Game Master I/O           │
│    • Event-driven wait_for_update, slot/RAM admission, timers        │
│    • 8 quality gates, merge & conflict guards, Mana guard, log sync  │
├──────────────────────────────────────────────────────────────────────┤
│ 3. DETERMINISTIC TOOLS (src/tools/ — plain Node.js & Python)         │
│    deliver · verify · mutate · oracle-cases · build-kb · prep-intel  │
│    worktree · devserver · shoot · logkit · company · toolchain ...   │
└──────────────────────────────────────────────────────────────────────┘
```

### Agent Roles (`hub-team-pack/agents/`)

| Agent | Skill | Responsibility |
| --- | --- | --- |
| `team_orchestrator` | `team-orchestrator` | Event-driven coordinator (`wait_for_update`), wave dispatch, integration, push/submit via `mtm_hub` MCP tools. |
| `env_builder` | `game-preparation` | Bootstraps unfamiliar repos (toolchain, deps, DB, build, baseline tests) and writes `RUNBOOK.md` & `SUSPECTS.md`. |
| `ticket_worker` | `ticket-delivery` | Solves one ticket inside an isolated git worktree (`ticket/<ID>`): fix, tests, screenshots, `submit.json`, `deliver.mjs`. |
| `pi_responder` | `incident-response` | High-speed production incident (PI) responder for investigation or hotfix tickets using shared log corpus & fast-path deliver. |
| `ticket_reviewer` | `ticket-review` | Clean-context, read-only verifier (spec analysis, diff review, independent answer recomputation, or council red-team). |

### MCP Control Plane (`bin/runtime-server.mjs` & `src/runtime-session.mjs`)

Exposed MCP tools under namespace `mcp__mtm_hub`:
- **Session & Match Feed:** `configure_session`, `login_match`, `refresh_match`, `get_backlog`, `wait_for_update`, `report_progress`
- **Execution & Integration:** `start_work`, `prepare_wave`, `begin_integrate`, `integrate_and_submit`, `submit_work`
- **Company Systems:** `company_tools_list`, `company_tool_call` (plus file-based request proxy `src/tools/company.mjs` for subagents without direct MCP credentials)

Key built-in mechanisms:
- **Deadline Timers:** Auto-manages `T-8` (mutation release), `T-7` (endgame notice), `T-5` (deadline submit / PI hold release), and `T-3` (worktree snapshot every 20s) so tickets are never missed.
- **8 Quality Gates:** Doubt gate, Review gate, `PI_INCOMPLETE`, Mutation gate (`>= 80%` kill threshold), `MERGE_BROKEN` (syntax + TypeScript check), `SOURCE_PENDING`, `REPRO_MISMATCH`, and Council gate (for high-point non-deadline tickets).
- **Test Integrity (`src/rubric.mjs`):** Validates `submit.json` against JSON Schema, attaches required MVS evidence, normalizes evidence paths, checks screenshot sidecars (`shoot.mjs`), and blocks weakened or edited existing tests (`editedTests`, `weakenedTests`).
- **Stakeholder Mana Guard & Cross-Ticket Facts:** Enforces one-point questions (`<= 350` chars), per-ticket Mana budget (`<= 40%`), away-responder detection, cheapest fact-holder first, async queue polling, and automatic cross-ticket fact propagation (`ticketFacts`).
- **Shared Log Corpus Harvesting:** Collects paged `search_logs` entries once per match into `logs-corpus.json` using parallel day-hour/field partitioning with 429/5xx backoff.
- **Resource & Credit Guard:** Dynamically sizes worker concurrency from machine RAM/CPU (`capacity()`), enforces a 4 GB free-RAM admission floor, and throttles optional spec/review agents when Codex 5-hour usage exceeds 85% (`CREDIT_TIGHT_PCT`).

### Deterministic Tools (`hub-team-pack/src/tools/`)

| Category | Tools | Purpose |
| --- | --- | --- |
| **Prep & Repo Intel** | `detect-stack.mjs`, `toolchain.mjs`, `quick-prep.mjs`, `build-kb.mjs`, `prep-intel.mjs`, `kb-query.mjs`, `semsearch.mjs`, `docs-lookup.mjs` | Bare-machine runtime bootstrap, stack detection, KB generation (`INDEX`, `RUNBOOK`, `API`, `DATA`, `HOTSPOTS`, `PLANTED`, `MOCKS`, `DOMAIN`, `RECIPES`). |
| **Isolation & Runtime** | `worktree.mjs`, `devserver.mjs`, `shoot.mjs` | Git worktree pool with `node_modules` overlay, background dev server lifecycle, Playwright screenshots with JSON sidecar metadata. |
| **Delivery & Verification** | `deliver.mjs`, `verify.mjs`, `verification-result.mjs`, `suite.mjs`, `wait-deliver.mjs` | Single-command worker finish: merge `main`, run typecheck/targeted tests, attach MVS evidence, rubric check, commit with `HUB-Deliver`/`HUB-Verified` trailers. |
| **Quality & Data** | `mutate.mjs`, `oracle-cases.mjs`, `oracle_runner.py`, `logkit.mjs`, `company.mjs` | Zero-dependency line-level mutation testing, Python reference oracle generation for migration tasks, log aggregation, and company tool proxy. |

---

## Setup & Usage

### 1. Install the Pack into a Team Workspace (Windows / PowerShell 7)

```powershell
cd hub-team-pack
pwsh -NoProfile -File .\install.ps1 -TeamWorkspace "D:\mtm\HUB"
```

### 2. Initialize Machine Config & Run Pre-Match Checks

```powershell
node setup/hub-setup.mjs init --workspace D:\mtm\HUB
pwsh -NoProfile -File .\prep.ps1 -Fix
```

`prep.ps1` validates Node.js, PowerShell, Git, Codex login & workspace trust, MTM Player, pack version, repository access, Game Master reachability, Docker Desktop, local DB containers, browser availability, free ports, and `local-env` files.

### 3. Operator Utilities (During / After a Match)

```bash
# Alert if the orchestrator is silent for 3+ minutes while active
node hub-team-pack/setup/watchdog.mjs

# Report token usage broken down by agent role from ~/.codex/sessions
node hub-team-pack/setup/token-report.mjs --since 2026-12-04T00:00:00Z
```

---

## Running Tests

All test suites run directly with Node.js (no `npm install` required):

```bash
cd hub-team-pack

# 1. Pre-submit rubric self-check
node src/rubric.mjs

# 2. MCP helper smoke tests against a mock Game Master (13 scenarios)
node test/smoke.mjs

# 3. Deterministic tools tests (KB, worktree, devserver, etc.)
node test/tools.mjs

# 4. Regression & reliability suite (match-derived failure cases)
node test/reliability.mjs

# 5. Migration oracle generator tests
node test/oracle.mjs

# 6. Prompt injection & secret canary drill
node test/injection-drill.mjs
```

---

## Diagrams & Presentation Assets

- **Latest Finals Deck:** `MTM_FinalPresentation_HubMaster_2026_CASAN.pptx` (and `.pdf`)
- **Speaker Notes & Q&A:** `HUB-Harness-v13-speaker-QA.md`, `HUB-Harness-v15-script.html`, `HUB-Finals-QA-Bank.html`
- **Diagram Generator:** `diagrams/make-diagrams.mjs` generates the architecture, improvement loop, score progression, and rule-mapping diagrams (`*.svg` / `*.png` / `*.html`) inside `diagrams/`.
