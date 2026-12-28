# CLAUDE.md — interview-experience

面经 pages. Every page is a **pair of files in two different trees**: the article here, and a
structured JSON under `docs/assets/json/`. Getting the pairing wrong is the main failure mode
in this directory.

For the authoring workflow (turning a shared 面经 into a page), use the
`web-source-to-interview` skill. This file documents the structural contract only.

When a page keeps a source's discriminatory or hostile remark about a race, ethnicity,
nationality, or region, follow that paragraph with the fixed `::: warning 免责声明` block —
wording and scope in the **Race / nationality disclaimer** section of
[organize-interview-exp](../../../.claude/skills/organize-interview-exp/SKILL.md).

## The file pair

```
docs/zhHans/interview-experience/<company>/<slug>.md
docs/assets/json/interview-experience/<company>/<slug>.json
```

`<InterviewDetail />` takes **no props**. It reads VitePress `page.relativePath`, strips
everything up to `interview-experience/`, and looks up
`assets/json/interview-experience/<that exact suffix>.json`
(see [interviewData.ts](../../.vitepress/theme/utils/interviewData.ts)).

Consequences:

- The **full subpath after `interview-experience/` must match**, not just the basename.
- Renaming or moving the `.md` without moving the `.json` silently breaks the page — the
  component logs to the console and renders nothing.

**Every page has its JSON** — the older articles that predated the component were backfilled
from their Markdown, with whatever the text did not say left empty. Every new page ships both
files, and places `<InterviewDetail />` directly under the H1.

## What the page renders

Most of a 面经 page's chrome comes from the JSON and the company folder, not from the
Markdown:

| Where | What | Built from |
|---|---|---|
| Above the H1 | breadcrumb, and a 「<Company> 面经」button opening a drawer of this company's 面经 | the folder, the company `index.md` `title`, each sibling's frontmatter `title` and JSON |
| Under the H1 (`<InterviewDetail />`) | 本篇亮点, then the info card on screens narrower than 1280px | JSON `highlights`; the rest of the JSON |
| Right aside (≥ 1280px) | the info card: company, role, result, level, date, channel, background, each round's difficulty | JSON |
| After the article | 原帖评论, 求职时间线, and a 「帮忙补充」link while `highlights` is empty | JSON `comments` / `timeline` / `highlights` |

- Interview article pages have **no site sidebar**: `transformPageData` in
  [config.ts](../../.vitepress/config.ts) sets `sidebar: false` on them (not `layout: page`, which
  would drop the `vp-doc` styles and the `doc-*` slots) and builds the drawer list
  ([interviewNav.ts](../../.vitepress/interviewNav.ts)).
- **No 「基本信息」 list in the Markdown.** Date, role, level, education, job type, channel,
  result, rounds and background belong in the JSON, where the info card shows them. A fact with
  no JSON field (team, location, test platform, duration, what a round covered) goes as a bullet
  at the top of the first content section (`## 面试详情` / `## 面试过程`), or right under
  `<InterviewDetail />` when that section is a single round. The old lists were removed from
  all pages this way in one pass.
- A hand-written 「时间线」 section overlaps a JSON `timeline`; moving those into the JSON is a
  separate, later pass — leave them in place until then.
- The drawer list is read when the Markdown compiles; under `docs:dev`, restart the dev server
  after a JSON-only edit to see it change.

## Source attribution

