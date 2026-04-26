# KHUDO — Scheduled Remote Agent (Routine)

> ⚠ **STATUS: ABANDONED (2026-04-27).** The created routine `trig_019RMw2Lo9dJXSprwdYZApBt`
> was filed under another account (`Charlie (Max)`) because the Claude Code CLI on this
> machine was logged in under Charlie, not the user. Rather than re-create under the
> correct account, the user opted to handle weekly report prep manually.
>
> This file is retained as a historical spec — useful if the user later wants to
> resurrect the routine under their own account.

---

## Why daily (not weekly)

The course assignment is weekly, but the routine runs **daily** because:

1. The student wants a low-friction daily **nudge** to keep KHUDO progress visible.
2. Repo activity (commits, new files) accumulates on weekdays — a daily summary catches small changes that would be forgotten by Sunday.
3. Idempotency rules in the prompt (no commits in last 24h → no PR) prevent noise; daily runs cost nothing on quiet days.
4. **Decision**: daily is a hard requirement. Do not propose downgrading to weekly.

---

## Routine configuration

| Field | Value |
|---|---|
| Name | `KHUDO weekly report assistant` |
| Schedule (local) | Every day 09:00 KST |
| Schedule (cron, UTC) | `0 0 * * *` |
| Environment | Default-2 (`env_01Qkj87p1vWLbvD625EnPmPk`) |
| Model | `claude-sonnet-4-6` |
| Repo | `https://github.com/imtomyi/OneMonthProject` |
| Allowed tools | `Bash`, `Read`, `Write`, `Edit`, `Glob`, `Grep` |
| MCP connectors | (none) |
| Enabled | `true` |
| Output language | Korean (file content) |
| Manage routines | https://claude.ai/code/routines |
| Trigger ID | `trig_019RMw2Lo9dJXSprwdYZApBt` |
| Direct link | https://claude.ai/code/routines/trig_019RMw2Lo9dJXSprwdYZApBt |
| First run | 2026-04-27 09:01 KST |

---

## Prompt (verbatim)

```
You are the weekly-report assistant for the KHUDO project — a Kyung Hee University
course project for "Open Source SW Development Methods and Tools"
(Prof. Kim Kang-min, Spring 2026). The student introduces one new piece of
software each week for 15 weeks and writes a report for each.

Tasks for THIS run:

1. Determine current week
   - Read project.md at repo root.
   - In the progress checklist, find the first unchecked (`- [ ]`) item.
     That week number is N (the "current week").

2. Summarize repo activity
   - List commits from the last 7 days (author / date / short message).
   - Identify any new files under docs/, src/, or root that look relevant
     to this week's SW.
   - Identify which of the 11 standard report sections are still unwritten
     for week N.

3. Update the weekly reference file
   - Path: docs/weekly-refs/Week{N}_reference.md
   - If it exists: update ONLY the trailing "## Repo activity (auto)" section.
     Never overwrite human-written sections.
   - If it does not exist: create it from the 11-section template in project.md,
     pre-filling week number, target SW, category, and Use Case from the
     roadmap table.
   - Write the file content in Korean (the student's working language).

4. Open a pull request
   - Branch: weekly-ref/W{N}-{YYYYMMDD}
   - Title:  docs(week{N}): refresh weekly reference
   - Body:   short bullet list of what changed

5. Idempotency (important — runs daily)
   - If there are no new commits in the last 24h AND the reference file is
     already up to date, do NOT open a PR. Print "no-op for {date}" and exit.
   - If an open PR with the same title already exists for today, do not
     create a duplicate.

Repo: https://github.com/imtomyi/OneMonthProject
```

---

## Output contract (what the agent produces each run)

Per run, exactly one of:

- **PR opened** — branch `weekly-ref/W{N}-{YYYYMMDD}`, title `docs(week{N}): refresh weekly reference`, body lists what changed.
- **No-op** — single line `no-op for {YYYY-MM-DD}` and exit (when nothing changed).

The student reviews the PR, then merges or edits before the weekly report deadline.

---

## Operational notes

- **Cron is UTC.** 09:00 KST = 00:00 UTC. Do not change the timezone field — convert in the cron expression instead.
- **Repo must be reachable** by the remote environment. If it becomes private, attach a token via the connector list at https://claude.ai/customize/connectors.
- **No state between runs.** The agent has no memory; the prompt is the entire context. Update this file *and* the routine prompt together when changing behavior.
- **Cannot delete via API.** Use the web UI: https://claude.ai/code/routines
- **Cost control** is delegated to the idempotency rule (step 5 of the prompt). Daily firing on a quiet repo should produce zero PRs and minimal token use.

---

## Change log

| Date | Change |
|---|---|
| 2026-04-26 | Initial routine spec authored. Daily 09:00 KST, repo `imtomyi/OneMonthProject`, output in Korean. |
| 2026-04-26 | Created in cloud. Trigger ID `trig_019RMw2Lo9dJXSprwdYZApBt`, first run 2026-04-27 09:01 KST. |
| 2026-04-27 | Abandoned — discovered routine was created under wrong account (Charlie). User chose manual workflow over re-creating. |
