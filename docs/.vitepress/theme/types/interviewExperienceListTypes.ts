/**
 * InterviewExperienceList 组件的数据类型。
 * 条目由 interviewIndex 数据加载器在构建时生成（见 interviewNav 的 buildInterviewIndex）。
 */
export interface InterviewExperienceItem {
  /** 公司名（来自公司 index.md 的 frontmatter title，缺省为目录名） */
  title: string;
  /** 简介（来自公司 index.md 的 frontmatter description，缺省为「<公司名> 面试经验分享」） */
  description: string;
  /** 公司目录页的路由，如 "/interview-experience/amazon/" */
  href: string;
  /** 该公司目录下的面经篇数，含阶段子目录 */
  articleCount: number;
  /** 各篇面经 lastUpdated 中最新的一个（YYYY-MM-DD），由 update-frontmatter workflow 写入 */
  lastUpdated: string;
  /** 最早一篇面经的 createdDate，即收录时间（YYYY-MM-DD） */
  createdDate: string;
}
