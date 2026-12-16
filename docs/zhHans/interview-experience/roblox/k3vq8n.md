---
title: Principal Onsite Coding
description: Roblox Principal Software Engineer Onsite Coding面试经验
outline: deep
createdDate: 2026-12-16
lastUpdated: 2026-12-16
---
# Roblox Principal Software Engineer Onsite Coding面试经验

<InterviewDetail />

## 面试详情

- **考试平台**：CodeSignal
- **编程语言**：C++
- **题库**：地里有的（评论区补充）

Roblox Principal level 的 onsite coding 轮。我用 C++，从读题到把 Match 3（三消游戏） 的基础题和 follow-up 跑过，大概 35 分钟。

### 基础题

基础题是找三消匹配。 给一个二维棋盘，找出横向和纵向连续至少三个相同值的段（尽量不要把3写死，用一个const hold这个数字改需求的时候比较灵活）。逐行扫一遍，再逐列扫一遍，时间复杂度跟格子数成正比。输出有顺序要求，横向匹配放前面，纵向放后面。

### Follow-up

Follow-up 是消除加下落。 在原棋盘上先标记所有要消的格子，再一起清空。这样横竖交叉也算得对，边找边消容易漏。接着每列从底往上把剩下的棋子压到底，上面补 0。这问只做一轮，下落后就结束。

## 面试体验

这场最坑的是 CodeSignal editor。 有typo的时候，编译输出里的行号跟编辑器对不上，warning 和 error 又挤在一起。我一开始盯着前面的 warning，以为是类型问题，绕了几分钟。真遇到这种情况，可以先找到标着 error 的那段，对着它贴出来的代码和列号仔细看。

回头看，最理想是先把逻辑和输出想清楚，写完手推一两个小例子，再扫一遍括号和下标，争取第一次跑就过。尤其是同一个小错反复改、反复跑，我觉得很容易丢分，也会挤掉 follow-up 的时间。

<ReferenceSource
:sources="[
{
title: 'Roblox Onsite Principal Coding 面经',
link: 'https://www.1point3acres.com/bbs/thread-1200083-1-1.html',
site: '一亩三分地',
author: '匿名用户-NCBSD',
date: '2026-12-09',
category: '海外面经'
}
]"
/>