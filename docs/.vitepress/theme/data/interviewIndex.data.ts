import { defineLoader, type SiteConfig } from 'vitepress'
// 数据加载器由 Vite 单独打包执行，不经过 config.ts 里的 alias，这里只能用相对路径
import { buildInterviewIndex } from '../../interviewNav'
import type { InterviewExperienceItem } from '../types/interviewExperienceListTypes'

declare const data: InterviewExperienceItem[]
export { data }

/**
 * 面经栏目首页的公司列表，构建时从各公司目录的面经 Markdown 计算，
 * 新增面经或新公司都不用改栏目首页。
 */
export default defineLoader({
  watch: ['../../../zhHans/interview-experience/**/*.md'],
  load(): InterviewExperienceItem[] {
    const { srcDir } = (globalThis as any).VITEPRESS_CONFIG as SiteConfig
    return buildInterviewIndex(srcDir)
  },
})