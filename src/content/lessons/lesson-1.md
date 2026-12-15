---
course: applied-cybersecurity-fundamentals
module: 1
moduleTitle: "Why Organizations Need Security"
lesson: "1"
order: 1
title: "Operating Without Adequate Security"
description: "Explain what breaks first when security is treated as optional."
duration: "5:14"
videoId: "M3RqTSg6ALc"
---

**What you will learn:** Explain what breaks first when security is treated as optional.

Alderpeak Industrial Systems, the company followed throughout this course, is fictional. It represents no real employer or client; its facts are invented so every concept can be practised as a decision.

<span id="opening-the-morning-nothing-could-be-trusted"></span>

## Opening: the morning nothing could be trusted

Imagine a Monday morning when every system is still running, and nobody can trust any of them. The computers are on. The network is up. And yet work has stopped, because no one can tell which accounts, which messages, and which instructions are genuine.

That is what operating without adequate security actually looks like. It rarely begins with a dramatic failure. It begins with doubt. And doubt, spread across enough systems, is enough to stop an organization.

Welcome to Applied Cybersecurity Fundamentals. In this first module, we ask a simple question: why do organizations need security at all? We will answer it through one company. Alderpeak Industrial Systems is a fictional company we will follow throughout this course. It builds connected industrial equipment, runs a cloud dashboard for its customers, and supports that equipment remotely. Like most real organizations, it has capable people, a limited budget, and more work than time.

<span id="security-is-about-operating-not-only-about-attackers"></span>

## Security is about operating, not only about attackers

When people hear the word security, they often picture an attacker breaking in. Attackers are real, and later lessons will examine them closely. But security has a wider job. In plain words, security is how an organization protects its ability to operate: to know who is who, to control what each person and system may do, to keep information trustworthy, and to recover when something goes wrong.

Notice what that definition does not say. It does not promise that nothing bad will ever happen. No honest security programme can promise that. It says the organization can keep working, can tell good activity from harmful activity, and can limit the damage when a failure or an attack occurs.

<span id="what-breaks-first-identity-then-operations-then-knowledge"></span>

## What breaks first: identity, then operations, then knowledge

Watch what happens at Alderpeak when security is treated as optional, something to fund after the real work is done.

First, identity breaks. Accounts are shared because separate accounts take time. Former employees and finished supplier engagements keep their access because removing it is nobody's named job. Soon Alderpeak cannot answer a basic question: who is actually using this account? Every later decision depends on that answer. Approvals, payments, and changes all assume a known person stands behind them.

Second, operations break. The customer dashboard depends on a cloud provider, on software components from suppliers, and on Alderpeak's own support team. If one supplier account is misused, or one component behaves unexpectedly, the effect does not stay inside one computer. It travels along the connections the business itself built, into the service customers rely on. Modern organizations are connected on purpose. That connection is exactly why a local weakness can become a customer-facing failure.

Third, knowledge breaks. If activity is not recorded, or the records are incomplete, Alderpeak cannot tell whether a problem is an accident, a fault, or an attack. It cannot tell customers what happened, because it does not know. It cannot even tell when the problem started. Decisions made without that knowledge are guesses, and guesses during an incident are expensive.

None of these three failures required a brilliant attacker. They required only neglect: shared accounts, forgotten access, unexamined dependencies, and missing records. That is the uncomfortable point of this lesson. Much of security is not about outsmarting an adversary. It is about keeping ordinary operations trustworthy.

<span id="the-decision-alderpeak-faces"></span>

## The decision Alderpeak faces

So here is the decision. Alderpeak can spend its limited budget on a visible new feature for the dashboard. Or it can first assign an owner to account cleanup, remove access that should have ended, and record who uses its most important systems. The feature is easier to demonstrate. The cleanup is what makes every other promise believable.

A mature organization does not treat this as security versus the business. It asks: which services must customers be able to rely on, what do those services depend on, and where would doubt stop us from operating? Those answers come before product choices, because they tell you what you are actually protecting.

That is your case step for this lesson. Identify Alderpeak's critical services, and the identity, systems, suppliers, and data each one depends on. In the next lesson, we widen the lens: what, exactly, is an organization protecting? The answer is larger than its computers.

## Key takeaway

When security is optional, the first things to break are trust in who and what you are dealing with, the ability to operate, and the ability to know what happened.

## Key terms

- **Security:** how an organization protects its ability to operate: knowing who is who, controlling what each person and system may do, keeping information trustworthy, and recovering when something goes wrong. It is not a promise that nothing bad will happen.
- **Identity:** being able to say which person or system stands behind an account or action.
- **Dependency:** something a service relies on — a system, supplier, account, or record — whose failure or misuse can affect the service.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **SP 800-12 Rev. 1, An Introduction to Information Security** — foundational security principles and control concepts behind this module's plain-language definitions.
