---
title: SE 社招 OA
description: Microsoft 社招 Software Engineer OA面试经验
outline: deep
createdDate: 2026-12-09
lastUpdated: 2026-12-09
---
# Microsoft 社招 Software Engineer OA面试经验

<InterviewDetail />

## 面试详情

### 第一题

第一题是[house robber](https://leetcode.com/problems/house-robber/)的变种，需要加上质数相关的逻辑，如下

**Problem Description**

A traveler moves through cities represented by an array of integers, where each integer indicates the money spent (negative) or earned (positive) in that city per day. The journey starts at city 0 and ends at city (n-1). The traveler can move to either an adjacent city or a city that is p steps away, where p is any prime number ending in 3.

Determine the maximum money the traveler can have at the end of the journey.

**Example**

cities = [0, 100, 200, -500, -100, -150, -50]

The optimal journey results in a total amount of 100.

The traveler starts from the 0th city, moves to the 1st and earns 100, moves to 2nd city to get 100 + 200 = 300, then to the 2 + 3 = 5th city to get 300 + (-150) = 150, then to the 6th city, to get 150 + (-50) = 100.

The traveler only moves to (i+1)th or (i+3)th cities since 3 is the only prime that ends with the digit 3 in the range of the array cities.

**Function Description**

Complete the function optimalJourneyTotal in the editor with the following parameters:

- int cities[n]: cities[i] represents the amount of money earned or spent in the ith city. Returns int: the maximum amount of money at the end of the journey.

**Constraints**
- (1 <= n <= 10^4)
- (-10^4 <= cities[i] <= 10^4)
- (cities[0]=0)

### 第二题

第二题就是[LC 2560](https://leetcode.com/problems/house-robber-iv/)换个壳

<ReferenceSource
:sources="[
{
title: '巨硬家OA',
link: 'https://www.1point3acres.com/bbs/thread-1199027-1-1.html',
site: '一亩三分地',
author: 'fir925',
date: '2026-12-01',
category: '海外面经'
}
]"
/>