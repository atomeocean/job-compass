---
title: L4 Full Stack SDE Power Day
description: Capital One Level 4 Full Stack SDE Power Day面试经验
outline: deep
createdDate: 2026-12-10
lastUpdated: 2026-12-10
---
# Capital One Level 4 Full Stack SDE Power Day面试经验

<InterviewDetail />

## 面试详情

- **面试平台**：除 BQ 外均使用 CodeSignal
- **面试安排**：共四轮，每轮约一小时，按东部时间，可选一天或分两天

面试一共四轮，每轮一个小时，基本会面够一个小时，按东部时间面试，4轮不一定连续，会有lunch break。可以选择同一天会分隔两天面，我是同一天面完。

四个面试官，三个印度人一个美国人，只有一个印度人口音略重，但也能听差不多， 每轮结束会留几分钟，让你也可以问面试官问题。除了bq，其他都是用了codesignal平台。

### 第一轮：BQ

第一轮，bq, 经典三题。challenge status quo, 遇到obstacle, 如何解决，learn sth new

### 第二轮：System Design

第二轮，system design，

Design an online banking application for use in Capital One Bank.

The application should present a Capital One customer with the opportunity to create accounts, deposit/withdraw money, transfer money to Capital One account, exchange money(zelle)

我是先大概列了一下data entity，和能想到的比较重要的 schema，然后画图，过程中也最好和面试官交流，看他想要我们下一步做什么，high level design，画完之后，把每个flow大概解释一下，中间面试官也会问一些问题，比如为什么要用 relation database啊， user sensitive data可以存cloud么。

api design部分，面试官让我挑了两个简单写一下就行，不用一开始全部写完。画图有一点点花时间，不太熟悉那个codesignal 画板。 这轮感觉时间过的很快。

### 第三轮：AI Coding

第三轮， AI coding. 给一个repo，包含前后端。 codesignal平台，内嵌的阉割Claude，比较慢，但是吧，可以用。

两部分，第一部分找bug，readme 里有用户名密码，左侧也有说明是个什么bug,直接复制粘贴到Claude里，就可以找到bug。别忘了确认一下unit test 是不是也增加了这个edge case。具体bug, 是user 有三个role，payer，merchant，admin，按说merchant 应该只能看到给他付款的用户，但是当前他能看到全部payer的付款。code 里面 userid 被delete了，没有传给相应的role， bug claude 就能修。

第二部分，是说设计并实现一个refund，Claude很慢，design都没写出来，大部分就口述吧，主要看怎么用ai 实现新的feature

### 第四轮：Case Study

第四轮， case study，virtual credit card，地理有题目。第一部分就是给一些 card ID，transaction id, 判断true/false.

第二部分是我遇到的是比如visa card length可以是16 或者18，前两位是33， master card 条件也有改变，比如length还是16， 但是前两位是44，或者前四位是xxxx - yyyy (记不清具体数值了)，如何判断是visa还是master， 我就写了一个method。

<ReferenceSource
:sources="[
{
title: 'Capital one level 4 full stack sde power day',
link: 'https://www.1point3acres.com/bbs/thread-1198881-1-1.html',
site: '一亩三分地',
author: '匿名用户-IDAZM',
date: '2026-12-01',
category: '海外面经'
}
]"
/>