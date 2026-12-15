---
title: OA 四道题
description: Meta Intern Software Engineer OA面试经验
outline: deep
createdDate: 2026-12-15
lastUpdated: 2026-12-15
---
# Meta Intern Software Engineer OA面试经验

<InterviewDetail />

## 面试详情

- **限时**：70mins（评论区补充）
- **摄像头**：OA有摄像头的（评论区补充）

今天刚做完 Meta 的 OA，趁着还有印象来地里分享一下面经，回馈一下大家。一共四道 coding 题，以下是凭记忆整理的大致题意，不保证所有细节完全一致。

### Q1：Array + Sign / Threshold

比较简单的一道数组遍历题。主要是根据给定的 threshold 进行条件判断，根据数值和 sign 的关系返回 -1、0 或 1。基本上一个 for loop 加几个 if condition 就可以解决，类似 [LC 1822](https://leetcode.com/problems/sign-of-the-product-of-an-array/) 的 sign 判断。

### Q2：Bus Departure Time

给定一个公交车出发时间的 array，以及一个 reference time，时间是 HH:MM 的格式，需要根据当前时间判断之前出发的公交车。

思路就是把所有时间统一转换成分钟数（hour * 60 + minute），然后进行比较和查找。题目背景类似 [LC 2332](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/)，查找部分的思路类似 [LC 981](https://leetcode.com/problems/time-based-key-value-store/)。

### Q3：Matrix Rotation

矩阵旋转题，涉及 diagonal 和 rotation，不是完全标准的矩阵旋转原题，有额外的对角线相关条件。

可以参考 [LC 48 Rotate Image](https://leetcode.com/problems/rotate-image/)，建议提前熟悉一下矩阵旋转、transpose，以及不同位置的 index mapping。

### Q4：Fruit Pairs

一道关于摘水果和水果配对的题。给定一个代表水果的 array，需要根据题目要求判断水果能否组成满足条件的 pairs。

比较类似 [LC 2537 Count the Number of Good Subarrays](https://leetcode.com/problems/count-the-number-of-good-subarrays/) 和 [LC 2341 Maximum Number of Pairs in Array](https://leetcode.com/problems/maximum-number-of-pairs-in-array/)。可以重点复习一下 HashMap、frequency counting 和 sliding window 相关的题。

## 面试体验

整体感觉这套 OA 比较偏 implementation、array manipulation 和一些实际场景下的算法变种，刷题的时候除了记原题，也可以多练习一些变种。

楼主最近在准备面试，非常缺大米，想看看地里其他公司的面经和后续面试经验。如果觉得这个帖子有帮助，麻烦大家动动小手加个米！加米不扣自己的米！

求大米！！！求大米！！！求大米！！！

祝大家 OA 全过，面试顺利，Offer 多多！

<ReferenceSource
:sources="[
{
title: '12/7 Meta 新鲜 OA 四道题面经，求大米！！！',
link: 'https://www.1point3acres.com/bbs/thread-1199832-1-1.html',
site: '一亩三分地',
author: '尴尬的春卷',
date: '2026-12-08',
category: '海外面经'
}
]"
/>