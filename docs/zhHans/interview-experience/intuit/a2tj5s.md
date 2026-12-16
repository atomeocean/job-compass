---
title: 第一轮tech 75min
description: Intuit Senior Software Engineer 技术电面面试经验
outline: deep
createdDate: 2026-12-15
lastUpdated: 2026-12-15
---
# Intuit Senior Software Engineer 技术电面面试经验

<InterviewDetail />

## 面试详情

- **时长**：75min

senior岗位，第一轮75min，sd+coding。

第一轮面试官是很随机的，和你面的team无关。

自己准备whiteboard的工具和coding的ide，然后share screen。

### 第一轮：System Design + Coding

题目是设计一个streaming platform的搜索推荐系统。用户可以根据title，genre，mood搜索，要返回最符合用户需求的结果，结合用户的浏览历史说。这个数据catalog可能会更新很频繁。

你可以想象让你design一个netflix然后重点是叫你设计搜索功能。

设计完了之后叫我针对update catalog并且update search index 编程。

其实我觉得这个的重点是inverted index。就是对每个keyword，map和它相关的list of videos。

**评论区补充**：时间比较紧，感觉主要是high level design然后让我自己看有什么bottleneck 然后自己去deep dive这样子…强调了如果有很多update request要怎么办

## 面试结果反馈

**评论区补充**：两天就给结果了 被降级了 认为我可以从software engineer 2 面 我一看levels.fyi给的好少啊 还不如亚麻🙂

<ReferenceSource
:sources="[
{
title: '直觉 第一轮tech 75min',
link: 'https://www.1point3acres.com/bbs/thread-1199787-1-1.html',
site: '一亩三分地',
author: '匿名用户-IEICU',
date: '2026-12-07',
category: '海外面经'
}
]"
/>