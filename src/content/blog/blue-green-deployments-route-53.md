---
title: "Blue-Green deployments with Route 53: how we cut release time from 8 hours to 3"
description: "What a Blue-Green release really involves on AWS, why DNS-based switching works well for regulated platforms, and the gotchas that only show up in production."
date: 2026-12-10
tags: [AWS, CI/CD, Route 53, Jenkins]
---

For years, releasing our mortgage platform meant an evening (or night) of work: take the service down, deploy, test, pray, and bring it back up. A release took 6–8 hours and needed an out-of-hours window. Today it takes 2–3 hours, happens in working hours, and rolling back takes seconds.

The change that made this possible was **Blue-Green deployment**. Here is how it works, and what I wish I had known at the start.

## The idea in one paragraph

You run two identical production stacks. One (say *Blue*) is live and taking traffic. You deploy the new version to the other (*Green*), which is passive. You test Green properly, with real infrastructure but no customers. When you are happy, you **switch traffic** from Blue to Green. Blue stays up, untouched, so if anything goes wrong you switch back.

## Why switch with Route 53?

There are a few places you can flip traffic on AWS: a load balancer listener, weighted target groups, or DNS. We switch with **Route 53 A-record changes**, driven from a Jenkins pipeline. The reasons:

- **Each stack is fully independent**, down to its own load balancer. Nothing is shared that could leak a half-deployed change into the live path.
- **The switch is one small, auditable API call.** In a regulated environment, “what changed, when, and who approved it” matters as much as the change itself.
- **Rollback is the same operation in reverse.**

## The gotchas

**DNS TTLs.** Clients cache DNS. Keep the TTL on the switched record low (we use seconds, not minutes) well *before* release day, otherwise some traffic keeps going to the old stack for longer than you expect.

**Certificates.** Two stacks means two load balancers that both need valid certificates. We automated this: the pipeline creates the certificate, attaches it to the NLB and handles renewals. Manual certificate steps are exactly what goes wrong at 2am.

**State and data.** Blue-Green is easy for stateless services. Databases are shared between the stacks, so schema changes have to be **backwards compatible**: add columns before you use them, and remove them a release later.

**Drift between stacks.** If the stacks are built by hand, they will drift. Build both from the same CloudFormation modules, every time.

## What we got

- Release time down from 6–8 hours to 2–3 hours.
- No more out-of-hours release windows.
- Near-instant rollback: switch traffic back to the previous stack.

If you are still doing “big bang” releases with downtime, Blue-Green is one of the highest-value changes you can make. Start with one stateless service, automate the switch, and grow from there.
