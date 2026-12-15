---
course: applied-cybersecurity-fundamentals
module: 2
moduleTitle: "Threats, Vulnerabilities and Risk"
lesson: "7"
order: 7
title: "Likelihood, Impact and Uncertainty"
description: "Make a proportionate risk judgement from incomplete evidence by assessing likelihood, business impact, and uncertainty separately, and naming evidence that would change the decision."
duration: "5:38"
videoId: "dujkEeRzuyg"
---

**What you will learn:** Make a proportionate risk judgement from incomplete evidence by assessing likelihood, business impact, and uncertainty separately, and naming evidence that would change the decision.

<span id="separate-the-three-questions"></span>

## Separate the three questions

A risk judgement is a decision made with incomplete evidence. That does not make it arbitrary. It means we separate what we know, what we assume, and what would change our mind. In this lesson, likelihood asks how plausible it is that a harmful event occurs and succeeds. Impact asks what harm follows if it does. Uncertainty asks how much confidence the evidence deserves. Keeping those three questions separate prevents a single score from hiding the reasoning.

<span id="likelihood-attempt-then-success"></span>

## Likelihood: Attempt, then success

Likelihood has at least two parts. First, initiation or occurrence: does someone try, or does the event happen at all? For a deliberate attack, that depends in a bounded way on intent, capability, and targeting. Is this organization an attractive or visible target? Does an attacker have a reason to choose it, and the means to attempt this route? We rarely know intent directly, so we should not invent a precise probability from speculation. Second, success given existing controls: if the attempt occurs, would current safeguards prevent it, detect it, or limit it? A frequently attempted attack may still be unlikely to succeed against well-tested controls. Conversely, a rare attempt may succeed easily if a control is missing or untested.

<span id="impact-is-business-harm"></span>

## Impact is business harm

Impact is business harm, not merely technical damage. A compromised server matters because of what it enables or interrupts: orders cannot be processed, records are exposed, recovery takes time, customers lose confidence, or legal and contractual duties are triggered. The same technical event can therefore have different impact depending on the data involved, the service affected, how long disruption lasts, and how quickly the organization can recover. When we describe impact, we should name the affected people, processes, and obligations, rather than saying only that a system is critical.

<span id="uncertainty-without-false-precision"></span>

## Uncertainty without false precision

People sometimes write likelihood multiplied by impact as shorthand for combining the two judgements. Treat that only as shorthand, not as a formula that produces truth. If likelihood is possible and impact is serious, multiplying labels does not create a measured quantity. Qualitative ranges, such as low, moderate, or high, each with a defined meaning, can be more honest than invented percentages. A range also shows where disagreement lies. Two reviewers may agree on impact but differ on likelihood because one has seen evidence of targeting and the other has not.

<span id="a-score-is-one-input"></span>

## A score is one input

A severity score is one input, not the decision. For a vulnerability, a CVSS base score describes the severity of the vulnerability's characteristics under the scoring system's assumptions. FIRST, which maintains CVSS, distinguishes that base severity from risk in a particular environment. The score does not know whether Alderpeak exposes the affected service, whether compensating controls work, what data is reachable, or whether anyone is targeting Alderpeak. Use the score to understand technical severity, then add exposure, controls, impact, and evidence before deciding urgency.

<span id="what-the-evidence-can-and-cannot-show"></span>

## What the evidence can and cannot show

Evidence quality matters as much as the conclusion. Absence of evidence is not automatically evidence of absence. If logs show no exploitation attempts, ask whether logging was enabled, complete, retained for the relevant period, and actually reviewed. Silent logs from a system that was not recording prove very little. By contrast, complete logs, tested detection, and a careful search that finds nothing provide stronger evidence that attempts did not occur, though still not absolute proof. State the limits plainly.

<span id="alderpeak-decide-with-what-is-known-and-name-what-is-not"></span>

## Alderpeak: Decide with what is known, and name what is not

At Alderpeak, much is already known. The customer dashboard sign-in is reachable over the internet, handles customer account information, and runs with broad permission and no extra gate. Whether its logs would show an attack quickly is unconfirmed. The training system is not reachable from the internet, holds invented data, runs with limited permission, and has reviewed logs. What we do not know is whether anyone is targeting Alderpeak, whether the dashboard flaw has already been probed or used, and how quickly misuse would be noticed. Those unknowns do not erase the known exposure and consequence. They tell us what evidence to gather first, and how much confidence to place in a quiet dashboard.

Deciding under uncertainty does not mean waiting for certainty. It means choosing a proportionate action now, recording assumptions, and setting review triggers: new exploitation evidence, a change in exposure, discovery of sensitive data in a new place, a control failure, or a fixed review date. If a trigger occurs, revisit likelihood, impact, and urgency. That discipline prepares us for the next lesson. We will keep the vulnerability the same and change the context around it, to see why the same vulnerability can carry different risk.

## Key takeaway

A severity score does not decide risk. Judgement combines plausibility of success, business harm, evidence quality, and review triggers.

## Key terms

- **Likelihood:** how probable harm is, assessed in parts: whether an attempt is likely, and whether it would succeed given existing controls.
- **Impact:** the business harm if the event happens — to people, operations, money, obligations, and trust.
- **Uncertainty:** what is not yet known, stated plainly so weak evidence is not treated as reassurance.
- **Severity score:** a technical rating of a flaw's severity (such as a CVSS base score). It is one input to a decision, not the organization's risk.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- NIST SP 800-30 Rev. 1, *Guide for Conducting Risk Assessments* — threat source/event, vulnerability, likelihood, impact, and risk as function of impact and likelihood. Authoritative definitions behind Lessons 6–7 plain-language wording.
- FIRST, CVSS v4.0 User Guide — https://www.first.org/cvss/user-guide.html — CVSS Base score measures severity, not risk, and should not be used alone to assess risk; Threat and Environmental metrics supplement Base.
