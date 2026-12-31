# CLAUDE.md — VitePress theme

Custom theme code: Vue 3 + `<script setup lang="ts">`, Element Plus, and a handful of
Nolebase plugins. Content authoring rules live in the `docs/zhHans/*/CLAUDE.md` files; this
file is about the code.

## Layout

```
theme/
  index.ts        theme entry: global component registration, Element Plus, layout slots
  components/     26 components (+ components/siteStatistic/, components/interview/,
                  components/home/ for / and /en/); new ones go in a category subfolder, not here.
                  interview/InterviewComments.vue renders a 面经's `comments` inside InterviewDocFooter
  composables/    useContributors.ts, useInterviewData.ts, useBusuanzi.ts
  types/          shared TS interfaces; interviewSchema.ts is the Zod schema for 面经 JSON
  utils/          pure helpers (companyMatch.ts, contributors.ts, interviewData.ts,
                  interviewFormat.ts, referenceSource.ts, team.ts, util.ts)
  constants/      aiContributors.ts, communityContributors.ts, logbookAuthors.ts,
                  teamMembers.ts, companyNames.ts, footerLinks.ts, interviewEnums.ts
  data/           build-time data loaders: siteStats.data.ts for both homepages,
                  interviewIndex.data.ts for the 面经 section page's company list
  style/          brand-colors.css — Atomeocean blues (--ao-blue-*), mirrored from logbook
```

## Author bar (`ContributorWrapper`)

The author bar merges frontmatter authors with git commit authors, then matches each one to a
profile in `docs/_data/contributors.ts` plus
[constants/communityContributors.ts](constants/communityContributors.ts) and
[constants/aiContributors.ts](constants/aiContributors.ts).
The plugin uses the same list as `mapAuthors` in [config.ts](../config.ts). Claude co-authors
are merged into a single "Claude" author by the `noreply@anthropic.com` email. A page with
`contributors: false` in its frontmatter shows no bar.

`docs/_data/contributors.ts` is the team list, synced by CI. A non-team contributor who is not
in any list gets a gravatar looked up by git email, which is usually the default avatar. To give
them their GitHub avatar and profile link, add one line to `communityContributors.ts`.

Author pages live on **logbook**, not here. If a contributor's GitHub username is listed in
[constants/logbookAuthors.ts](constants/logbookAuthors.ts), their avatar and name link to
`https://logbook.atomeocean.com/guide/author-list/<slug>`, which opens in a new tab. When logbook
adds a new author page, add a line there. Everyone else falls back to their GitHub profile.

## Path aliases

Defined in [alias.ts](../alias.ts) and mirrored in `tsconfig.json`. Use them instead of long
relative paths:

`@ao-components` · `@ao-composables` · `@ao-types` · `@ao-utils` · `@ao-constants` · `@ao-theme` ·
`@ao-data` (`theme/data/`) · `@ao-assets` (`docs/assets/`)

Aliases only exist inside Vite. Code that `config.ts` or a data loader pulls in (`interviewNav.ts`,
`siteStats.data.ts`, `constants/aiContributors.ts`, `constants/communityContributors.ts`) is
bundled separately and keeps relative paths. So do `interviewSchema.ts` / `interviewEnums.ts`
(see below).

Don't use aliases in `import.meta.glob` patterns — see [Loading JSON content](#loading-json-content).

## 面经 JSON: enums, schema, types

Three files, each derived from the one before it:

1. [constants/interviewEnums.ts](constants/interviewEnums.ts) — every fixed-value field's legal
   codes with their `zhHans` / `en` labels. The only hand-maintained list; adding a value is one
   line here.
2. [types/interviewSchema.ts](types/interviewSchema.ts) — the Zod schema, built from those
   tables. `npm run validate:interview` (and CI) validate JSON files with it.
3. [utils/interviewData.ts](utils/interviewData.ts) — re-exports the types inferred from the
   schema. [utils/interviewFormat.ts](utils/interviewFormat.ts) takes its labels from the enums.

