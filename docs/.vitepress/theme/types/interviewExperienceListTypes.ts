/**
 * InterviewExperienceList 组件的数据类型。
 * 条目由 docs/.vitepress/interviewNav.ts 的 buildInterviewSectionList 在构建时按公司目录生成，
 * 经 transformPageData 放进栏目页的 frontmatter.interviewItems。
 */
export interface InterviewExperienceItem {
  /** 公司名（来自公司 index.md 的 frontmatter title，缺省为目录名） */
  title: string;
  /** 简介（来自公司 index.md 的 frontmatter description，缺省为「<title> 面试经验分享」） */
  description: string;
  /** 公司目录入口，如 "/interview-experience/amazon/" */
  href: string;
  /** 该公司目录下的面经篇数（含阶段子目录） */
  articleCount: number;
  /** 最近一篇面经的 lastUpdated（YYYY-MM-DD） */
  lastUpdated: string;
  /** 最早一篇面经的 createdDate，即收录时间（YYYY-MM-DD） */
  createdDate: string;
}
