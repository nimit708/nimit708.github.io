---
title: "Release Readiness: a go/no-go verdict for Jira releases, backed by evidence"
description: "My Atlassian Codegeist 2026 entry: a Forge app and Rovo agent that checks whether a Jira release is ready to ship on its date. Code decides the verdict and the score; the AI only explains them, with a link for every finding."
date: 2026-12-20
kind: Project notes
project: release-readiness
tags: [DevOps, Jira, Atlassian Forge, Rovo, Release management, GenAI]
---

I’ve just submitted **Release Readiness** to [Atlassian Codegeist 2026](https://codegeist2026.devpost.com/). It’s a Forge app for Jira Cloud that answers one question, with evidence: **is this release ready to ship on its date?**

You can [watch the demo](https://www.youtube.com/watch?v=1sev-cpx7i4), read the [Devpost write-up](https://devpost.com/software/release-readiness) or browse the [code on GitHub](https://github.com/nimit708/release-readiness).

## Why I built it

As a DevOps engineer I’ve sat through a lot of release go/no-go calls, and they tend to go the same way. The release manager asks each team “are we ready?”. Someone shares a screenshot of a green regression run. Nobody checks whether code was merged *after* that run. The decision ends up resting on chasing people and on memory.

The frustrating part is that almost every fact you need is already in Jira: which tickets are in the release, which are blocked, which bugs are still open, whether the test gates were signed off. Nobody had joined them up into one answer you can trust. This year’s Codegeist theme, *build with context, ship with confidence*, described that problem exactly.

## What it does

Release Readiness gives each release a verdict (**Ready**, **At risk** or **Not ready**), a score out of 100, and a list of findings. Every finding links to the Jira ticket behind it.

There are three ways to use it, all backed by the same engine:

- **Rovo agent:** ask in plain English, for example *“Which of our upcoming releases are at risk?”* or *“What is blocking Mortgages 4.2?”*. It finds the release, runs the checks and explains the result.
- **Jira project page:** pick a release, click *Check readiness*, and see the verdict, the findings, the test gates and a ticket table.
- **MCP tools:** the same checks are exposed through `rovo:mcp`, so other AI agents can call them.

It also works across releases and over time:

- **Upcoming releases overview:** every unreleased version in the project in one table, worst verdict first.
- **Slip alerts:** when a release drops to a worse verdict, the project lead and the ticket’s watchers get an email through Jira’s own notifications.
- **Readiness trend:** one snapshot per release per day, drawn as a line chart. Checked releases are re-checked every hour, so the trend fills in on its own.

## What it checks

- **Scope:** every ticket in the release’s Jira Fix Version, plus tickets that were moved out of it (shown as deferred).
- **Tickets:** blocked work, critical and other open bugs, overdue work and unfinished work.
- **Stale work:** tickets with no updates, or stuck in one status. The limit tightens as release day gets closer: 10 working days, then 5, then 2.
- **Test gates:** regression, backout and volumetric testing (a hotfix needs only regression and backout). A gate passes only when its ticket is Done, evidence is attached, someone has commented “Signed off”, **and the evidence is newer than the last code change**.

That last rule is the one I’m proudest of. A green regression run means nothing if code landed after it, and I’ve seen exactly that slip through real go/no-go calls.

## How the score works

Every release starts at 100 and loses points for each problem. The score never goes below 0.

| Problem | Type | Points |
|---|---|---|
| Blocked ticket, or critical bug still open | Blocking | −25 each |
| Test gate missing, not Done, without evidence, or not signed off | Blocking | −25 per gate |
| Test evidence older than the last code change | Advisory | −20 per gate |
| Unfinished, overdue or stale ticket, or other open bug | Advisory | −5 each |

Any blocking finding makes the release **Not ready**, whatever the score. With no blockers, 85 or more is **Ready** and anything lower is **At risk**.

If gate tickets are missing, the page or the agent can create them. Rovo asks you to confirm before anything is written to Jira.

## The key decision: code decides, the AI explains

My first attempt was the obvious one: hand Rovo the tickets and ask “is this ready?”. The answers changed from run to run, which is the last thing you want in a go/no-go call.

So the work is split in two:

- **A deterministic engine** classifies tickets, detects stale work, evaluates the gates and calculates the score. These are pure JavaScript functions covered by 18 unit tests. The same Jira data always gets the same verdict, and every point lost traces back to a named check.
- **The Rovo agent** only explains. It may state only what’s in the findings, and every claim it makes carries a link to its ticket.

It took more design work than letting the model decide, but it’s why the verdict can be trusted.

## How it’s built

It’s a single Forge app that runs entirely on Atlassian: no outside server, database or LLM API, so no customer data leaves the Jira site. That matters a lot to teams in regulated industries.

- **Rovo agent and actions:** finding the release, checking one release and checking all upcoming releases are read-only (`GET`) actions. Creating gate tickets is a `CREATE` action, so Rovo shows a confirmation card before writing anything.
- **Jira project page** built with UI Kit (`@forge/react`) and a Forge resolver.
- **Jira REST API**, called as the signed-in user, so nobody sees data they couldn’t already see: JQL search, issue changelogs (how long a ticket has been in a status, deferred tickets), comments (sign-offs), and attachments and remote links (evidence).
- **Forge storage** for the small daily snapshots (verdict and score, no personal data), a **scheduled trigger** for the hourly re-check, and Jira’s **notify API** for the emails, so even the alerts stay inside Atlassian.

For now, “last code change” means the latest time a delivery ticket in the release moved to Done, until pull request data is connected.

## What was harder than it looked

- **Finding deferred work.** Tickets removed from a release no longer match a normal query, so I used JQL’s `WAS` operator on Fix Version, with a fallback.
- **“Stale” without false alarms.** A ticket can get a comment every day and still sit in review for a week. So I check two signals, *quiet* (no updates) and *stuck* (same status), and tighten the limit as release day approaches.
- **Evidence freshness.** Comparing the evidence’s time with the last code change needed timezone-safe timestamps.
- **Alerts that don’t spam but don’t miss.** Every slip sends an email, but a repeat of the same slip within 15 minutes is skipped, so a ticket flipped back and forth doesn’t flood anyone’s inbox.

## What I learned

- Forge makes a complete app (agent, UI, permissions, hosting and scheduling) possible in a few evenings, and the manifest ends up being the real design document.
- Rovo actions with a `CREATE` verb give you a confirmation step for free. That’s the right default for anything that writes to Jira.
- The best agent designs keep judgement in code and language in the model.

## What’s next

- Publish on the **Atlassian Marketplace**, so any Jira Cloud team can install it in a few clicks.
- **Pull requests and deployments** from Bitbucket and GitHub, so “last code change” is the real last merge, and unapproved PRs block the release.
- A **change request** raised in Jira Service Management once the release manager confirms, with the readiness evidence attached, then a ServiceNow adapter for larger enterprises.
- **Instant alerts** from Jira events, and a late-start check for tickets still To Do after their start date.
- **Per-team settings** for thresholds, penalties and which gates each release type needs, plus releases that span several Jira projects.

Release Readiness is MIT-licensed. The [GitHub repo](https://github.com/nimit708/release-readiness) has the install link and a 10-minute demo setup. If you run releases out of Jira and try it, I’d love to hear what it catches.