**Theme code may only `import type` from `interviewSchema.ts`.** A value import pulls zod into
the client bundle. The schema and the enums are also executed directly by Node (the validation
script), so those two files import each other by relative path with the `.ts` extension, not
through `@ao-` aliases, and must not use TS `enum` or import anything Vite-specific.

## Registering a component

Global registration happens in [index.ts](index.ts) via `app.component(...)` inside
`enhanceApp`, and is for components used across many kinds of pages. A component that serves one
kind of page is imported in that page's `<script setup>` instead, so it stays out of the theme
bundle: `ZhHome` / `EnHome` on the homepages, `CompanyInterviewList` on company pages,
`ImageWrapper`, `VideoLinks`, `DirectoryTree`, `JobRecruiterInformation` and
`InterviewExperienceList` on the few pages that use them. A new page that uses one of these
needs the import too, or the tag renders as an unknown element (nothing on the page, no build
error):

```markdown
<script setup>
import { ImageWrapper } from '@atomeocean/vitepress-components'
</script>
```

`ImageWrapper` comes from the npm package `@atomeocean/vitepress-components`; the others are in
`components/` and are imported through `@ao-components`.

`StaffingCompanyInformation`, `StaffingCompanyRecruiterTable`, `TimelineComponent` and
`siteStatistic/SiteViewStatistic` are not registered and no page uses them.

These components are wired through layout slots instead, and are not globally registered:

| Slot | Component |
|---|---|
| `doc-before` | `InterviewBreadcrumb`, then `ContributorWrapper` |
| `aside-top` | `InterviewAsideCard` |
| `doc-footer-before` | `InterviewDocFooter`, `OriginalStatement`, then `RelatedArticles` |
| `doc-after` | `Giscus` |
| `layout-bottom` | `SiteFooter` (English pages only) |
| `not-found` | `TranslatePageNotice` (only for missing pages under `/en/`, `/es/`, `/fr/`; other 404s fall back to the default `NotFound`) |

The three `Interview*` slot components render on every page, so each one checks first and
outputs nothing elsewhere: `InterviewBreadcrumb` keys off `frontmatter.interviewNav` (articles
and company pages), the other two use `useInterviewData`, which skips the JSON lookup unless
`parseInterviewPath` matches. Together with `<InterviewDetail />` in the Markdown they make up
the 面经 page — see
[interview-experience/CLAUDE.md](../../zhHans/interview-experience/CLAUDE.md) for what shows
where.

`frontmatter.interviewNav` and `frontmatter.sidebar = false` are set at build time by
`transformPageData` in [config.ts](../config.ts), via [interviewNav.ts](../interviewNav.ts), the
same way `sourceType` is. On articles `interviewNav` feeds the breadcrumb and company drawer; on
`<company>/index.md` it feeds the breadcrumb and `<CompanyInterviewList />`. It is available
during SSR and changes with the page on SPA navigation, but under `docs:dev` it is recomputed
only when the Markdown file changes.

`<DocTitleMeta />` is not written by hand either — a custom markdown-it plugin in
[config.ts](../config.ts) appends it after every `h1` during render. It also shows
`OriginalBadge` (from `@atomeocean/vitepress-components`) when the page's `sourceType` is
`original`. 面经 get the value from their JSON; any other article writes it in its own
frontmatter, and gets the badge without the 原创声明 card.

## Homepages (`/` and `/en/`)

`docs/zhHans/index.md` and `docs/en/index.md` are `layout: page` and render
[components/home/ZhHome.vue](components/home/ZhHome.vue) and
[components/home/EnHome.vue](components/home/EnHome.vue). On both, the hero and the company grid
share one search query. Every number comes from [data/siteStats.data.ts](data/siteStats.data.ts),
a VitePress data loader that runs at build time, so the numbers are in the static HTML.

