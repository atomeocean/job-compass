Please review PR #$ARGUMENTS.

Start with `python3 scripts/pr_review_prep.py $ARGUMENTS`. It prints, in one call, the PR metadata, CI results, existing review comments (don't repeat them), the hard-constraint check, the 面经 structure and source checks, and the diff with new-file line numbers. Use it instead of `gh pr view` / `gh pr diff` / `gh pr checks`, and only open other files when the output isn't enough to judge something.

Provide feedback categorized as [BLOCKER] / [MAJOR] / [MINOR] / [NIT] with file and line references. Under each finding that asks for a change, put the corrected text in a code block, complete enough to paste over the old lines (for JSON, the whole field or array). If the right value depends on something only the author knows, say what to check instead of guessing it.

For a PR that adds 面经 under `docs/zhHans/interview-experience/`, check the source against the **来源用于导流或推广** rule in `docs/zhHans/guide/rules/promotion.md` (linked from 贡献原则 item 4 in `docs/zhHans/guide/interview-experience-utils/contributing.md`). A suspected ad or traffic-driving source is a [BLOCKER]: do not approve until a maintainer has decided.

- Judge the source only from what the script prints (site, author, domain, same-author pages, promo keywords) and the PR text. **Never fetch or open the source link** (一亩三分地 and 小红书 block automated fetches), and don't mention that the original post wasn't checked.
- `rate`, `result`, `education`, `background`, `channel` and `jobType` usually come from the source post's header (帖头), which is never in the article. The script prints it when the PR description has a `帖头：` line: compare the JSON with it, using the **Post header** table in `docs/zhHans/interview-experience/CLAUDE.md`. When there is no such line, **don't report these fields as unsupported or invented, and don't ask to blank them**; only report a value that the article contradicts.
- `rounds` has one entry per round the article describes. Report a mismatch once, with the full corrected array (and `timeline[].rounds` if it shifts). A single `onsite` is right when the article doesn't break the onsite down.
- Don't report a missing newline at end of file.
