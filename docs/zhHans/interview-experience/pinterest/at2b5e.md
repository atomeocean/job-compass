---
title: MLE 店面
description: Pinterest MLE 电面面试经验
outline: deep
createdDate: 2026-12-17
lastUpdated: 2026-12-17
---
# Pinterest MLE 电面面试经验

<InterviewDetail />

## 面试详情

recruiter在LinkedIn上找过来的，问我要不要聊聊。本来这阵子没打算动，组里项目刚收尾，想着顺便看看外面什么行情，就答应了。recruiter call 聊了下为啥想换、期望level，过了没几天约了店面。

店面一个小时，大半是coding，最后留了一段问ML基础。

### Coding

coding是 pin board connectivity，不过题面包装成了 group 和 element：给一个 dictionary，key 是 group id，value 是这个 group 里的 elements，一个 element 可以出现在好几个 group 里。同一个 group 里的算直接相关，能通过别的 element 串起来的也算相关，题面里还顺带定义了 distance，同组是1，连不上是0。第一问是写个 class，输入这个 mapping，判断两个 element 连不连通。

一开始有点想复杂了，后来还是老老实实把 element 和 group 建图，BFS 过一遍，最后讲了下时间空间复杂度。整体不难，题面那个 relation 的定义读清楚就行。

### ML 基础

**ML 基础三个问题**：bias variance 解释一下，gradient vanishing 更容易发生在浅层还是后面的层，logistic regression 是什么。都很基础，但我这一轮真的是全程人机+挤牙膏，平时天天调模型，自己听着都尴尬。

## 面试结果反馈

面完 recruiter 说还在等 feedback，心里没底。想问问大家，pin 家 MLE 过了店面之后 onsite 是不是基本都是 ML design？

<ReferenceSource
:sources="[
{
title: '拼趣 MLE 店面面经',
link: 'https://www.1point3acres.com/bbs/thread-1200161-1-1.html',
site: '一亩三分地',
author: '匿名用户-JDCTT',
date: '2026-12-10',
category: '海外面经'
}
]"
/>