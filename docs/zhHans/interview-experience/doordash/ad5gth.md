---
title: Code Craft 电面
description: DoorDash Senior 后端 SDE 电面面试经验
outline: deep
createdDate: 2026-12-09
lastUpdated: 2026-12-09
---
# DoorDash Senior 后端 SDE 电面面试经验

<InterviewDetail />

## 面试详情

刚面完 DoorDash 的后端电面，趁热来地里回馈一下

前面 5 分钟各自简单 intro 了一下，然后直接开题。

### Coding 题目

题目大概是做一个仓库拣货优先级的 API（Implement a warehouse order prioritization API）：输入一个仓库 ID，调外部服务拿订单列表和每个单子的骑手 ETA，返回最优先要打包的 2 个订单（Return the top 2 orders to collect based on earliest ETA）。

### Follow-up

写完基础版本之后，后面大部分时间都在顺着代码深挖 follow-up，一层套一层，大概聊了这几个方向：
- ETA 获取失败时，最终返回结果需要如何处理该订单？
- 抛开算法，工程上怎么提速. 还有如果加缓存的话会有什么隐患
- 多线程并发查询 ETA 时，如何处理线程池和超时？并发之后怎么进一步压低 P99/P99.9 延迟
- 最后让现场把串行查 ETA 的代码改成多线程并发版本。

## 面试体验

最后留了 5 分钟 Q&A，面试官人很 nice，一直在引导思考，体验挺好的。祝大家找工顺利，求加米！

<ReferenceSource
:sources="[
{
title: 'Doordash code craft - sr sde 后端岗 求米!',
link: 'https://www.1point3acres.com/bbs/thread-1198907-1-1.html',
site: '一亩三分地',
author: '匿名用户-XOLZU',
date: '2026-12-01',
category: '海外面经'
}
]"
/>