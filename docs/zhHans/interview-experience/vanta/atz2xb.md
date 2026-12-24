---
title: Senior SDE Onsite 挂经
description: Vanta Senior SDE 5轮 Onsite 面试经验
outline: deep
createdDate: 2026-12-24
lastUpdated: 2026-12-24
---
# Vanta Senior SDE 5轮 Onsite面试经验

<InterviewDetail />

## 面试详情

vanta senior SDE 5 轮 virtual onsite 如下

### Day 1

#### Round 1 System Design 60min

Design system to measure

- Daily active users (DAU) and monthly active users (MAU)
- Most commonly viewed pages (by url)
- User subscription funnel success rate. E.g. number of users who successfully purchase a subscription divided by number of users who start to purchase a subscription

这一轮有聊到fixed window or tumbling window，streaming，bitset，reconciliation等等

#### Round 2 Vanta Principle 30min

这一轮是问答环节，和一般的behavior round 不太一样。问了如下问题

- 如何使用AI
- how to handle conflicts during PR review?
- how to handle project with zero requirements?

#### Round 3 HM project deep dive 60 min

- 如何使用AI
- 深入聊一个project

### Day 2

#### Round 4 Backend coding 90min

题目是实现类似于Uniq的command，需要对输入（stdin或者文件）做全局的line level去重，需要按顺序输出unique lines。第一部分是可以放到内存里，第二部分是考虑放不进去内存的解法。

#### Round 5 AI Coding 60min

这一轮给了一个repo，是在codepad里面的，可以选择codex cli或者claude cli。代码1200行左右，用户可以通过一些API来对文件进行CRUD操作，例子如下。

- /get/ducoments - list documents
- /get/document/{docId} - get a document
- and more

主要的components包括authentication，APIs，SQL DB etc。现在要增加access control。我做了两个part

- 增加基本的access control，扩展代码库实现基本的access control，read和edit权限，data model，API for permission management，等等。
- 实现类似tree的access control model。doc owner can share edit or read permission, only editor can share edit or read permission. Once someone's permission is revoked, all the node in the subtree will lose access.

## 面试体验

面试体验还可以，面试官基本态度都挺不错的，面试邀请基本都有面试官linkedin分享出来，这一点挺好。没碰到一个印度人，有2个韩国女的。

很漫长的流程，一开始和我说只有两轮还是三轮，最后变成5轮，面完很心累不想干了，就想回国躺平得了...

求米！

<ReferenceSource
:sources="[
{
title: 'Vanta 5轮大概率挂经求米',
link: 'https://www.1point3acres.com/bbs/thread-1200506-1-1.html',
site: '一亩三分地',
author: '匿名用户-HBY9N',
date: '2026-12-14',
category: '海外面经'
}
]"
/>