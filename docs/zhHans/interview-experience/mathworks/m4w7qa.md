---
title: OA 面经
description: MathWorks 应届 Software Engineer OA面试经验
outline: deep
createdDate: 2026-12-17
lastUpdated: 2026-12-17
---
# MathWorks 应届 Software Engineer OA面试经验

<InterviewDetail />

## 面试详情

- **面试感受**：Neutral

### Minimum Cost to Traverse a Ring

给定一个数组 cost，其中 cost[i] 表示从元素 i 移动到其相邻元素（顺时针或逆时针）的开销。所有元素按环形排列，即第一个元素和最后一个元素也是相邻的。同时给定一个 requests 数组，表示我们需要按顺序访问的元素。初始位置在元素 1，可以顺时针或逆时针移动。要求计算按给定顺序完成所有 requests 的最小总开销。

1. 元素数量：约 2000
2. requests 数量：最多 10^5

### Minimum Time to Schedule a Meeting

给定一个表示所有人日程安排的字符串数组，每个字符串的格式类似于 "Alex work 01:00 13:30"，表示 Alex 在 01:00 到 13:30（闭区间）期间因工作处于忙碌状态。同一个人可以有多条忙碌时间段的记录，也存在其他人的忙碌记录。另外给定一个整数 k，代表需要安排的会议时长。要求找到一个最早的会议开始时间，满足以下条件：

1. 所有人在此会议期间都有空
2. 会议时长恰好为 k
3. 会议必须在同一天内开始并结束
4. 如果不存在满足条件的会议时段，则返回 -1
5. 日程记录条目数量最多为 10^5

### Minimum Diameter of a Tree After Removing Exactly K Nodes

给定一棵拥有 n 个节点的树（节点编号从 0 到 n-1），一个整数 k，以及代表树中边的数组。我们需要通过恰好删除 k 个叶子节点，来最小化剩余树的直径（diameter）。需要注意的是，删除一个叶子节点后，它的父节点可能会变成新的叶子节点，从而也可以在后续步骤中被删除。也就是说，删除过程可以迭代进行。要求计算在恰好删除 k 个节点后，剩余树的最小可能直径。

<ReferenceSource
:sources="[
{
title: 'MathWorks Online Assessment 面经',
link: 'https://www.1point3acres.com/bbs/thread-1200181-1-1.html',
site: '一亩三分地',
author: '匿名用户-P1SOA',
date: '2026-12-10',
category: '海外面经'
}
]"
/>