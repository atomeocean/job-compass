---
title: Senior Software Developer Screening挂经
description: Confluent Senior Software Developer 技术电面面试经验
outline: deep
createdDate: 2026-12-14
lastUpdated: 2026-12-15
---
# Confluent Senior Software Developer 技术电面面试经验

<InterviewDetail />

## 面试详情

### 技术电面：Coding

经典的key-value store with a sliding expiration window问题（[Leetcode #981](https://leetcode.com/problems/time-based-key-value-store/)）：

```text
window size = 1 hr
0:00:00 - put("foo", 26)
0:05:00 - put("bar", 42)
0:10:00 - get("foo") => 26, get("bar") => 42, getAverage() => 34
```

用了HashMap存key -> { value, timestamp }，写的basic solution，getAverage遍历所有未过期的key。

写完后自己写了几个test cases发现结果跟预期不同跟interviewer一起debug了两处后，得到想要的结果。

后来讨论了一下如何improve，选择继续用HashMap做key lookup，但是用MinHeap来存timestamps，这样可以把最早过期的keys放在最上面。然后interviewer问有没有更简单的方法，因为timestamp是按ascending order来的，脑子卡住没想到可以直接用array，以为是别的地方还能improve...这个没答上。

## 面试体验

面试官是个白男，全程友好，是pair coding的感觉，然后两天后收到系统拒信。做完oa的一个月之后才有HR来联系，现在已经position closed了 (评论区补充)

<ReferenceSource
:sources="[
{
title: 'IBM/Confluent - Senior Software Developer - Screening挂经',
link: 'https://www.1point3acres.com/bbs/thread-1199741-1-1.html',
site: '一亩三分地',
author: '匿名用户-FN2XV',
date: '2026-12-07',
category: '海外面经'
}
]"
/>