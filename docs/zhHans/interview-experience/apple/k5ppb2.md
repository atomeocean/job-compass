---
title: Video Computer Vision 组应届机器学习工程师面经
description: Apple Video Computer Vision 组 Technical Screen 加 7 轮 VO 面试经验
outline: deep
createdDate: 2026-12-22
lastUpdated: 2026-12-23
---
# Apple Video Computer Vision 组应届机器学习工程师面经

<InterviewDetail />

## 面试详情

月初面了苹果 Video Computer Vision 组，今天收到了拒信，在这里分享一下面试流程。

### Technical Screen

HR 和我说会聊简历，但其实大部分时间都在做一道 LeetCode 题。

题目类似 LeetCode 222：
1. 写代码判断一个节点是否存在；
2. 计算 complete binary tree 的大小。

因为是 complete binary tree，第一题存在 O(log n) 的算法，第二题存在 O(log² n) 的算法。

### VO

VO 包含 7 个面试，中间几乎没有休息时间。

**一面**：Job talk，时长 30～40 分钟，谈一个和工作岗位相关的内容。

**二面**：主要是聊天加做一道题。题目是如何随机生成一些点，并做一些简单的 scale、translation 操作，再用一个平面去 fit 这些点。

**三面**：主要是聊天加做题。题目是给定相机内参和外参，判断一个 3D 点能否被相机看到。

**四面**：聊了一些 ML、NeRF 相关内容。

**五面**：聊了一些 BQ，做了一道简单的 serialize、deserialize binary tree 题目，并有一些 follow-up。

**六面**：主要是聊天，并写了一个简单的 3D Gaussian Splatting。主要涉及 3DGS 的 rasterization、排序，以及计算 pixel 上的 opacity。

**七面**：和 manager 以及 skip manager 面试，讨论了一个产品设计问题。题目是如何使用苹果的产品得到一个人穿的鞋的大小。

## 面试体验

整个招聘流程在一天内完成。个人感觉这是个很难的面试，主要是时间非常紧、面试非常多。面完整个人都很累，然而拒信也没给什么反馈。可能最近需要避开去苹果面试了。

<ReferenceSource
:sources="[
{
title: '[北美PhD NG] 苹果 VCV group 面试挂经',
link: 'https://www.1point3acres.com/bbs/thread-1201026-1-1.html',
site: '一亩三分地',
author: 'aaron_1996',
date: '2026-12-18',
category: '海外面经'
}
]"
/>
