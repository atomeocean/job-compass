import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { basename, join, sep } from 'node:path'
import { InterviewExperienceItem } from './theme/types/interviewExperienceListTypes'
import type { InterviewNav, InterviewNavItem } from './theme/types/interviewNavTypes'

const REPO_URL = 'https://github.com/atomeocean/job-compass'

/** 面经文章页的源文件路径，例如 zhHans/interview-experience/google/8nmi24.md；Amazon 还有 onsite/ 这样的阶段子目录 */
const ARTICLE_FILE = /^zhHans\/interview-experience\/([^/]+)\/(.+)\.md$/
/** 公司目录页的源文件路径，例如 zhHans/interview-experience/google/index.md */
const COMPANY_INDEX = /^zhHans\/interview-experience\/([^/]+)\/index\.md$/
/** 公司目录下不算面经的文件 */
const NON_ARTICLE = new Set(['index', 'overview', 'CLAUDE'])

/**
 * frontmatter 里的单行字段，去掉两端引号；读不到或为空时返回空字符串。
 * 冒号后用 [ \t]* 而不是 \s*：\s 会匹配换行，字段为空时会读到下一行
 */
const readFrontmatterField = (file: string, key: string): string => {
  const block = readFileSync(file, 'utf-8').match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  const value = block.match(new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, 'm'))?.[1] ?? ''
  return value.replace(/^(['"])(.*)\1$/, '$2')
}

/** frontmatter 里的单行 title；面经页和公司 index.md 都是这种写法 */
export const readFrontmatterTitle = (file: string): string => readFrontmatterField(file, 'title')

/** 日期应为 YYYY-MM-DD，由 update-frontmatter workflow 保证；这里兜底 2026-6-9 这类写法，认不出时返回空字符串 */
const normalizeDate = (raw: string): string => {
  const match = raw.match(/(\d{4})-(\d{1,2})-(\d{1,2})/)
  return match ? `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}` : ''
}

export const readCreatedDate = (file: string): string => normalizeDate(readFrontmatterField(file, 'createdDate'))

/** lastUpdated 由 update-frontmatter workflow 在每个 PR 写入，日期格式同 createdDate 一样先统一 */
export const readLastUpdated = (file: string): string => normalizeDate(readFrontmatterField(file, 'lastUpdated'))

const readJson = (file: string): any => {
  try {
    return JSON.parse(readFileSync(file, 'utf-8'))
  } catch {
    // 缺失或损坏的 JSON 由 readInterviewSourceType 对当前页报警告，这里只是同公司列表，静默跳过
    return {}
  }
}

/** 列出目录下的全部文件，含子目录；路径相对该目录，统一用 / 分隔 */
const listFiles = (dir: string): string[] =>
  (readdirSync(dir, { recursive: true }) as string[]).map((file) => file.split(sep).join('/'))

/** 每一轮的类型，兼容旧 JSON 的扁平写法 interview.roundType */
const readRoundTypes = (interview: any): string[] => {
  if (Array.isArray(interview?.rounds)) return interview.rounds.map((round: any) => round?.roundType ?? '')
  return interview?.roundType ? [interview.roundType] : []
}

/** 一家公司的全部面经，含阶段子目录；抽屉和公司目录页共用 */
const readCompanyArticles = (srcDir: string, company: string): InterviewNavItem[] => {
  const mdDir = join(srcDir, 'zhHans/interview-experience', company)
  const jsonDir = join(srcDir, 'assets/json/interview-experience', company)

  return listFiles(mdDir)
    .filter((file) => file.endsWith('.md') && !NON_ARTICLE.has(basename(file, '.md')))
    .map((file) => {
      const slug = file.slice(0, -3)
      const json = readJson(join(jsonDir, `${slug}.json`))
      const roundTypes = readRoundTypes(json.interview)
      return {
        href: `/interview-experience/${company}/${slug}`,
        title: readFrontmatterTitle(join(mdDir, file)) || slug,
        level: json.position?.level ?? '',
        result: json.interview?.result ?? '',
        rounds: roundTypes.length,
        roundTypes,
        date: json.interview?.date ?? '',
        createdDate: readCreatedDate(join(mdDir, file)),
      }
    })
}

const readCompany = (srcDir: string, company: string): InterviewNav['company'] => {
  const indexFile = join(srcDir, 'zhHans/interview-experience', company, 'index.md')
  const title = (existsSync(indexFile) && readFrontmatterTitle(indexFile)) || company
  return { slug: company, title, href: `/interview-experience/${company}/` }
}

/** direct-hire-company 下和面经目录同名的公司介绍页，例如 washington/seattle/amazon.md；没有时返回空字符串 */
const findCompanyIntro = (srcDir: string, company: string): string => {
  const file = listFiles(join(srcDir, 'zhHans/direct-hire-company')).find((path) => basename(path) === `${company}.md`)
  return file ? `/direct-hire-company/${file.slice(0, -3)}` : ''
}

/**
 * 生成面经文章页的导航数据（面包屑 + 本公司面经抽屉）。
 * 在 transformPageData 里调用；JSON 只在 Markdown 重新编译时读取，所以 docs:dev 下只改 JSON 要重启才会刷新抽屉。
 * @param filePath - 相对 srcDir 的源文件路径，如 "zhHans/interview-experience/google/8nmi24.md"
 * @returns 非面经文章页返回 undefined
 */
export function buildInterviewNav(srcDir: string, filePath: string): InterviewNav | undefined {
  const match = filePath.match(ARTICLE_FILE)
  if (!match || NON_ARTICLE.has(basename(match[2]))) return undefined
  const [, company, slug] = match

  return {
    company: readCompany(srcDir, company),
    items: readCompanyArticles(srcDir, company),
    jsonEditUrl: `${REPO_URL}/edit/main/docs/assets/json/interview-experience/${company}/${slug}.json`,
  }
}

/**
 * 生成公司目录页（<company>/index.md）的导航数据，<CompanyInterviewList /> 用它列出全部面经。
 * 面经 JSON 的 interview.date 过半是空的，所以按 createdDate（收录时间）从新到旧排；在这里排好，SSR 和浏览器的顺序才一致。
 * @param filePath - 相对 srcDir 的源文件路径，如 "zhHans/interview-experience/google/index.md"
 * @returns 非公司目录页返回 undefined
 */
export function buildInterviewCompanyNav(srcDir: string, filePath: string): InterviewNav | undefined {
  const company = filePath.match(COMPANY_INDEX)?.[1]
  if (!company) return undefined

  return {
    company: { ...readCompany(srcDir, company), introHref: findCompanyIntro(srcDir, company) },
    items: readCompanyArticles(srcDir, company).sort(
      (a, b) => b.createdDate.localeCompare(a.createdDate) || a.href.localeCompare(b.href),
    ),
  }
}

/** 文件在 git 里最近一次提交的日期；不在 git 仓库里或文件还没提交时返回空字符串 */
const readGitDate = (srcDir: string, file: string): string => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: srcDir, encoding: 'utf-8' }).trim()
  } catch {
    return ''
  }
}

