import { defineConfig, UserConfig } from 'vitepress'
import { generateSidebar } from 'vitepress-sidebar'
import { withMermaid } from "vitepress-plugin-mermaid";
import { bilibiliIconSvg } from '../assets/svg/icon-svg'
import { vitePressI18nOptions } from './i18n.config';
import { withI18n } from "vitepress-i18n";
import {
  GitChangelog,
  GitChangelogMarkdownSection,
} from '@nolebase/vitepress-plugin-git-changelog/vite';
import { allContributors } from "../_data/contributors";
import { aiContributors } from "./theme/constants/aiContributors";
import { communityContributors } from "./theme/constants/communityContributors";
import {
  InlineLinkPreviewElementTransform
} from "@nolebase/vitepress-plugin-inline-link-preview/markdown-it";
import {alias} from "./alias.ts";
import { buildInterviewCompanyNav, buildInterviewNav, buildInterviewSectionList } from './interviewNav';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// 默认语言为简体中文
const defaultLocale: string = 'zhHans';
const supportLocales: string[] = [defaultLocale, 'en', 'es', 'fr'];

/**
 * sidebar公共配置
 * [vitepress-sidebar](https://github.com/jooy2/vitepress-sidebar)
 */
const commonSidebarConfig =  {
  debugPrint: true,
  collapsed: false,
  collapseDepth: 1, // 初始情况下 只把根目录的文件夹展开
  capitalizeFirst: true,
  useTitleFromFileHeading: true,
  useTitleFromFrontmatter: true,
  useFolderTitleFromIndexFile: true,
  sortMenusByFrontmatterOrder: true,
  // 代理指令文件，不是站点内容
  excludePattern: ['CLAUDE.md'],
};

const vitePressSidebarOptions = [
  ...supportLocales.map((lang) => {
    return {
      ...commonSidebarConfig,
      documentRootPath: `/docs/${lang}`,
      resolvePath: defaultLocale === lang ? '/' : `/${lang}/`,
      ...(defaultLocale === lang ? {} : { basePath: `/${lang}/` })
    };
  })
];


const INTERVIEW_SOURCE_TYPES = ['original', 'repost', 'unknown']

/**
 * 读取面经页面的来源类型，供 InterviewDetail 标签和 OriginalStatement 卡片使用。
 * 面经 JSON 的 sourceType 是唯一来源；JSON 缺失、字段缺失或取值不合法都按 unknown 处理（不显示标签和声明）
 * @param filePath - 相对 srcDir 的源文件路径，如 "zhHans/interview-experience/google/12ab56.md"
 * @returns 非面经文章页返回 undefined
 */
const readInterviewSourceType = (srcDir: string, filePath: string): string | undefined => {
  const match = filePath.match(/^zhHans\/interview-experience\/(.+)\.md$/)
  if (!match || /(^|\/)(index|overview)$/.test(match[1])) return undefined

  const jsonPath = join(srcDir, 'assets/json/interview-experience', `${match[1]}.json`)
  if (!existsSync(jsonPath)) {
    console.warn(`[sourceType] ${filePath} 缺少对应的面经 JSON：${jsonPath}`)
    return 'unknown'
  }
  try {
    const { sourceType } = JSON.parse(readFileSync(jsonPath, 'utf-8'))
    return INTERVIEW_SOURCE_TYPES.includes(sourceType) ? sourceType : 'unknown'
  } catch (error) {
    console.warn(`[sourceType] 无法解析 ${jsonPath}：${error}`)
    return 'unknown'
  }
}

/** 转载面经 JSON 里的原帖链接 source.link；读不到时返回空字符串（JSON 缺失或损坏已由 readInterviewSourceType 报警告） */
const readInterviewSourceLink = (srcDir: string, filePath: string): string => {
  const match = filePath.match(/^zhHans\/interview-experience\/(.+)\.md$/)
  if (!match) return ''
  try {
    const { source } = JSON.parse(readFileSync(join(srcDir, 'assets/json/interview-experience', `${match[1]}.json`), 'utf-8'))
    return typeof source?.link === 'string' ? source.link.trim() : ''
  } catch {
    return ''
  }
}

