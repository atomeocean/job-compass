---
title: Software Engineer NG Onsite Coding
description: Google 应届 Software Engineer Onsite Coding 面试经验
outline: deep
createdDate: 2026-12-22
lastUpdated: 2026-12-22
---
# Google 应届 Software Engineer Onsite Coding 面试经验

<InterviewDetail />

## 面试详情

### Onsite：Coding

[LeetCode 777. Swap Adjacent in LR String](https://leetcode.com/problems/swap-adjacent-in-lr-string/)

在一个由 'L', 'R' 和 'X' 三种字符组成的字符串中，判断是否可以通过将 'XL' 替换为 'LX'，以及将 'RX' 替换为 'XR'，把 start 字符串转换为 end 字符串。

1. 首先实现一个基础解法并处理边界情况。我写了一个 Backtracking 方案并完成了 debug。
2. **Follow-up 1**: 优化上述指数级时间复杂度的 Backtracking 算法。我使用带有 Memoization 的递归 Dynamic Programming 方案将其优化至 O(n^2) 时间复杂度。
3. **Follow-up 2**: 进一步优化至 O(n) 线性时间复杂度。

<ReferenceSource
:sources="[
{
title: 'Google Onsite',
link: 'https://www.1point3acres.com/bbs/thread-1200225-1-1.html',
site: '一亩三分地',
author: '匿名用户-SKPYB',
date: '2026-12-11',
category: '海外面经'
}
]"
/>