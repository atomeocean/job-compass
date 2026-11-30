---
title: 2027 PhD SWE Intern 过经及 TL
description: Google 2027 PhD SWE Intern VO + Team Match 面试经验
outline: deep
createdDate: 2026-11-30
lastUpdated: 2026-11-30
---
# Google 2027 PhD SWE Intern VO + Team Match 面试经验

<InterviewDetail />

## 面试详情

楼主在某不知名村校读 CS PhD，目前博四，研究方向是 systems / security。手头已发表 5 篇 paper，还有 1 篇在投、2 篇在写。

### VO 面试

两轮 VO 运气不错，题目都不算难。

**第一轮（Seattle GCP，印度老哥）**：

出了两道题。第一题是 object detection 里的 IoU 算法，给框的坐标算 overlap 和 union 面积来评估模型效果。把 no overlap、full overlap、坐标正负以及 canonicalization 这些 edge case 都讲清楚了，最后漏了 sum 要 normalize，经面试官提醒后补上了。

还剩十多分钟又加了一道 2D prefix sum，[LeetCode 304](https://leetcode.com/problems/range-sum-query-2d-immutable/) 原题，直接秒了。

**第二轮（华人老哥在 MTV）**：

考了经典的餐厅 waitlist 设计，地里有不少类似面经。基础版用 priority queue 找最佳座位分配（比如允许拆分 party 怎么拆，怎么让桌子 waitlist 尽量均衡不要一个大桌排队人数非常多），follow-up 是客人提前取消时怎么快速删除，用 hash map 维护状态加 lazy deletion 就能解决。

整体很简单，就是最后分析复杂度时没先说清楚均摊复杂度，直接按 worst-case 讲了，稍微有点瑕疵。

### Team Match

填完 questionnaire 两周后，有两个 host 约了 call：

**第一个组（GCP Kirkland，白人 host）**：

想让我做 AI sandbox engine 和 LSP protocol。聊下来感觉有点 KPI 面的意思——他其实是拿了另一个 host 的项目过来问，自己对 sandbox 并不太感兴趣；而且听起来 intern 的 project 都很 standalone，彼此比较 isolate，能上真实产品线的概率不大。后面基本就是尬聊，聊完就挂了。

**第二个组（TI Dev Sunnyvale 烙印）**：

做 Google Fleet 集群管理的，项目是优化 Linux kernel 里 networking topology 和 security policy 的查找性能。我一听就挺感兴趣，虽然和自己原本的 direction 不是 100% align，但这个服务最后会热更新到生产集群上，属于 scope 比较大、有实际 impact 的项目。面完我就直接 express interest 了，后来也顺利 match 上。

<ReferenceSource
:sources="[
{
title: 'Google 2027 PhD SWE Intern 过经及 TL',
link: 'https://www.1point3acres.com/bbs/thread-1198370-1-1.html',
site: '一亩三分地',
author: 'hiroki4real',
date: '2026-11-25',
category: '海外面经'
}
]"
/>