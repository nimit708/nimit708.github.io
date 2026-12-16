---
title: "Breaking things on purpose: getting started with AWS Fault Injection Service"
description: "A practical introduction to chaos experiments on AWS with FIS: what to test first, how to keep experiments safe, and how to tell whether your system really recovered."
date: 2026-11-18
tags: [AWS, Reliability, AWS FIS, CloudWatch]
---

Every system has a failure you haven’t seen yet. Resilience testing is how you find it on a Tuesday afternoon in a test environment, instead of during a customer-facing incident.

On AWS, the managed way to do this is **AWS Fault Injection Service (FIS)**. Here is how I would start.

## What FIS does

FIS runs **experiments**. An experiment template says:

- **Targets**: which resources to hit, e.g. ECS tasks tagged `env=nonprod`.
- **Actions**: what to do to them, such as stopping tasks, adding CPU stress or network latency, or stopping instances.
- **Stop conditions**: CloudWatch alarms that abort the experiment if things get worse than you agreed.

## Start small

The first experiment should be boring:

1. **Stop one ECS task** behind a load balancer. Does the service keep serving? How fast is the task replaced?
2. **Add 200ms of latency** to a dependency. Do your timeouts and retries behave, or does a queue quietly back up?
3. **Stress CPU** on a share of the fleet. Does auto-scaling kick in before users notice?

Write down what you *expect* to happen before you run each one. The gap between the expectation and the result is the finding.

## Keep it safe

- Run in **non-production first**, with targets chosen by tags, never “all resources”.
- Always set **stop conditions** tied to real CloudWatch alarms.
- Give the FIS role **least privilege**: only the actions in the template.
- Tell people. A surprise chaos experiment is just an outage.

## Measure recovery, not just survival

“It didn’t fall over” isn’t enough. Build a CloudWatch dashboard for each experiment showing error rate, latency and recovery time, and save the results. Over time you get a record of how resilient the platform really is, and a set of experiments you can rerun after big changes.

Resilience isn’t a feature you build once. It’s a habit, and FIS makes it a cheap one.