Whether a page is a 转载 (repost) or a 原创分享 (author's own experience) is declared by the
JSON's `sourceType` — **the single source of truth**. `transformPageData` in
[config.ts](../../.vitepress/config.ts) reads it at build time and copies it into the page's
`frontmatter.sourceType` so components can use it during SSR; a `sourceType` hand-written in
Markdown frontmatter is overwritten. The info card turns it into a 转载 / 原创分享 line,
and `original` pages get a 原创 badge in the meta row under the title
([DocTitleMeta.vue](../../.vitepress/theme/components/siteStatistic/DocTitleMeta.vue)) and a
原创声明 card appended through the `doc-footer-before` slot
([OriginalStatement.vue](../../.vitepress/theme/components/OriginalStatement.vue)).

| `sourceType` | Use when | Markdown must |
|---|---|---|
| `repost` | Content comes from another post | end with `<ReferenceSource :sources="[...]" />`, and the JSON gets a matching `source` |
| `original` | Confirmed to be the submitter's own interview | **not** contain `<ReferenceSource>` — the slot already renders the 原创声明 card |
| `unknown` | Origin can't be confirmed | either |

- A missing or invalid value is treated as `unknown` (no tag, no card), so forgetting the
  field never mislabels a repost as original. The build prints a `[sourceType]` warning when
  `repost` lacks `<ReferenceSource>` or `original` has one.
- Never flip `unknown` to `original` without confirmation from the author or a maintainer.
- When a maintainer submits an original on the author's behalf, `originalAuthor: <name>` in
  the Markdown frontmatter adds a 作者 line to the card.
- A `repost` JSON carries `source: { site, author, link }`, copied from the page's
  `<ReferenceSource>`; the info card's 查看原帖 button reads it. The build prints a `[source]`
  warning when it is missing or its `link` does not appear in the Markdown.
- `docs:dev` does not pick up a JSON-only edit to `sourceType`; restart the dev server.

## Slugs

Short opaque slugs are the norm for community-submitted 面经 (`amz445`, `b1t3iq`, `021201`);
descriptive kebab-case (`amazon-ng-sde`) also exists. Either is fine — just keep the `.md`
and `.json` names identical.

## JSON schema

The shape is defined once, as a Zod schema, in
[interviewSchema.ts](../../.vitepress/theme/types/interviewSchema.ts); the TypeScript types are
derived from it. A blank starting point with every field empty is
[templates/interview-experience.json](../../../templates/interview-experience.json).

Check a file against the schema with:

```bash
npm run validate:interview -- docs/assets/json/interview-experience/<company>/<slug>.json
```

`validate-json.yml` runs the same command on every interview JSON a PR **adds**, so a new file
with an illegal value fails CI. Older files are checked only for the fields already migrated
(see **Vocabulary**).

```json
{
  "company": "amazon",
  "sourceType": "repost",
  "source": { "site": "小红书", "author": "<post author>", "link": "<post url>" },
  "position": {
    "jobPostUrl": null,
    "title": "Software Development Engineer",
    "level": "new-grad",
    "jobType": "full-time"
  },
  "applicationSource": { "channel": "referral", "referralDetails": "内推" },
  "candidate": { "education": "master", "background": "", "yearsOfExperience": 0 },
  "interview": {
    "date": "",
    "result": "pass",
    "rounds": [{ "roundType": "technical", "rate": 3 }]
  },
  "highlights": [],
  "timeline": []
}
```

- `company` matches the directory name (lowercase kebab-case).
- `rounds[]` is the only shape. The early flat `interview.roundType` + `interview.rate` has been
  migrated out of every file; the component still tolerates it for now — do not write new ones.
- **One entry per round the source describes**, in order. An onsite whose rounds are written out
  separately is several entries (`coding`, `system-design`, `behavioral`…), not one `onsite`; the
  info card counts the entries as 「N 轮」. Use a single `onsite` only when the source doesn't
  break it down.
- `rate` is that round's **difficulty**, 1–5: the author's own words about that round first, else
  the post header's difficulty (see **Post header** below), else `null` (shown as 未提及难度).
- `yearsOfExperience` is `null` when unknown; empty `level` / `jobType` / `date` / `result:
  "unknown"` are simply not shown.
- `interview.date` is `YYYY-MM-DD`, `YYYY-MM` or `YYYY` — only as precise as the source.
- `interview.resultNote` (optional) holds a remark about the result, such as
  「通过 → Team Match」; `result` itself is only ever a code.
- Unknown keys are rejected, so a misspelt field name fails validation.
- `highlights`, `timeline` and `comments` are `[]` by default; a missing field reads the same
  as `[]`, so older files need no backfill.

### `highlights` — written by a person

The 本篇亮点 box at the top of the page. **The skills always write `[]`**; an editor fills it in
by hand afterwards.

```json
"highlights": [
  { "title": "写代码只剩 20 分钟", "detail": "clarify 和实现细节讨论占了大半时间", "anchor": "#coding问题" }
]
```

- 1–3 items: a short `title` (about 15 characters) and a one-sentence `detail`.
- `anchor` is optional: the id of a heading on this page, which makes the title a link.
- Highlights restate what the post says; never add a claim the post doesn't make.
- While it is empty, the box is not rendered at all, and the page footer shows a 「帮忙补充」
  link that opens this JSON for editing on GitHub.

### `timeline` — dated steps, not interview-day content

The 求职时间线 rendered after the article: applying, replies, scheduling, each interview, the
result. What was asked *inside* an interview stays in the Markdown.

```json
"timeline": [
  { "date": "2026-03-01", "event": "网申", "type": "apply" },
  { "date": "2026-03-10", "event": "安排面试", "type": "schedule", "note": "约定 04-07 Onsite" },
  { "date": "2026-04-07", "event": "Onsite 两轮", "type": "interview", "rounds": [1, 2] },
  { "date": null, "event": "拿到 Offer", "type": "result" }
]
```

- Events in chronological order. The skills write `[]` for now.
- `date` holds only what the post states precisely: `YYYY-MM-DD`, or `YYYY-MM` when it names
  just the month. Otherwise `null`, with the post's own words in `dateText` (`约两周后`,
  `Day 10`). Don't fill in a missing year unless the post or `interview.date` pins it down.
