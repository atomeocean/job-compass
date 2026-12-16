---
title: OA：合并区间 + AI Assisted Repo
description: Salesforce Software Engineer OA 面试经验
outline: deep
createdDate: 2026-12-02
lastUpdated: 2026-12-02
---
# Salesforce Software Engineer OA 面试经验

<InterviewDetail />

## 面试详情

最近好像是出了新的模式 我看地理的都是两个leetcode 但是我这边变成了一个leetcode 一个AI assited repo

### 第一题：LeetCode

给你两个input array l = [3, 5, 8] r = [4, 6, 9]  分别是interval的left 和 right boundary 让你看看有多少个non overlapping intervals. 比如说上面这个intervals答案应该是3, [3,4][5,6][8,9]

主要的解题思路就是和leetcode [merge interval](https://leetcode.com/problems/merge-intervals/) 差不多 只不过是如果找到重合的 右边界选两个interval里面最小的

### 第二题：AI Assisted Repo

这个是给了你一个repo, 里面通过readme可以大概知道这个api是要干什么 但是现在有一些bug 给了6个testcase failed 的 ai 基本上没有太大用处... 就按照testcase error message看看为什么错了 挺简单的.

<ReferenceSource
:sources="[
{
title: 'Salesforce OA',
link: 'https://www.1point3acres.com/bbs/thread-1199009-1-1.html',
site: '一亩三分地',
author: '匿名用户-T1M1W',
date: '2026-12-01',
category: '海外面经'
}
]"
/>