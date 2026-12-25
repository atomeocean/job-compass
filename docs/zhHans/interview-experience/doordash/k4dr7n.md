---
title: SDE 全套过境
description: DoorDash Software Engineer Onsite面试经验
outline: deep
createdDate: 2026-12-17
lastUpdated: 2026-12-17
---
# DoorDash Software Engineer Onsite面试经验

<InterviewDetail />

## 面试详情

- **团队**：Ads（评论区补充）

10月中 recruiter 领英 reached out。

### Code Craft

Bootstrap API，经典面经题。用 Java 写的，全程没耽搁，把主逻辑＋test cases 写完，刚好用完时间。

### 虚拟表演

**HM**：就是面经的 BQ 题。

**System Design + Project Deep Dive**：让我挑一个项目开始追问技术栈。因为 lz 讲的是一个自己搭建的 job orchestration framework，所以有点像是在面 job scheduler + temporal 的 SD。Design 题就是 3D Donation，经典面经题，不多说。

**AI Code Craft**：Refund Workflow，也是面经题，不多着墨。

**Debug**：不确定是不是老题新出，反正不是 round robin / random dasher。大体是一个餐厅订单系统，面试官提供主逻辑跟 failed unit tests（记得是 8 个，有 5 - 6 个 failed）。

题目有点出问题，例如客户回报金额错误，或是订单处理太慢之类的。必须自己在代码里找出问题点并修改。

白人小哥很耐心，其中一个 bug 给了提示，剩下 lz 都自己找出来修完了。Unit tests 全过后，就是一些 SD 的 follow-up。

**评论区补充**：

没记错应该有 6 个 failed tests，应该是 5 个 bugs

大多是一些简单的逻辑错误：
1. 订单编号会重复：修改 id 生成逻辑即可
2. 当 restaurant re-register 时会换掉原本的 restaurant object 导致订单流失
3. 因为 hard coded 导致餐点价格算错，这个挺明显的
4. 系统愈跑愈慢：原逻辑是会扫所有订单，包含可取餐的状态。将 "可取餐" 排除掉即可

最后一个不记得了

## 面试结果反馈

某个周一面完的，周四通知 all positive feedback，moving forward to next steps and logistics。

<ReferenceSource
:sources="[
{
title: '刀大师全套过境',
link: 'https://www.1point3acres.com/bbs/thread-1199997-1-1.html',
site: '一亩三分地',
author: 'pomichang',
date: '2026-12-09',
category: '海外面经'
}
]"
/>