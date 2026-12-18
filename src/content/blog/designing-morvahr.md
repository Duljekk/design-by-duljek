---
title: Designing MorvaHR, a small HR tool built with care
date: 2026-12-12
description: How I scoped an internal HR tool around daily check-in, leave and attendance, and why I kept it deliberately small.
tags: ['Case study', 'Product design']
draft: true
unlisted: true
---

Most HR software is built for every kind of company at once. That makes sense for a large enterprise. For a small internal team, it means a lot of screens nobody opens. MorvaHR started from the opposite question: what does a small team need every day, and how well can we do those few things?

## The problem

MorvaHR covers three daily jobs: checking in and out, requesting leave, and watching attendance. Existing tools such as Mekari Talenta already handle these, but they carry the weight of every module. That creates two kinds of friction.

For employees, a daily check-in should take seconds, but it often takes several steps. After submitting a leave request, it's unclear what happens next. For HR admins, the answer to "who is here today?" is spread across screens, exports and chat messages.

## Research

I combined desk research on how HR systems structure attendance and leave with a competitive review of Mekari Talenta, Gadjian and BambooHR. The same patterns kept showing up: too many modules, too many steps for the core task, and dashboards that open on tables instead of answers.

For the visual bar, I looked at Adobe for the desktop dashboard and at Gojek-style superapps for mobile. The first kept calm layouts clear even when they hold a lot of information. The second showed how a single clear action per screen can feel instant.

The insights from that work started as assumptions, so I wrote them down as hypotheses:

1. Attendance is a daily habit, so speed matters more than features.
2. Employees need confirmation, not just data.
3. HR looks for exceptions: who is late, who is absent, what is pending.
4. Leave isn't finished until the employee knows the outcome.
5. Polish builds trust, which matters when attendance affects pay.

## Five principles

Each insight became a principle with a visible place in the product:

- **One tap for the daily task.** The check-in action sits on the employee dashboard.
- **Always confirm.** A status card and notifications tell people their action was recorded.
- **Exceptions first.** The HR overview and activity feed surface who needs attention.
- **Close the loop.** A leave request goes from submitted to approved, and the employee hears about it.
- **Focused scope, high craft.** A small feature set on one consistent visual system.

## Keeping the scope small

MorvaHR has two portals. The employee portal is mobile-first and designed for one-handed use. The HR portal is desktop-first.

The employee MVP is a dashboard, check-in and check-out, leave, payslips, profile, notifications and support. The HR MVP is a dashboard, employees, attendance, leave, payroll, reports, announcements and settings. Everything else goes on a "later" list, including geofencing, offline check-in and permission roles.

## User flow

After login, each person lands on the dashboard for their role. From there, every task is one branch deep.

![MorvaHR user flow: after login, employees and HR each land on their own dashboard, and every task branches one step from it](../../assets/blog/morvahr-user-flow.jpg "User flow for the employee and HR portals")

Employees check in or out, request leave, read notifications, open and export payslips, and update their bank account. HR manages employees, attendance, leave, announcements, payroll, reports and settings such as holidays and working hours.

Every flow ends back on the dashboard rather than at a dead end. Anything that changes pay or access, like editing a bank account or deactivating an employee, asks for confirmation first, with a way to cancel.

The leave loop shows the principles most clearly. An employee submits a request, HR sees it in the activity feed and approves or rejects it, and the employee gets a notification. Until that notification arrives, the request isn't finished.

## How the two portals connect

A check-in updates the HR counts. A leave request appears in the HR activity feed. Approving it notifies the employee and marks that day as leave. Deactivating an employee stops their login. Mapping these links up front kept each portal honest about what the other one does.

## What comes next

The success measures I set were a check-in in three seconds or less, a leave request submitted in under a minute, and HR seeing today's attendance without filtering or exporting. The reflection on those is still open. The insights above are hypotheses, and short conversations with employees and HR would confirm or change them.

The main lesson so far: a narrow scope gives the craft room to show. Fewer screens means each one can be finished properly.

## From design to product

MorvaHR didn't stop at Figma. I also built it, during the early wave of AI-assisted development, using AI code editors and MCP servers to connect the design, the data and the documentation.

The setup had four parts:

- **Editors.** Cursor, Antigravity and TRAE, where the code was written.
- **Design to code.** The Figma MCP let the editor read frames directly, so screens could be sliced into components without redrawing them by hand.
- **Data.** The Supabase MCP handled sign-in and the attendance, leave and payslip data.
- **Docs.** Context7 and Exa kept the code in line with current library documentation and best practices, not outdated examples.

Each screen went through the same loop: design it in Figma, pull it into the editor through the Figma MCP, build the component, then compare it with the design and refine it.

The AI was fast at the first pass. Deciding whether the result matched the design, and whether it handled the cases the user flow describes, stayed with me. The five principles were as useful here as they were in Figma: they gave me something concrete to check each screen against.

<!-- Add one real example: something the AI got wrong and how you fixed it. -->

Designing and building the same product meant the decisions in this case study didn't stay on paper. The scope, the flow and the principles all had to hold up in working code.