- The page shows the gap in days only between two full dates, and flags the longest gap when
  there are at least two.
- `rounds` are 1-based indexes into `interview.rounds`; `note` is one short line.

### `comments` — the source post's comment thread

The 原帖评论 section after the article, above 求职时间线. Written by the
`interview-comments` skill. For a `repost`, it keeps **every**
comment under the source post, in the source's order: questions, the author's replies,
off-topic remarks, all of it. It is not curated. Page readers' own discussion is Giscus, at
the very bottom; never copy those in here.

```json
"comments": [
  { "id": 1, "role": "user", "date": "2026-11-13 08:02", "content": "八个失败的 unit test 是前后端都有吗" },
  { "id": 2, "role": "author", "date": "2026-11-13 08:03", "replyTo": 1, "content": null }
]
```

- `id` is the floor number, starting at 1 and increasing in source order. `replyTo` points at
  an earlier `id`; the page shows it as a quote line. Validation rejects a duplicate `id` or a
  `replyTo` that points forward or at nothing.
- `role` is `author` (the original poster) or `user` (anyone else). **Usernames are never
  stored**: the page shows only 作者 / 网友.
- `date` is `YYYY-MM-DD HH:mm`, or coarser, as precise as the source shows; `null` when the
  source shows none.
- `content` is the comment's own text. When only the quote of what it replied to was captured,
  write `null`: the floor stays, and the page shows 「回复内容未抓取到」.
- After 10 comments the rest are folded behind an 「展开」button.
- A fact a comment adds that a reader needs (location, team, the final result) still goes into
  the article as well, as a bullet or a 「评论区补充」 line, or into the matching JSON field.
  `comments` is the full record; the article stays self-contained.

### Vocabulary

Fields with a fixed set of values hold a **code**: lowercase kebab-case English, never a label
or a translation. The legal codes and their Chinese / English labels live in one file,
[interviewEnums.ts](../../.vitepress/theme/constants/interviewEnums.ts) — read it instead of
copying values from here or from a neighbouring JSON. To add a value, add one line there; the
schema, the types and the page labels all follow.

| Field | Table in `interviewEnums.ts` | Unknown | Notes |
|---|---|---|---|
| `sourceType` | `SOURCE_TYPE` | `unknown` | see **Source attribution** |
| `position.level` | `LEVEL` | `""` | or a company ladder in lowercase: `l4`, `e6`, `sde2`, `ict4` |
| `position.jobType` | `JOB_TYPE` | `""` | not the job title |
| `applicationSource.channel` | `CHANNEL` | `""` | |
| `candidate.education` | `EDUCATION` | `""` | the degree only; the major goes in `background` |
| `interview.result` | `RESULT` | `unknown` | remarks go in `resultNote` |
| `rounds[].roundType` | `ROUND_TYPE` | — | the kind of round, not its number: no `vo1` / `round-1`; an onsite, virtual or not, that the source doesn't break down is `onsite` |
| `timeline[].type` | `TIMELINE_TYPE` | omit | |
| `comments[].role` | `COMMENT_ROLE` | — | |

About half of the older JSON files predate this and have drifted (`网上海投`, `full time`,
`VO1`, literal `"string"` placeholders, a capitalised `company`). **Do not copy a neighbour's
values.** They are being migrated one field per PR; a migrated field is listed in
`MIGRATED_FIELDS` in [validate_interview_json.ts](../../../scripts/validate_interview_json.ts),
and CI checks it in every file, so it cannot drift back. Migrated so far: `candidate.education`, `company`, `position.jobType`, `applicationSource.channel`, `position.level`, `interview.result`, `interview.rounds`, `interview.date`, `position.jobPostUrl`, `candidate.yearsOfExperience`, `applicationSource.referralDetails`.
Until the rest are done, [interviewFormat.ts](../../.vitepress/theme/utils/interviewFormat.ts)
still maps the legacy spellings to the right label.
`npm run validate:interview -- --all` lists every file that still needs fixing.

Leave a field as `""` (or `null` for `jobPostUrl`) when the source does not say — never invent
a value, and never write a `"string"` placeholder.

### Post header (帖头)

A 一亩三分地 面经 opens with a line of tags the author picked, between the title and the text:

```
码农类General 硕士 全职@nexhealth - 猎头 - Onsite | 😃 Positive 😐 Average | Pass | 在职跳槽
```

