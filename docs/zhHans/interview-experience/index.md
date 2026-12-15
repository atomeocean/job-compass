---
title: 面试经验
createdDate: 2025-08-05
lastUpdated: 2026-12-15
layout: page
sidebar: false
---
<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import InterviewExperienceList from '@ao-components/InterviewExperienceList.vue'

// 公司列表由 config.ts 的 transformPageData 在构建时按公司目录生成（interviewNav.ts 的 buildInterviewSectionList），
// 新增面经或公司都不用改这个文件
const { frontmatter } = useData()
const interviewItems = computed(() => frontmatter.value.interviewItems ?? [])
const totalArticles = computed(() => interviewItems.value.reduce((sum, i) => sum + i.articleCount, 0))
const latestUpdate = computed(() => interviewItems.value.map(i => i.lastUpdated).sort().at(-1))
</script>

<div class="ie-page">
  <div class="ie-page__header">
    <div>
      <h1 class="ie-page__title">面试经验分享</h1>
      <p class="ie-page__stats">{{ interviewItems.length }} 家公司 · {{ totalArticles }} 篇面经 · 最近更新 {{ latestUpdate }}</p>
    </div>
    <div class="ie-page__actions">
      <a href="/guide/interview-experience-utils/contributing.md"><el-button>投稿手册</el-button></a>
      <a href="/guide/interview-experience-utils/contributing.md"><el-button type="primary">投稿面经</el-button></a>
    </div>
  </div>

  <InterviewExperienceList :items="interviewItems" />
</div>

<style scoped>
.ie-page {
  max-width: 1152px;
  margin: 0 auto;
  padding: 48px 32px 96px;
}

.ie-page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.ie-page__title {
  margin: 0;
  font-size: 30px;
  line-height: 40px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.ie-page__stats {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.ie-page__actions {
  display: flex;
  gap: 10px;
  align-items: center;
  padding-top: 6px;
}

.ie-page__actions a {
  text-decoration: none;
}
</style>