// https://vitepress.dev/reference/site-config
const vitePressConfig: UserConfig = {
  title: 'Atomeocean Job Compass',
  description: 'Atomeocean找工作指南',
  head: [
    // google ads
    ['script', {
      async: 'async',
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5598390904013681',
      crossorigin: 'anonymous',
    }],
    // Google Analytics job compass
    [
      'script', {
      async: '',
      src: `https://www.googletagmanager.com/gtag/js?id=G-SRCPQ5ZNN8`
    }
    ],
    [
      'script',
      {},
      `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-SRCPQ5ZNN8');
      `
    ],
    // Cloudflare Web Analytics
    ['script', {
      defer: 'defer',
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      'data-cf-beacon': '{"token": "dabc2b0ba1a348199ab321006fdcb406"}'
    }],
    ['script', {
      defer: 'defer',
      src: 'https://cloud.umami.is/script.js',
      'data-website-id': 'f96064e8-353c-4979-9ad0-ad33ffa0060c'
    }]
  ],
  // CLAUDE.md 是给编码代理看的目录级说明，不参与站点构建
  srcExclude: ['**/CLAUDE.md'],
  rewrites: {
    'zhHans/:rest*': ':rest*'
  },
  vite: {
    resolve: {
      alias, // 引入路径别名
    },
    css: {
      preprocessorOptions: {
        // 用 sass-embedded 的新编译 API，旧的 legacy JS API 会在 Dart Sass 2.0 移除
        scss: { api: 'modern-compiler' },
      },
    },
    optimizeDeps: {
      // mermaid 11.17 起依赖 CommonJS 包 fastdom，vitepress-plugin-mermaid 自带的预构建清单里没有它，
      // 不预构建的话 docs:dev 下浏览器会报 "fastdom does not provide an export named 'default'"，整站白屏
      include: ['mermaid > fastdom', 'mermaid > fastdom/extensions/fastdom-promised.js'],
      exclude: [
        '@nolebase/vitepress-plugin-inline-link-preview/client',
        'vitepress'
      ],
    },
    ssr: {
      noExternal: [
        '@nolebase/ui',
        '@nolebase/vitepress-plugin-inline-link-preview',
      ],
    },
    plugins: [
      // 集成git记录插件
      GitChangelog({
        repoURL: () => 'https://github.com/atomeocean/job-compass',
        mapAuthors: [...allContributors, ...communityContributors, ...aiContributors]
      }),
      GitChangelogMarkdownSection({
        sections: {
          // 隐藏git历史修改记录和贡献者列表，只在文章上方展示贡献者列表
          disableChangelog: true,
          disableContributors: true,
        },
      }),
    ],
  },
  themeConfig: {
    search: {
      provider: 'local',
    },

    // https://vitepress.dev/reference/default-theme-config#lastupdated
    lastUpdated: {
      text: 'Updated at',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'medium'
      }
    },

    // https://github.com/jooy2/vitepress-sidebar
    sidebar: generateSidebar(vitePressSidebarOptions),
    socialLinks: [
      { icon: 'github', link: 'https://github.com/atomeocean/job-compass' },
      { icon: 'youtube', link: 'https://www.youtube.com/@atomeocean' },
      { icon: 'x', link: 'https://x.com/atomeocean' },
      { icon:
          {
            svg: bilibiliIconSvg
          },
        link: 'https://space.bilibili.com/12071489'
      }
    ],
    sitemap: {
      hostname: 'https://jobcompass.atomeocean.com/'
    }
  },
  // https://github.com/emersonbottero/vitepress-plugin-mermaid
  mermaid:{
    //mermaidConfig !theme here works for light mode since dark theme is forced in dark mode
  },
  markdown: {
    config: (md) => {
      md.use(InlineLinkPreviewElementTransform)
      // 创建 markdown-it 插件
      md.use((md) => {
        // 在markdown文档渲染时，将页面统计组件拼接到h1标题下
        md.renderer.rules.heading_close = (tokens, idx, options, env, slf) => {
          let htmlResult = slf.renderToken(tokens, idx, options)
          if (tokens[idx].tag === 'h1') htmlResult += `<DocTitleMeta />`
          return htmlResult
        }
      })
    }
  },
  ignoreDeadLinks: true,
  transformPageData(pageData, { siteConfig }) {
    // 面经栏目页的公司列表按目录生成，不再在 index.md 里手写；docs:dev 下只改面经不会刷新，要重启
    const sectionItems = buildInterviewSectionList(siteConfig.srcDir, pageData.filePath)
    if (sectionItems) {
      pageData.frontmatter.interviewItems = sectionItems
      return
    }

    // 公司目录页就是这家公司的面经列表：侧栏和大纲都用不上，和文章页一样不显示站点侧栏。
    // index.md 只是列表的壳，它的提交人不是面经作者，所以不显示贡献者；「更新于」取最新一篇面经的收录日期
    const companyNav = buildInterviewCompanyNav(siteConfig.srcDir, pageData.filePath)
    if (companyNav) {
      pageData.frontmatter.sidebar = false
      pageData.frontmatter.aside = false
      pageData.frontmatter.contributors = false
      pageData.frontmatter.interviewNav = companyNav
      pageData.frontmatter.lastUpdated = companyNav.items[0]?.createdDate || pageData.frontmatter.lastUpdated
      // 组件由页面自己引入，漏了 import 时标签会被当成未知元素，页面上同样什么都没有
      if (!/import CompanyInterviewList[\s\S]*<CompanyInterviewList/.test(readFileSync(join(siteConfig.srcDir, pageData.filePath), 'utf-8'))) {
        console.warn(`[interviewCompany] ${pageData.filePath} 没有引入并使用 <CompanyInterviewList />，页面上不会列出面经`)
      }
      return
    }

    const sourceType = readInterviewSourceType(siteConfig.srcDir, pageData.filePath)
    if (!sourceType) return
    // 只是把 JSON 的值带进页面数据，方便组件在 SSR 时读取；md frontmatter 里手写的 sourceType 会被覆盖
    pageData.frontmatter.sourceType = sourceType
    // 面经文章页不显示站点侧栏（用 sidebar: false，不用 layout: page，后者会丢掉 vp-doc 样式和 doc-* 插槽），
    // 回到同公司其他面经靠面包屑和「本公司面经」抽屉，数据在这里一并生成
    pageData.frontmatter.sidebar = false
    pageData.frontmatter.interviewNav = buildInterviewNav(siteConfig.srcDir, pageData.filePath)

    const markdown = readFileSync(join(siteConfig.srcDir, pageData.filePath), 'utf-8')
    const hasReferenceSource = markdown.includes('<ReferenceSource')
    if (sourceType === 'repost' && !hasReferenceSource) {
      console.warn(`[sourceType] ${pageData.filePath} 标为 repost，但正文没有 <ReferenceSource>`)
    }
    if (sourceType === 'original' && hasReferenceSource) {
      console.warn(`[sourceType] ${pageData.filePath} 标为 original，但正文写了 <ReferenceSource>`)
    }
    // 信息卡的「查看原帖」读 JSON 的 source.link，它应与正文 <ReferenceSource> 里的链接一致
    if (sourceType === 'repost') {
      const sourceLink = readInterviewSourceLink(siteConfig.srcDir, pageData.filePath)
      if (!sourceLink) {
        console.warn(`[source] ${pageData.filePath} 标为 repost，但 JSON 没有 source.link`)
      } else if (hasReferenceSource && !markdown.includes(sourceLink)) {
        console.warn(`[source] ${pageData.filePath} JSON 的 source.link 与正文 <ReferenceSource> 的链接不一致`)
      }
    }
  }
};

export default defineConfig(
  withI18n(
    withMermaid(vitePressConfig),
    vitePressI18nOptions
  ),
);
