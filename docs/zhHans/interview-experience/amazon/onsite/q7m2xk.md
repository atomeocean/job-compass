---
title: EC2 Onsite 挂经
description: Amazon EC2 Software Development Engineer Onsite面试经验
outline: deep
createdDate: 2026-12-09
lastUpdated: 2026-12-09
---
# Amazon EC2 Software Development Engineer Onsite面试经验

<InterviewDetail />

## 面试详情

- **团队**：EC2

### 店面

店面是一道[Course Schedule](https://leetcode.com/problems/course-schedule/)变形题 然后问了主观能动性的一个behavior question（大概是问在没有被指导的情况下怎么主动去做一些事情）。

然后recruiter告知进入Onsite。

### Onsite 第一轮：Coding + Behavior

第一轮题目是[Merge K linked lists](https://leetcode.com/problems/merge-k-sorted-lists/)的变形题，我用heap写了个答案之后问有没有另一种解法，然后我写了两两merge的算法。

Behavior问如何处理冲突。

### Onsite 第二轮：Behavior + System Design

第二轮，behavior是customer obsession。

然后是System Design，设计一个Ad click aggregator，我看了Hellointerview上这一篇，但基本写的是标准的client + api gateway + ... 的方式。面试官说那些不用写，让我去写怎么设计OLAP就行（正好hellointerview没讲这部分😂），然后我硬着头皮说了一些计算mean，P95，P99，还有根据地域归类的统计。

### Onsite 第三轮：Behavior + Coding

第三轮，behavior是怎么规划一个长任务（而且给的任务比较ambiguous）。

coding是实现画图程序里的填充，其实就是[number of islands](https://leetcode.com/problems/number-of-islands/)的变种题。有点像[腐烂橘子](https://leetcode.com/problems/rotting-oranges/)。

### Onsite 第四轮：Behavior + Coding

第四轮，behavior是讲一次在信息不全时怎么做决定。

coding是一个stack题，类似于[basic calculator ii](https://leetcode.com/problems/basic-calculator-ii/).

## 面试结果反馈

面试完自我感觉SD是挂了。然后recruiter给发反馈说也是这样。

<ReferenceSource
:sources="[
{
title: 'Amazon EC2 Onsite 挂经',
link: 'https://www.1point3acres.com/bbs/thread-1198898-1-1.html',
site: '一亩三分地',
author: '匿名用户-R8RGR',
date: '2026-12-01',
category: '海外面经'
}
]"
/>