It is part of the source. Its values go into the JSON **and are not repeated in the Markdown**, so
a JSON value with no matching sentence in the article is normal, not invented.

| Header | JSON | Code |
|---|---|---|
| 本科 / 硕士 / 博士 | `candidate.education` | `bachelor` / `master` / `phd` |
| 全职 / 实习 | `position.jobType` | `full-time` / `internship` |
| 网上海投 / 内推 / 猎头 / Other | `applicationSource.channel` | `direct-apply` / `referral` / `recruiter` / `other` |
| Easy / Average / Hard / Hardest | `rounds[].rate` | `2` / `3` / `4` / `5` |
| Pass / Fail / WaitList / Other | `interview.result` | `pass` / `rejected` / `waitlist` / `other` |
| 在职跳槽 / 应届毕业生 / … | `candidate.background` | as written |

- The difficulty covers the whole interview: give it to every round the author doesn't rate
  separately in the text.
- When the text is more specific than the header (「拿到 offer 了」), the text wins.
- Positive / Neutral / Negative is how the interview felt, not its difficulty; the JSON has no
  field for it.
- Paste the header into the PR description as a line starting with `帖头：`, without the author's
  name. Reviewers only see the PR, and `scripts/pr_review_prep.py` prints that line for them.

## Company `index.md`

Every company folder needs an `index.md`: it is the page behind the homepage company grid, the
section table, the breadcrumb and the drawer, so a missing one means a 404 from the section table.

```markdown
---
title: Amazon
description: Amazon 面试经验分享
---
<script setup>
import CompanyInterviewList from '@ao-components/interview/CompanyInterviewList.vue'
</script>

# Amazon面试经验

<CompanyInterviewList />
```

- `title` (display name) and `description` (short blurb) are read by
  `generate_folder_overview.py` and by the section page's company list, so a missing
  `description` shows up as generic filler text there. The `title` is also the company name in
  every article's breadcrumb, drawer and info card.
- `<CompanyInterviewList />` takes no props and is the whole point of the page: everyone landing
  here came to read 面经, so it lists all of the company's, newest 收录时间 first, with a
  实习 / 应届 / 社招 filter. It is not registered globally, so every page needs the import too. The
  build prints an `[interviewCompany]` warning when the import or the tag is missing.
- **Don't write a company-intro link by hand.** `interviewNav.ts` finds the page in
  `direct-hire-company/**/<company>.md` by the folder name and shows a small link above the list,
  or nothing when there is none. A new intro page is picked up automatically; it only needs the
  same slug as the interview folder.
- `transformPageData` sets `sidebar: false` and `aside: false` here, the same way it does on
  articles: the list replaces the sidebar. It also sets `contributors: false`, since whoever
  committed the `index.md` did not write the 面经, and overwrites `lastUpdated` with the newest
  report's `createdDate`, so 「更新于」 means the list, not the shell file.
- Stage subfolders (`amazon/onsite/`) are listed under the company like any other article, and
  their pages get the same breadcrumb, drawer and info card.

## Landing pages

- `index.md` — the section landing page. **Don't edit its company list**: `interviewItems` comes
  from the interviewIndex.data.ts loader, which `buildInterviewIndex` in interviewNav.ts fills at
  build time, one row per company folder that has at least one article. A new article or a new
  company shows up with no edit here.
  - `title` / `description` come from the company `index.md` (description falls back to
    「<title> 面试经验分享」).
  - `articleCount` counts the folder's articles, stage subfolders included.
  - `createdDate` is the earliest article's `createdDate`; `lastUpdated` is the newest article's
    `lastUpdated`. Both are written by the `update-frontmatter` workflow. When an article lacks
    one (its bot commit never reached the PR branch), the loader falls back to the file's last
    git commit date and prints an `[interviewIndex]` warning.
  - A JSON-only edit doesn't change `lastUpdated`, so it doesn't move the company's 最近更新.
- `overview.md` — **generated**, never edit by hand. Nothing links to a company-level
  `overview.md` any more; `<CompanyInterviewList />` is the list readers see, because the
  overview only knows `title` / `description` and is refreshed nightly.

## folded-entry/

`folded-entry/` holds 面经 that were demoted rather than deleted: ad accounts, posts with no
substance, duplicates, and obviously fabricated posts. LLM-generated 面经 are deleted outright, not
folded. Move a page here instead of deleting it, or instead of closing its PR, when it falls into
those categories. The criteria are the community rules [promotion.md](../guide/rules/promotion.md)
and [low-quality.md](../guide/rules/low-quality.md); deletion follows
[no-ai-content.md](../guide/rules/no-ai-content.md). A folded page's `折叠原因` callout links the
rule it broke.