- `HomeHero`, `HomeCompanyGrid`, `HomeProcess` and `HomeStats` are shared. They take
  `locale="zh"` or `locale="en"` (the default) and keep both languages' copy in a `COPY` table
  inside the component, so a wording change happens there, not in the page. The latest-reports
  list, the stage links and the FAQ are Chinese-only; the sections, team and operator blocks are
  English-only. Layout classes both pages use (`.home-section`, `.home-title`, …) live in
  [components/home/home-page.scss](components/home/home-page.scss), under `.home-page`.
- The loader counts JSON and Markdown files and reads `git log`. Git numbers need full history
  (`fetch-depth: 0`, which `deploy.yml` has). On a shallow clone the loader returns `git: null` and
  those numbers are hidden rather than wrong. Loaders are bundled separately from `config.ts`, so
  they cannot use the `@ao-` aliases. Folded posts (`folded-entry/`) are not counted as reports.
- `latestReports` is the newest 40 reports by the article's `createdDate`. Some articles write it
  as `2026-6-9` or `{2025-11-22}`, so the loader normalises the date before sorting. The Chinese
  homepage filters the list into 实习 / 应届 / 社招 with `levelGroup` in
  [utils/interviewFormat.ts](utils/interviewFormat.ts), and formats dates from the build year
  rather than `Date.now()`, so SSR and hydration render the same text.
- The team section (English homepage) lists employees only. `contributors.ts` has no employee
  flag, so the list lives in [constants/teamMembers.ts](constants/teamMembers.ts); names, titles
  and avatars still come from `contributors.ts`.
- Company names come from each company's `index.md` title, corrected by
  [constants/companyNames.ts](constants/companyNames.ts). A company without an `index.md` links
  to its newest report instead of a 404. The company search also matches the Chinese nicknames
  in `COMPANY_ALIASES` there (亚麻 finds Amazon), via [utils/companyMatch.ts](utils/companyMatch.ts).
- Readership comes from busuanzi via [composables/useBusuanzi.ts](composables/useBusuanzi.ts),
  which `DocTitleMeta` (article view count) and the now-unused `SiteViewStatistic` also use.
  The numbers only exist in the browser; when busuanzi is down or blocked, they stay hidden
  instead of showing 0 or a permanent "loading". Render the placeholder `<span>` outside any
  `v-if`, or busuanzi has nowhere to write.
- [components/SiteFooter.vue](components/SiteFooter.vue) is ported from logbook and renders on
  English pages only; links live in [constants/footerLinks.ts](constants/footerLinks.ts). Add pages
  that exist only in English to `EN_ONLY_PATHS`, so the footer's 中文 link falls back to `/`.

## Missing translations (`/en/`, `/es/`, `/fr/`)

The locale switcher links to the same path in the other language, so a page that hasn't been
translated is a 404. [components/i18n/TranslatePageNotice.vue](components/i18n/TranslatePageNotice.vue)
replaces that 404 with a notice and steps for opening a translation PR: the English source
file on GitHub (only when `docs/en/` has the page), a GitHub "new file" link prefilled with the
target path, and the English PR guide (`/en/guide/github-pull-request-guide`). Whether the page exists in another locale
decides between that notice and a plain 404; it is read from `window.__VP_HASH_MAP__` (every
built page has it; keys are the route with `/` → `_`, lowercased), so it costs nothing in the
bundle but is only known in the browser after mount, and under `docs:dev` the page is assumed to
exist. Path helpers are in [utils/translatePath.ts](utils/translatePath.ts).

## SSR + SPA navigation gotchas

These break at runtime only. **`npm run docs:build` passes even when they are broken**, so
always verify with `npm run docs:dev` and click between pages before declaring done.

