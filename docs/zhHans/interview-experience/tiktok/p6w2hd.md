---
title: TikTok 电面面经
description: TikTok Software Engineer 技术电面面试经验
outline: deep
createdDate: 2026-12-24
lastUpdated: 2026-12-24
---
# TikTok Software Engineer 技术电面面试经验

<InterviewDetail />

## 面试详情

先简单介绍了下背景，接下来2道leetcode 原题

### 第一题：Minimum Window Substring

**[Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/)**: Given a string S and a string T, find the minimum window in S which will contain all the characters in T in complexity O(n).

For example, S = "ADOBECODEBANC", T = "ABC", Minimum window is "BANC".

**Note**: If there is no such window in S that covers all characters in T, return the empty string "". If there are multiple such windows, you are guaranteed that there will always be only one unique minimum window in S.

**Approach**: 经典sliding window，注意什么时候shrink window。最后需要分析复杂度

### 第二题：Top K Frequent Elements

[Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/)

Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.

- **Example 1**: Input: nums = [1,1,1,2,2,3], k = 2 Output: [1,2]
- **Example 2**: Input: nums = [1], k = 1 Output: [1]
- **Example 3**: Input: nums = [1,2,1,2,1,2,3,1,3,2], k = 2 Output: [1,2]
- **Constraints**:
  - `1 <= nums.length <= 10^5`
  - `-10^4 <= nums[i] <= 10^4`
  - `k` is in the range `[1, the number of unique elements in the array]`.
  - It is guaranteed that the answer is unique.

**Approach**: HashMap + Bucket Sort。最后需要分析复杂度

<ReferenceSource
:sources="[
{
title: 'tiktok 电面面经',
link: 'https://www.1point3acres.com/bbs/thread-1200465-1-1.html',
site: '一亩三分地',
author: 'xiaojunji',
date: '2026-12-13',
category: '海外面经'
}
]"
/>