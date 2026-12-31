---
title: 目录概述
description: 本页介绍当前目录下的所有Markdown文件及其简要说明。
lastUpdated: 2026-12-31
---

<script setup>
const overviewItems = [
  {
    "title": "Affirm",
    "description": "Affirm 面试经验分享",
    "href": "./affirm/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Airbnb",
    "description": "Airbnb 面试经验分享",
    "href": "./airbnb/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Amazon",
    "description": "Amazon 面试经验分享",
    "href": "./amazon/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Apple",
    "description": "Apple 面试经验分享",
    "href": "./apple/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Applied Intuition",
    "description": "Applied Intuition 面试经验分享",
    "href": "./applied-intuition/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Atlassian",
    "description": "Atlassian 面试经验分享",
    "href": "./atlassian/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Bethesda Game Studios",
    "description": "游戏工作室面试分享",
    "href": "./bethesda-game-studios/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Bloomberg",
    "description": "Bloomberg 面试经验分享",
    "href": "./bloomberg/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "BNSF Railway",
    "description": "BNSF Railway 面试经验分享",
    "href": "./bnsf/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Brex",
    "description": "Brex 面试经验分享",
    "href": "./brex/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "ByteDance",
    "description": "SDE NG 多轮面经",
    "href": "./bytedance/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Capital One",
    "description": "该文件主要介绍 Capital One 的相关内容。",
    "href": "./capital-one/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Coinbase",
    "description": "Coinbase 面试经验分享",
    "href": "./coinbase/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Compass",
    "description": "Compass 面试经验分享",
    "href": "./compass/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Confluent",
    "description": "Confluent 面试经验分享",
    "href": "./confluent/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Cresta",
    "description": "Cresta 面试经验分享",
    "href": "./cresta/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Databricks",
    "description": "SWE Intern VO 面经",
    "href": "./databricks/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Decagon",
    "description": "Decagon 面试经验分享",
    "href": "./decagon/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Disney",
    "description": "Disney 面试经验分享",
    "href": "./disney/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Docker",
    "description": "Docker 面试经验分享",
    "href": "./docker/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "DoorDash",
    "description": "电面与面试流程",
    "href": "./doordash/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "eBay",
    "description": "eBay SDE 面试经验分享",
    "href": "./ebay/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "ElevenLabs",
    "description": "ElevenLabs 面试经验分享",
    "href": "./elevenlabs/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Fortinet",
    "description": "该文件主要介绍 Fortinet 的相关内容。",
    "href": "./fortinet/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "GEICO",
    "description": "该文件主要介绍 GEICO 的相关内容。",
    "href": "./geico/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Google",
    "description": "Google 面试经验分享",
    "href": "./google/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Handshake",
    "description": "Handshake 面试经验分享",
    "href": "./handshake/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "ICBC",
    "description": "Model 岗位面经",
    "href": "./icbc/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "InterSystems",
    "description": "InterSystems 面试经验分享",
    "href": "./intersystems/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Intuit",
    "description": "Intuit 面试经验分享",
    "href": "./intuit/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "LinkedIn",
    "description": "LinkedIn 面试经验分享",
    "href": "./linkedin/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Lyft",
    "description": "Lyft 面试经验分享",
    "href": "./lyft/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "MathWorks",
    "description": "MathWorks 面试经验分享",
    "href": "./mathworks/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Meta",
    "description": "Meta 面试经验分享",
    "href": "./meta/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Microsoft",
    "description": "Microsoft SDE 面试经验分享",
    "href": "./microsoft/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Millennium Management",
    "description": "Millennium Management 面试经验分享",
    "href": "./millennium-management/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "MongoDB",
    "description": "MongoDB 面试经验分享",
    "href": "./mongodb/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Netflix",
    "description": "HR Screening 与技术面",
    "href": "./netflix/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "NewsBreak",
    "description": "NewsBreak 面试经验分享",
    "href": "./newsbreak/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "NexHealth",
    "description": "NexHealth 面试经验分享",
    "href": "./nexhealth/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Nomura",
    "description": "Risk Analyst 面经",
    "href": "./nomura/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Notion",
    "description": "该文件主要介绍 Notion 的相关内容。",
    "href": "./notion/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Nuro",
    "description": "Nuro面经",
    "href": "./nuro/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Nvidia",
    "description": "该文件主要介绍 Nvidia 的相关内容。",
    "href": "./nvidia/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "OnePay",
    "description": "OnePay 面试经验分享",
    "href": "./onepay/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Open AI",
    "description": "该文件主要介绍 Open AI 的相关内容。",
    "href": "./openai/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Oracle",
    "description": "该文件主要介绍 Oracle 的相关内容。",
    "href": "./oracle/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Pinterest",
    "description": "Pinterest 面试经验分享",
    "href": "./pinterest/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Quora",
    "description": "Quora面试经验分享",
    "href": "./quora/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Rednote",
    "description": "纽约岗位面经",
    "href": "./rednote/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Rippling",
    "description": "Rippling面试经验分享",
    "href": "./rippling/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Robinhood",
    "description": "Robinhood 面试经验分享",
    "href": "./robinhood/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Roblox",
    "description": "Roblox 面试经验分享",
    "href": "./roblox/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Rubrik",
    "description": "Rubrik 面试经验分享",
    "href": "./rubrik/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Salesforce",
    "description": "Salesforce 面试经验分享",
    "href": "./salesforce/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Shopify",
    "description": "Shopify 面试经验分享",
    "href": "./shopify/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "SIG",
    "description": "SIG 面试经验分享",
    "href": "./sig/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "SMBC",
    "description": "Model Validation 面经",
    "href": "./smbc/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Snap",
    "description": "该文件主要介绍 Snap 的相关内容。",
    "href": "./snapchat/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Snowflake",
    "description": "SWE 技术电面经验",
    "href": "./snowflake/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Stripe",
    "description": "Stripe 面试经验分享",
    "href": "./stripe/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "StubHub",
    "description": "StubHub 面试经验分享",
    "href": "./stubhub/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Tesla",
    "description": "Tesla 面试经验分享",
    "href": "./tesla/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "TikTok",
    "description": "该文件主要介绍 TikTok 的相关内容。",
    "href": "./tiktok/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Uber",
    "description": "Uber 面试经验分享",
    "href": "./uber/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Vanta",
    "description": "Vanta 面试经验分享",
    "href": "./vanta/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Visa",
    "description": "Visa 面试经验分享",
    "href": "./visa/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Walmart labs",
    "description": "该文件主要介绍 Walmart labs 的相关内容。",
    "href": "./walmart/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Whatnot",
    "description": "SDE Video Interview 面经",
    "href": "./whatnot/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Workday",
    "description": "Workday 面试经验分享",
    "href": "./workday/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "Yahoo",
    "description": "Yahoo 面试经验分享",
    "href": "./yahoo/index.md",
    "order": 0,
    "kind": "folder"
  },
  {
    "title": "被折叠",
    "description": "Palantir 等被折叠公司条目",
    "href": "./folded-entry/index.md",
    "order": 0,
    "kind": "folder"
  }
]
</script>

# 目录概述

以下为该目录下所有的Markdown文件及子目录的介绍：

<DirectoryOverview :items="overviewItems" />

> [!NOTE] 请通过Script生成此文件
> 本文件只能通过 generate_folder_overview Script 构建，不能直接修改