- **Never use `<component :is="'el-link'">` (or any dynamic tag resolving to a globally
  registered Element Plus component) in an SSR-rendered template.** Hydration resolves the
  dynamic component differently than the SSR pass. The symptom is a "blink and disappear":
  the SSR HTML flashes, then Vue discards it and re-renders client-side with empty data. Use
  static `v-if` / `v-else` branches instead — see
  [ContributorWrapper.vue](components/ContributorWrapper.vue), which spells out both branches
  by hand for exactly this reason.
- **`useChangelog()` does not refresh on SPA navigation.** Calling `useHmr()` once in
  `onMounted` is not enough. Watch the page key and re-fetch — see
  [useContributors.ts](composables/useContributors.ts), which does
  `watch(componentKey, () => useHmr())` with `componentKey = page.value.relativePath`.
- **Keep `:key="page.value.relativePath"` on the root of any subtree driven by per-page data.**
  It forces a rebuild on route change. Removing it as "redundant" breaks SPA navigation:
  navigating A → B leaves stale or empty data until a manual refresh.
- **Data-loading components must reload on route change, not just on mount.**
  [useInterviewData.ts](composables/useInterviewData.ts) (used by `InterviewDetail`,
  `InterviewAsideCard` and `InterviewDocFooter`) and `ContributorWrapper` pair
  `onMounted(load)` with `watch(() => page.value.relativePath, load)`. Copy that pattern;
  `useInterviewData` also drops a result that arrives after the user has already moved on.

## Loading JSON content

Content JSON is pulled in with `import.meta.glob`, which is **statically analyzed** — the
pattern must be a literal, and only files matching it are bundled. A path built at runtime
that falls outside the pattern resolves to `undefined` and the component renders nothing.
When changing where content JSON lives, update the glob pattern in the same commit.

Write every glob pattern root-absolute (`/` = `docs/`), and build the lookup key the same way, so
the pattern and the key read alike — the convention logbook and Internal use too:

```ts
const jsonModules = import.meta.glob('/assets/json/interview-experience/**/*.json')
const key = `/assets/json/interview-experience/${pathSuffix}.json`
```

Vite does resolve `@ao-` aliases in a pattern, but the keys it returns are root-absolute
(`/assets/...`), not `@ao-assets/...`, so a key written with the alias misses silently. A relative
pattern (`../../../`) gives keys relative to the file, which break when the file moves.

| Component | Pattern |
|---|---|
| `JobPostingTable` | `/zhHans/job-postings/*/data/*.json` (one company level only) |
| `DirectHireCompanyTable` | `/zhHans/direct-hire-company/**/*.json` |
| `StaffingCompanyTable` | `/zhHans/staffing-company/data/*.json` (flat) |
| `utils/interviewData.ts` | `/assets/json/interview-experience/**/*.json` |

Each of these normalizes a missing `.json` suffix before lookup, so both `"iqvia"` and
`"iqvia.json"` work — but the per-directory conventions differ, so match the neighbouring
pages rather than picking one.

## Conventions

- `<script setup lang="ts">`, props declared with explicit TypeScript types.
- Shared shapes go in `types/`; pure transformation/normalization helpers go in `utils/`;
  page/runtime state coordination goes in `composables/`. Keep components presentational.
- Prefer Element Plus (`el-space`, `el-link`, `el-avatar`, `el-text`, tables, tags) over raw
  HTML when one fits. All Element Plus icons are registered globally in `enhanceApp`.
- Use Unicode-safe string handling for multilingual names — `Array.from(value)[0]`, never
  `charAt(0)`.
- Log a `console.warn` / `console.error` naming the component and the missing key when a JSON
  lookup fails, matching the existing components — it is the only signal an author gets.

## Verifying

- `npm run docs:build` for anything touching this directory, config, or dependencies.
- `npm run docs:dev` plus real SPA navigation for anything that renders per-page data.
- Note that [config.ts](../config.ts) sets `ignoreDeadLinks: true` — **a green build does not
  mean the links work.** Check links by hand.
- The sidebar is generated from the folder structure by `vitepress-sidebar`, so renaming or
  moving content files changes navigation without any config edit.
