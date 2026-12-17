---
title: BNSF VO 挂经
description: BNSF Software Engineer Onsite 面试经验
outline: deep
createdDate: 2026-12-17
lastUpdated: 2026-12-17
---
# BNSF Software Engineer Onsite 面试经验

<InterviewDetail />

## 面试详情

求加米。一天5轮，每轮45分钟，中间15分钟休息。2轮coding，1轮SD，1轮工作中做过的SD Review，一轮BQ，每轮都有一点点的BQ要问，最后一轮BQ是一个黑人老哥，问的有些题目真的是太怪了，比如the worst code you put into production, and how long did it live. tell me about a time you need to lower your standard to accomplish a task。

### Coding #1

```text
/* INTERVIEW QUESTION: Railway Timetable Scheduling
A railway operator maintains a timetable of trains departing from a station. Each train has a unique departure time, and the timetable is sorted chronologically.
You are given an array of departure times (represented as integers) and the scheduled departure time of a new train that needs to be added.
Your task is to determine the position where the new train should be placed in the timetable.
If a train already has the same departure time, return its index.
Otherwise, return the index where the new train should be inserted to maintain chronological order.
Assume all existing departure times are unique.
EXAMPLE 1: Input: departures = [8, 10, 12, 15], newTrain = 12 Output: 2
EXAMPLE 2: Input: departures = [8, 10, 12, 15], newTrain = 11 Output: 2
EXAMPLE 3: Input: departures = [8, 10, 12, 15], newTrain = 18 Output: 4
EXAMPLE 4: Input: departures = [7, 10, 12, 15], newTrain = 6 Output: 0 */
```

### Coding #2

```text
/* Context Incoming railcars request specific yard tracks to park on. Each track has limited capacity. When more cars want a track than it can hold, we need to decide which cars get the spot and which get bumped to overflow, using priority rules.

Problem Write a function that takes a batch of car requests, a map of track capacities, and returns the final assignment for every car. One-shot computation over a fixed batch.

Input { "requests": [ { "unitId": "RC-101", "requestedTrack": "TRK-1", "priority": "STANDARD", "arrivalSeq": 1 }, { "unitId": "RC-102", "requestedTrack": "TRK-1", "priority": "EXPEDITE", "arrivalSeq": 2 }, { "unitId": "RC-103", "requestedTrack": "TRK-2", "priority": "STANDARD", "arrivalSeq": 3 } ], "trackCapacity": { "TRK-1": 2, "TRK-2": 1 } }

Field Type Meaning unitId string Railcar id requestedTrack string Track the car wants priority string HAZMAT, EXPEDITE, or STANDARD arrivalSeq integer Order the request came in (lower = earlier)

There's also a fixed OVERFLOW track with unlimited capacity for any car that gets bumped.

Rules

Process each requested track independently.

If the number of requests for a track is within its capacity, everyone gets it.

If requests exceed capacity, sort that track's requesters by priority (HAZMAT > EXPEDITE > STANDARD), then by arrivalSeq ascending as a tie-break. The top capacity cars get the requested track; the rest go to OVERFLOW.

Also report a fit score (0.0–1.0) per car reflecting how securely it held its spot (not just assigned/overflow). Define the formula yourself, be ready to explain it.

Empty input -> empty output.

Output Per car: : (requested=X, priority=P, fit=F, reason=R) Plus a per-track summary: : /

Sample trackCapacity = { "TRK-1": 2, "TRK-2": 1 }

Car Track requested Priority arrivalSeq RC-101 TRK-1 STANDARD 1 RC-102 TRK-1 STANDARD 2 RC-103 TRK-1 EXPEDITE 3 RC-201 TRK-2 HAZMAT 5 RC-202 TRK-2 HAZMAT 4

RC-103: TRK-1 (requested = TRK-1, priority=EXPEDITE, reason='As requested') RC-101: TRK-1 STANDARD RC-102: Overflow (requested = TRK-1, priority=STANDARD, reason='Overflow') RC-201: TRK-2 HAZMAT summary: TRK-1: 2/2 TRK-2: 1/1

TRK-1 has 3 requests for 2 spots — RC-103 (EXPEDITE) outranks both STANDARD cars despite arriving last, so it gets a spot; between the two STANDARD cars, RC-101 (earlier arrivalSeq) wins the remaining spot over RC-102. TRK-2 has 2 HAZMAT requests for 1 spot — same priority tier, so it comes down to arrivalSeq: RC-202 (seq 4) beats RC-201 (seq 5). */
```

### System Design

Design a service that is the source of truth for track status across many terminals. The service should:
- Support multiple status types (in service, out of service, restricted, under maintenance) that may expand over time.
- Serve consumers (train placement, dispatch, maintenance scheduling) that have different needs and read volumes.
- Let consumers learn about status changes without constantly polling.
- Keep a trustworthy history of who changed what and when.
- Remain usable when part of the service or its dependencies fail.

## 面试结果反馈

Coding和SD难度都还好，估计我是挂在BQ轮了

<ReferenceSource
:sources="[
{
title: 'BNSF VO 挂经',
link: 'https://www.1point3acres.com/bbs/thread-1200061-1-1.html',
site: '一亩三分地',
author: '匿名用户-PLXZ3',
date: '2026-12-09',
category: '海外面经'
}
]"
/>