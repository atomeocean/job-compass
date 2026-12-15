---
title: 粉色汽车全套
description: Lyft Software Engineer Onsite面试经验
outline: deep
createdDate: 2026-12-15
lastUpdated: 2026-12-15
---
# Lyft Software Engineer Onsite面试经验

<InterviewDetail />

## 面试详情

### 电面

pagination API

题目已给一个upstream API 按照page id 返回那一页的数据，比如：def fetch(self, page_id) 返回 (items, next_page_id)Upstream 只能按页取数据，你不能改它。

任务是写一个 wrapper，让用户按"个数"取数据。比如def fetch_n(self, n) 每次调用返回接下来最多 n 个还没返回过的元素。

**follow up**：如果upstream有时候会返回error，我们想让wrapper变得robust怎么办？（给之前的wrapper加上retry和error handling就行）

### VO：Laptop轮

- **时长**：1.5小时

Laptop轮是 versioned KV store with a global version

所有 key 共用一个从 1 开始的全局 version。

- PUT：写入后 version 加 1，输出PUT(#v) key = value。
- GET：返回最新值，输出GET key = value。
- GET：返回该 key 中 version ≤ 请求值的最后一次写入的值，输出GET key(#version) = value。
- 找不到时输出 。

main已经写好给出，整体来看跟电面差不多。

没让我测很多edge case，把题目的sample input测完面试官就说可以了。虽然这轮1.5小时时长，最后只用了不到45分钟就结束了。

### VO：SD轮

SD轮就是经典wiki crawler。目标是archive 全部wikipedia 并保证content freshness。有一个primary VM和1000个bot可以使用，bot可以被trust，不会返回malicious content，但是bot可能会随时下线。primary VM要用来coordinate bots

### VO：BQ轮

BQ轮 我看到的面经都表示会被问关于inclusive和diversity的问题，但是我的面试官并没有问。很严肃的烙印，问了：一个challenging project；如何prioritize projects；如何在做project的时候应对obstacle；有没有deliver feature但是customer不喜欢的情况；critical feedback……等等

<ReferenceSource
:sources="[
{
title: '粉色汽车全套',
link: 'https://www.1point3acres.com/bbs/thread-1199780-1-1.html',
site: '一亩三分地',
author: '匿名用户-Q89XZ',
date: '2026-12-07',
category: '海外面经'
}
]"
/>