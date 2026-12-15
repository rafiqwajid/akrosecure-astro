---
course: applied-cybersecurity-fundamentals
module: 2
moduleTitle: "Threats, Vulnerabilities and Risk"
lesson: "6"
order: 6
title: "Threats, Vulnerabilities and Exposure"
description: "Distinguish threat, vulnerability, exposure, event, incident, and risk, and apply the labels accurately to Alderpeak and two malware scenarios."
duration: "5:39"
videoId: "ehWlCloODZ4"
---

**What you will learn:** Distinguish threat, vulnerability, exposure, event, incident, and risk, and apply the labels accurately to Alderpeak and two malware scenarios.

<span id="hook-one-word-two-different-problems"></span>

## Hook: One word, two different problems

A support engineer opens an attachment, and malicious software runs. Elsewhere, a trusted software update is compromised before customers install it. Both stories involve malware, but are they the same kind of problem? Not quite. To make a sound decision, we need separate words for what might cause harm, what weakness lets it succeed, how reachable that weakness is, and whether anything adverse has actually happened.

<span id="threat-what-could-cause-harm"></span>

## Threat: What could cause harm

A threat is a potential source or event that could cause harm. An attacker trying to steal customer data is an adversarial threat. An employee accidentally deleting records is an accidental threat. A fragile dependency that can stop a service is a structural threat, and flooding or loss of power is an environmental threat. The word potential matters. A threat describes what could act or occur; it is not the weakness it acts through, and it is not proof that harm has happened.

<span id="vulnerability-the-weakness"></span>

## Vulnerability: The weakness

A vulnerability is a weakness in a system, configuration, process, or control that a threat could use. Broad permissions are an example: an account can reach more data or functions than its work requires. A missing additional check before a sensitive action can also be a weakness. But customer data itself is not a vulnerability; it is an asset that may be harmed. Likewise, being connected to a network is not automatically a vulnerability. We must identify the specific weakness.

<span id="exposure-how-reachable-it-is"></span>

## Exposure: How reachable it is

Exposure describes how reachable or accessible a weakness or asset is to a threat. An internet-facing dashboard can be reached by people outside the organization, so its exposure is broader than an internal training system available only to a limited group. Exposure can change even when the software does not: publishing an internal page, widening access, or leaving a service reachable for longer can increase who can reach it and for how long. Exposure is not proof of exploitation. It tells us where a threat could arrive.

<span id="event-and-incident-what-actually-happened"></span>

## Event and incident: What actually happened

An event is an observable occurrence: a sign-in, a network scan, an attachment being opened, or an update being installed. Events may be routine, suspicious, or harmful. An incident is an adverse event, or a related set of events, that requires a response under the organization's policy. Exact thresholds vary by organization and policy. A blocked scan may remain an event to record and review. Confirmed malware running on a workstation would normally be treated as an incident because it needs containment and investigation. By contrast, discovering broad permissions is finding a vulnerability and exposure; without evidence of misuse, it is not yet an incident.

<span id="malware-example-1-malicious-attachment"></span>

## Malware example 1: Malicious attachment

Malware is software that acts against the owner's interests. Consider the attachment. The malicious message and software form part of the threat. If the workstation allows the attachment to run and gives it broad access, those are weaknesses that shape the outcome. Once the malware executes, that is an adverse event and likely an incident. Its initial reach may be one workstation, although stolen credentials or network access could let the problem spread.

<span id="malware-example-2-compromised-software-update"></span>

## Malware example 2: Compromised software update

Now consider a compromised software update. The threat arrives through a channel the organization intentionally trusts. The relevant weakness may be excessive trust in that update path or insufficient checks before installation; the compromise itself happened upstream. If many systems install the update, the reach can be much wider, and installation rights may give the malware significant access. The same word, malware, therefore describes very different exposure and consequence.

Endpoint protection can detect or block some malicious files and behaviours, alert the team, and sometimes help contain an affected device. It cannot promise to catch everything, prove that no access occurred, or replace patching, least privilege, logging, and recovery planning.

<span id="alderpeak-label-without-overstating"></span>

## Alderpeak: Label without overstating

Apply this language to Alderpeak. The customer dashboard is internet-facing, so it is broadly exposed. Its broad permission and lack of an extra gate are weaknesses. It holds customer data, so misuse could matter greatly. Unconfirmed logs are an evidence gap: we do not know whether useful records exist or are reviewed. None of this, by itself, proves an incident. The internal training system uses invented data, has limited access, and its logs are reviewed. It may still contain weaknesses, but its exposure and likely consequence are lower.

<span id="risk-preview-and-transition"></span>

## Risk preview and transition

Risk is a judgement about possible harm in context, not a synonym for threat or vulnerability. These labels do not yet tell us what to fix first. That judgement also needs likelihood, impact, and uncertainty: how probable is harm, how serious would it be, and what evidence is missing? That is Lesson 7.

## Key takeaway

A threat could cause harm, a vulnerability is the weakness it could use, exposure is how reachable that weakness is, and an incident requires an adverse occurrence — not merely a dangerous condition.

## Key terms

- **Threat:** a person, group, event, or condition that could cause harm — for example, a criminal group or a malicious attachment.
- **Vulnerability:** a weakness that could be exploited, such as a software flaw or an overly broad permission.
- **Exposure:** how reachable a vulnerability is — for example, whether the affected system faces the internet.
- **Event and incident:** an event is something that happened; an incident is an adverse event that needs response. A weakness alone is neither.
- **Risk:** what a threat exploiting a vulnerability could mean for this organization, in this situation, at this time.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- NIST SP 800-30 Rev. 1, *Guide for Conducting Risk Assessments* — threat source/event, vulnerability, likelihood, impact, and risk as function of impact and likelihood. Authoritative definitions behind Lessons 6–7 plain-language wording.
- FIRST, CVSS v4.0 User Guide — https://www.first.org/cvss/user-guide.html — CVSS Base score measures severity, not risk, and should not be used alone to assess risk; Threat and Environmental metrics supplement Base.
