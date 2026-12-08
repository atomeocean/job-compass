---
title: Onsite AI Coding
description: Meta DSA Onsite面试经验
outline: deep
createdDate: 2026-12-08
lastUpdated: 2026-12-08
---
# Meta DSA Onsite面试经验

<InterviewDetail />

## 面试详情

地里好像找不到类似的帖子，但是今年 11 月 LZ 的 Meta DSA onsite SQL 就已经改成 AI coding。题比起来之前手搓要难了不少，有很多方向可以发散。

### Onsite：AI Coding

大致题目是关于 fraud，提供了三个 table，分别是不同 platform 的 report data、model data、experiment logging data。需要自己在第一个 table 里找到 report 下降的 platform，分析为什么下降。

其中第一个 table 和第二个 table 并没有可以 join 的 key，有非常多的 assumptions 需要和面试官沟通。

第一个问题是说发现4月的report 数量比1月要低不少，什么原因。需要做segmentation 找到具体哪个platform 变化比较大，具体是在哪个fraud type，然后去第二个table里找每个月的model classification 的case 数量 （这里没有platform 的信息，也没有primary key）需要自己给出假设，然后再去看到第三个table 分析 是 model 的影响还是experiment 的影响。

## 面试体验

不巧的是，LZ 遇到了一个国人面试官，全程不给提示，英文还有点难听懂。

个人感觉是比之前的 coding 难不少，主要是没有明确的问题和答案，核心是要多和面试官沟通找到他想看的分析方向……

## 面试结果反馈

后面 HR 给 feedback，也是挂在这一轮。

<ReferenceSource
:sources="[
{
title: '买他 最最最新 AI Coding',
link: 'https://www.1point3acres.com/bbs/thread-1199021-1-1.html',
site: '一亩三分地',
author: '匿名用户-2FJHT',
date: '2026-12-01',
category: '海外面经'
}
]"
/>