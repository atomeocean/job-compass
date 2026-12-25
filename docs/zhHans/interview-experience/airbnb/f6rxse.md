---
title: Airbnb 社招 OA
description: Airbnb 社招 Software Engineer OA面试经验
outline: deep
createdDate: 2026-12-22
lastUpdated: 2026-12-22
---
# Airbnb 社招 Software Engineer OA面试经验

<InterviewDetail />

## 面试详情

- **面试平台**：CodeSignal
- **时长**：90 分钟

CodeSignal OA，90分钟，是4-level banking system （https://www.1point3acres.com/bbs/thread-1198377-1-1.html）的换壳变种，没有算法考察，edge cases比较多

基本上是常规的banking system，test可能不太一样，写完当前level才能解锁下一个level并且不能修改之前的level

### level 1 - basic workspace system

createWorkspace, topUp, consume

### level 2 - top transactions

每个workspace的transaction是produce+consume，按 transaction降序 ID 升序排序之后输出top N

### level 3 - transfer 和 accept transfer

24hr 之后如果target没有accept，退还credits

### level 4 - merge spaces 和 get credit at a timestamp

merge两个spaces，合并credits，处理取消的transactions，查询一个workspace指定 timestamp 的credit

## 面试结果反馈

没练熟 时间还是有点紧，level4的查询有两个edge cases没改完，550/600 估计挂了

求米求米

<ReferenceSource
:sources="[
{
title: '空气床 OA',
link: 'https://www.1point3acres.com/bbs/thread-1199552-1-1.html',
site: '一亩三分地',
author: 'frozentomato',
date: '2026-12-05',
category: '海外面经'
}
]"
/>