/**
 * 一篇面经的收录日期和最近更新日期。
 * 两个字段都由 update-frontmatter workflow 写入；它的提交没推回 PR 分支就合并了（或 fork 的 PR 推不回去）时会缺，
 * 缺的那个退回 git 里的提交日期，并打警告方便补上。
 */
const readArticleDates = (srcDir: string, file: string): { createdDate: string; lastUpdated: string } => {
  let createdDate = readCreatedDate(file)
  let lastUpdated = readLastUpdated(file)
  if (!createdDate || !lastUpdated) {
    const gitDate = readGitDate(srcDir, file)
    console.warn(`[interviewIndex] ${file} 缺少 createdDate 或 lastUpdated，改用 git 提交日期 ${gitDate || '（无）'}`)
    createdDate ||= gitDate
    lastUpdated ||= gitDate
  }
  return { createdDate, lastUpdated: lastUpdated || createdDate }
}

/**
 * 面经栏目首页的公司列表，每家有面经的公司一行，构建时由 interviewIndex 数据加载器调用。
 * 篇数含阶段子目录，与公司目录页的列表一致；createdDate 取最早一篇的收录日期，lastUpdated 取最新一篇的 lastUpdated。
 * 按 lastUpdated 从新到旧排好，SSR 和浏览器的初始顺序才一致。
 * @param srcDir - VitePress 的 srcDir
 */
export function buildInterviewIndex(srcDir: string): InterviewExperienceItem[] {
  const root = join(srcDir, 'zhHans/interview-experience')
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap(({ name: company }) => {
      const dir = join(root, company)
      const dates = listFiles(dir)
        .filter((file) => file.endsWith('.md') && !NON_ARTICLE.has(basename(file, '.md')))
        .map((file) => readArticleDates(srcDir, join(dir, file)))
      if (dates.length === 0) return []

      const indexFile = join(dir, 'index.md')
      if (!existsSync(indexFile)) console.warn(`[interviewIndex] ${company} 没有 index.md，栏目首页链过去会 404`)
      const { title } = readCompany(srcDir, company)
      const description = (existsSync(indexFile) && readFrontmatterField(indexFile, 'description')) || `${title} 面试经验分享`
      const created = dates.map((date) => date.createdDate).filter(Boolean).sort()
      const updated = dates.map((date) => date.lastUpdated).filter(Boolean).sort()
      return [{
        title,
        description,
        href: `/interview-experience/${company}/`,
        articleCount: dates.length,
        createdDate: created[0] ?? '',
        lastUpdated: updated.at(-1) ?? '',
      }]
    })
    .sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated) || a.title.localeCompare(b.title))
}