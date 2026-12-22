---
title: Onsite过经
description: eBay Software Engineer Onsite面试经验
outline: deep
createdDate: 2026-12-22
lastUpdated: 2026-12-22
---
# eBay Software Engineer Onsite面试经验

<InterviewDetail />

## 面试详情

### 第一轮：Coding

[Find the diameter of a binary tree](https://leetcode.com/problems/diameter-of-binary-tree/)（求二叉树的直径）。

Given an array of integers, find the number of distinct pairs whose sum equals k（给定一个整数数组，求和为 k 的不同数对的数量）。

### 第二轮：Coding

验证一个字符串是否符合 Ada 编程语言所允许的整数格式。一个有效的字符串必须满足以下条件之一：

1. 纯十进制数字（包含 0-9，至少一位数字）。
2. 基于特定进制的数字，格式为 base#digits#，其中 base 是 2 到 16 之间的十进制数，digits 必须是该进制下的有效数字（10-15 用 a-f / A-F 表示）。
3. 下划线 _ 可以作为分隔符出现在上述任意一种格式中，在验证时应当被忽略。

**样例**：

- "123_456_789" → true
- "16#123abc#" → true
- "10#123abc#" → false（因为 a, b, c 不是该进制下的有效数字）

### 第三轮：Coding + System Design

给定一个字符串，例如 "this is a tweet! #awesome #lovingit"，返回其中所有的 hashtag 单词，输出：["awesome", "lovingit"]。

**System Design**: 设计一个短链生成器 (URL shortener)，并深入探讨以下内容：

1. 编码方法（Base62 编码方式）
2. 基于哈希（hashing）与基于计数器（counter-based IDs）的 ID 生成方案对比
3. 冲突处理（collision handling）

### 第四轮：OS / Networking

主要考察操作系统（OS）和网络（networking）的基础概念问题。

<ReferenceSource
:sources="[
{
title: 'eBay 面经',
link: 'https://www.1point3acres.com/bbs/thread-1200226-1-1.html',
site: '一亩三分地',
author: '匿名用户-TDT6O',
date: '2026-12-11',
category: '海外面经'
}
]"
/>