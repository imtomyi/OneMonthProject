# CLAUDE.md — KHUDO project context

> Auto-loaded into every Claude Code session in this directory.
> Working notes + a chronological record of decisions made with the assistant.

---

## Project at a glance

- **Course**: 경희대학교 「오픈소스 SW 개발방법 및 도구」 (Prof. Kim Kang-min, Spring 2026)
- **Student deliverables**:
  1. **KHUDO web app** — Next.js 15 + TS + Tailwind + shadcn/ui + Supabase + Docker + Vercel. Five features: 학식, 학사 일정, 과제 관리, Todo, 통합 대시보드.
  2. **15 weekly SW reports** — one new piece of software introduced and used in KHUDO each week.
- **Dev environment**: Ubuntu 24.04 LTS ARM64 on OrbStack (M4 MacBook Pro, 24 GB).
- **GitHub repo**: https://github.com/imtomyi/OneMonthProject

## Files in this repo

| File | Purpose |
|---|---|
| `project.md` | Single source of truth for weekly SW work. Contains roadmap, environment, standard 11-section template, progress checklist, and per-week sections (W1 fully written, W2–W15 stubs). |
| `routine.md` | Spec for the daily Claude Code scheduled remote agent (config, prompt, why daily, change log). |
| `CLAUDE.md` | This file. |
| `.gitignore` | `node_modules/`, `.DS_Store`, `*.log`, `.env*`. |

## Standing preferences (do not re-litigate)

- **Markdown only.** Do not generate `.docx` (or `package.json`/`node_modules` to support DOCX tooling) for KHUDO reports. Default to a markdown section.
- **Reply in English** in chat. File content the user reads (e.g. `project.md` weekly sections, the routine's generated `Week{N}_reference.md`) stays in **Korean**.
- **Daily routine is intentional.** Do not propose downgrading the scheduled agent from daily to weekly — idempotency lives in the prompt, not in the cron.
- **One file per concern.** The user prefers consolidation (e.g. roadmap + weekly notes both live in `project.md`, not split across files).

## Scheduled remote agent

**Abandoned.** The routine `trig_019RMw2Lo9dJXSprwdYZApBt` was created under another account (`Charlie (Max)`, not the user's `oodivgpt@gmail.com`) because the local Claude Code CLI was logged in under Charlie. The user opted to handle weekly report prep **manually** rather than re-create under their own account.

- Do not propose re-creating the routine unless the user explicitly asks.
- The orphan routine is still live in Charlie's account; harmless (will just fail to clone if the repo isn't pushed).
- `routine.md` is kept as a historical spec / reference for the prompt and config.

---

## Conversation log

### Session 1 — 2026-04-26

#### 1. Initial request: Week 1 report (Linux installation)

User asked for a 15-week roadmap + a Week 1 DOCX report on installing Linux (OrbStack + Ubuntu 24.04 ARM64) for the KHUDO project.

Delivered:
- `docs/ROADMAP.md` (15-week roadmap, 4 phases)
- `docs/linux-reports/Week1_Linux_Installation_Report.docx` (~18 KB, 11 sections, Korean, A4, header/footer, tables, code blocks). Generated with the `docx` npm library via a Node script. Patched `<w:left>`/`<w:right>` → `<w:start>`/`<w:end>` inside `tblBorders` blocks for OOXML strict-schema compatibility (left intact inside `tcMar` margins, where left/right is the correct schema).
- `scripts/generate-week1-report.mjs` (generator, kept for reproducibility)
- Initialized git repo, first commit.

#### 2. User pivot: "no docx, just project.md"

User: *"no need to make docx files in here. just update project.md for me so i can refer for my report. organize by week"*

Action:
- Created `project.md` at root, consolidating roadmap + Week 1 reference content (9 sections fully written) + W2–W15 stubs.
- Deleted `docs/`, `scripts/`, `package.json`, `package-lock.json`, `node_modules/`.
- Saved as a feedback memory: "no DOCX in this project."

#### 3. Routine setup (`/schedule`)

User invoked `/schedule` to set up a scheduled remote agent. Decisions made:

| Decision point | Outcome |
|---|---|
| Action | Create a new routine |
| Task | "all of the above" — outline + reminder + repo analysis + write a markdown file per week |
| Schedule | **Daily 09:00 KST** (user overrode my "weekly is enough" pushback twice; finally: *"everyday routine is neccessary"*) |
| Repo | `https://github.com/imtomyi/OneMonthProject` |
| Environment | `Default-2` (`env_01Qkj87p1vWLbvD625EnPmPk`) |
| Model | `claude-sonnet-4-6` |
| MCP connectors | None |
| Output language | Korean (file content) |
| Idempotency | Built into prompt: no commits in last 24h → no PR; dedup against same-day open PRs |

Routine is **specced but not yet created** in the cloud — pending user "create it" confirmation.

#### 4. Memory + documentation

User: *"write routine.md file for memory. everyday routine is neccessary"*

Action:
- Wrote `routine.md` (full spec, prompt verbatim, why-daily rationale, change log).
- Saved persistent memory entries:
  - `feedback_no_docx.md` — markdown only
  - `feedback_routine_daily.md` — daily routine is required
  - `project_khudo.md` — project context
  - `user_language.md` — chat in English

#### 5. This file

User: *"record our chat in this file pls"* (referring to `CLAUDE.md` opened by `/memory`).

Recorded above.

---

## Open follow-ups

- [x] ~~Create the routine~~ — done 2026-04-26 but under wrong account (Charlie). Abandoned 2026-04-27; user will handle weekly work manually.
- [ ] Push `main` to `https://github.com/imtomyi/OneMonthProject` whenever convenient (no longer time-critical since routine is abandoned).
- [ ] W2 — Node.js + nvm. Fill in `# Week 2` section of `project.md` after completing the install.
