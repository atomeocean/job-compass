---
title: System Coding Onsite
description: Rubrik 社招 Software Engineer Onsite面试经验
outline: deep
createdDate: 2026-12-18
lastUpdated: 2026-12-18
---
# Rubrik 社招 Software Engineer Onsite面试经验

<InterviewDetail />

## 面试详情

### Round 1: Multithreading / Distributed Systems

用 Java 设计并实现一个线程安全的 Lease Manager。

Lease Manager 用于管理对共享资源的访问。在任何时间点，对于某个特定的资源，只能有一个 client 持有其 lease。

### Round 2: Multithreading / Distributed Systems

实现一个 colored rooted tree（有根染色树）。树中除了根节点外，每个节点都有且仅有一个父节点。

染色规则如下：

1. 节点初始没有颜色。
2. 如果一个节点没有被显式分配颜色，它会继承其父节点的有效颜色（effective color）。
3. 显式分配的颜色会覆盖任何继承而来的颜色。

**Follow-up**：

1. 如何将这棵树扩展（Scale）到 10 million（一千万）个节点？

<ReferenceSource
:sources="[
{
title: 'Rubrik System Coding 面经',
link: 'https://www.1point3acres.com/bbs/thread-1200167-1-1.html',
site: '一亩三分地',
author: '匿名用户-BGCSR',
date: '2026-12-10',
category: '海外面经'
}
]"
/>