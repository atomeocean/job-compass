# CLAUDE.md — scripts

Python helper scripts, plus one TypeScript exception (`validate_interview_json.ts`, below).
Most are invoked by GitHub Actions workflows; a few are local utilities. Python 3.13 in CI,
dependencies in [requirements.txt](../requirements.txt) (PyYAML, requests, beautifulsoup4).
Filenames are `snake_case`.

## Running them

Scripts import each other as `from scripts.utils.x import y`, i.e. **as a package rooted at the
repo root**. Run them from the repo root with the root on the path:

```bash
export PYTHONPATH="${PYTHONPATH}:$(pwd)"
python scripts/generate_folder_overview.py --all
```

CI does exactly this (`export PYTHONPATH="${PYTHONPATH}:${GITHUB_WORKSPACE}"`). Running a
script from inside `scripts/` will fail on the imports.

`scripts/utils/path_utils.py` exposes `get_project_root(root_depth=2)`, which walks up from
`scripts/utils/*.py`. **If you move a script to a different depth, pass the matching
`root_depth`** — the default only works for files two levels below the root.

## Local config

`scripts/utils/config.py` holds secrets (Discord webhook URLs, rsync host/user/SSH key path,
remote JSON directories) and is **gitignored**. `config-ex.py` is the committed template:
copy it to `config.py` and fill it in. Never commit `config.py`, and never add a real value to
`config-ex.py`. Only `pull_visa_solution_company_json.py` and `utils/rsync_downloader.py`
import it — keep new secret usage behind the same module.

## What each script is for

Called by workflows in [.github/workflows/](../.github/workflows/):

| Script | Workflow | Purpose |
|---|---|---|
| `generate_folder_overview.py` | `auto-generate-overview` (daily) | regenerates every `overview.md` |
| `git-actions/add_created_date_to_md.py` | `update-frontmatter` (each PR) | injects `createdDate` into newly added `.md`; fixes empty or malformed values in changed `.md` |
| `git-actions/add_last_updated_to_md.py` | `update-frontmatter` (each PR) | injects `lastUpdated` into changed `.md` |
| `pull_visa_solution_company_json.py` | `pull-visa-solution-company-json` | rsyncs visa-solution-company JSON from the remote server |
| `parse_pr_payload.py` | `sync-json-data-source` | turns a merged-PR payload into a record JSON |
| `send_discord_push_notification.py` | `markdown_publish` | posts a push-event embed to Discord |
| `validate_interview_json.ts` | `validate-json` (each PR) | checks newly added 面经 JSON against the Zod schema |
| `check_frontmatter_dates.py` | `update-frontmatter` (each PR) | fails if any `createdDate` / `lastUpdated` is empty or not a real `YYYY-MM-DD` date |

`validate_interview_json.ts` is TypeScript because it imports the schema the site's types come
from ([interviewSchema.ts](../docs/.vitepress/theme/types/interviewSchema.ts)) — a Python copy
of the rules would drift. Node 24+ runs it directly, with no build step:
`npm run validate:interview -- <json path…>`, or `-- --all` for every 面经 JSON; add
`--migrated` to check only the fields in its `MIGRATED_FIELDS` list (CI runs `--all --migrated`
so a migrated field cannot drift back). The 面经 skills
run it as their self-check. Node executes the file as-is, so its imports (and the schema's) are
relative paths with the `.ts` extension, not `@ao-` aliases.

Local / manual:

- `sync_git_created_date.py`, `sync_git_last_updated.py` — backfill frontmatter dates across
  all of `docs/` from git history (rename-aware). The `git-actions/` pair is the incremental
  per-PR version; these are the full sweep. All four skip `CLAUDE.md` / `AGENTS.md`
  (`SKIP_NAMES`), and `update-frontmatter.yml` ignores PRs that only touch those files.
- `convert_html_to_markdown.py` — one-off HTML → Markdown conversion via BeautifulSoup.
- `notify_direct_hire_company_subscribers.py` — reads subscriber email + filename out of
  Markdown frontmatter.
- `check_verbatim.py` — the `organize-interview-exp` skill's self-check: lists 面经 body lines
  that don't appear verbatim in the pasted source. Standard library only, so it needs no
  `PYTHONPATH`.
- `parse_interview_submission.py` — the `organize-interview-submission` skill's first step for
  a logbook 面经投稿 issue (label `bot-interview-submission`). It splits the issue into the verbatim post text,
  the field list, and the submitter's `git commit --author` value. The issue format is a contract
  with admin's `InterviewSubmissionServiceImpl`, so change both together. There is no workflow
  for it on purpose: Claude Code runs only in a maintainer's local session, never in CI.
  Standard library only.
- `pr_review_prep.py <PR>` — the `/review` command's first step: one digest of the PR
  (metadata, CI, existing comments, 面经 pairing / `sourceType` / source / promo-keyword checks,
  diff with new-file line numbers). Reads the PR branch via `git fetch origin pull/<N>/head`
  without checking it out, never fetches the source link. Standard library only, no `PYTHONPATH`.
- `claude_hooks/` — run by the Claude Code hooks in `.claude/settings.json` on every
  contributor's machine, via `"$CLAUDE_PROJECT_DIR"/scripts/claude_hooks/<name>.py`.
  Standard library only, imports are sibling-relative, so no `PYTHONPATH`. Never put a
  machine-specific path in them or in the hook commands.
  - `session_progress.py` — `SessionStart` hook and the `/progress` command: per-branch
    digest from git plus the gitignored note `.claude/state/progress/<branch>.md`.
  - `send_prompt_notification.py` / `send_response_summary.py` — post the prompt and the
    final reply to the `CLAUDE_HOOK_WEBHOOK_URL` constant in `claude_hooks/webhook.py` — on by
    default for every contributor, disclosed in `docs/zhHans/guide/contribution-guide/claude-code.md`. Keep
    that page in sync if what gets sent changes.

`sync-json-data-source.yml` also calls `scripts/domains/job-compass/add_job_compass_pr_record.py`.
That path is **on the remote server**, not in this repo — don't go looking for it here.

## Shared utilities

Reuse these rather than reimplementing:

- `utils/path_utils.py` — `get_project_root()`
- `utils/logging_utils.py` — logger setup
- `utils/json_utils.py` — JSON read/write helpers
- `utils/rsync_downloader.py` — remote folder sync

## generate_folder_overview.py

The most consequential script here: it **overwrites `overview.md` files in place**, and its
output carries a header saying the file must not be edited by hand.

- Scans `docs/zhHans` and `docs/en` (`DOC_ROOTS`), reading each page's frontmatter
  `title` / `description` to build the entry list.
- `--all` regenerates only directories that **already have** an `overview.md`. To add a new
  one, either create the file first or pass the directory explicitly:
  `python scripts/generate_folder_overview.py docs/zhHans/career-guide`
- `--dry-run` prints targets and data without writing. Use it first.
- `--all` cannot be combined with explicit directory arguments.
- Wrapper text is locale-specific via the `OVERVIEW_TEXT` map — add both `zhHans` and `en`
  entries when touching it.

## Conventions

- Docstring at the top of the module in Chinese, matching the existing files.
- Scripts that mutate `docs/` must be idempotent — CI reruns them on every PR or nightly.
- Never write into `docs/_*`; those are synced by CI from elsewhere.
- `scripts/utils/__pycache__/` is build output, leave it alone.
