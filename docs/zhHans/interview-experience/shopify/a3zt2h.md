---
title: Senior SWE AI Round
description: Shopify Senior Software Engineer AI Round 面试经验
outline: deep
createdDate: 2026-12-08
lastUpdated: 2026-12-10
---
# Shopify Senior Software Engineer AI Round 面试经验

<InterviewDetail />

## 面试详情

- **背景**：网上海投，recruiter 联系之后先做了一个 online assessment，然后约了 75 分钟的 pair programming，视频共享屏幕，用自己的 IDE，面试官说 AI 可以用。
- **结果**：12 月 3 日收到拒信，标准模板，未给具体原因（评论区补充）。

### Pair Programming：Roomba

题目是 Roomba，10x10 的 board，两个 button，一个 move forward，一个 turn right。UI 也要写，就是 board 上一个箭头表示位置和方向，加上这两个 button。

**规则**：move 的时候如果前面是墙就 turn right，没有 stay put。比如在右下角朝东的时候按 move，会 turn right 两次，最后朝西。

我是先写 core，然后 review，再写 UI，最后写 test。开始之前问了面试官 AI 怎么用，他说按工作中怎么用就怎么用。设计是我自己主导的，一小步一小步来，prompt 给得比较细。中间聊了不少 edge case 和 trade-off，没有 follow-up，时间都花在讨论和 iterate 上了。

### 我的做法

做法大概是这样：Direction 四个方向，turn right 就是顺时针转。Position 是 x, y，board 10x10，坐标 0 到 9。move 的时候前面是墙就右转，一直转到前面能走为止。右下角朝东按 move 就是这个例子：东边是墙右转朝南，南边也是墙再右转朝西，最后朝西。

结构上是 Direction、Position、RoombaState、Roomba、Board，最重要的是 RoombaController，它 control Board 和 RoombaState。move、turn right、report 几个方法，UI 只管显示，逻辑都在 core 里。

test 重点就是右下角那个右转两次的 case，四个方向的 turn，还有 board 边界。

<ReferenceSource
:sources="[
{
title: 'Shopify Senior Software Engineer AI Round 面经',
link: 'https://www.1point3acres.com/bbs/thread-1199012-1-1.html',
site: '一亩三分地',
author: 'jacksonshuati',
date: '2026-12-01',
category: '海外面经'
}
]"
/>