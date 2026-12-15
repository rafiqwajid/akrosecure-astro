---
course: applied-cybersecurity-fundamentals
module: 2
moduleTitle: "Threats, Vulnerabilities and Risk"
lesson: "5"
order: 5
title: "Assets and Organizational Value"
description: "Explain why an asset's security value depends mainly on consequences of loss, alteration, exposure, or misuse — not replacement cost — and justify a provisional Alderpeak ranking by…"
duration: "5:38"
videoId: "vZ8KPnuZTcw"
---

**What you will learn:** Explain why an asset's security value depends mainly on consequences of loss, alteration, exposure, or misuse — not replacement cost — and justify a provisional Alderpeak ranking by consequence, dependency, and recoverability.

<span id="hook-which-asset-matters-more"></span>

## Hook: Which asset matters more?

Imagine two items on Alderpeak's asset list. One is a small configuration file that helps connected equipment start correctly. Replacing the file itself would cost almost nothing. The other is an expensive dashboard server that can be rebuilt from a tested backup. Which one deserves protection first? If we answer by purchase price, we may protect the wrong thing. In security, an asset's value depends mainly on what happens if it is unavailable, altered, exposed, or misused.

<span id="what-counts-as-an-asset"></span>

## What counts as an asset?

An asset is anything Alderpeak needs to operate, earn revenue, meet obligations, or maintain trust. That includes equipment and software, but also customer information, product designs, maintenance access, supplier updates, records, people's time, and the ability to deliver a service safely. Some assets are physical and easy to count. Others are capabilities or relationships. A trusted supplier connection, for example, is valuable because work depends on it, yet that same connection can become a path for harm if it is misused. So we should not ask only, what did this cost? We should ask, what depends on it, who could be affected, and how quickly could Alderpeak recover?

<span id="judge-value-through-consequences"></span>

## Judge value through consequences

Module 1 gave us several consequence lenses: operational capability, safety, money, data, intellectual property, trust, and legal duties. Use them one at a time before comparing assets. If equipment cannot run, production or customer service may stop. If safety-related information or controls are wrong, people could be harmed, so safety is not just another price tag. Money includes repair, downtime, refunds, and staff effort, but it does not capture every loss. Data and designs may be copied without being removed, yet their exposure can still damage customers or Alderpeak's competitive position. Trust can decline after an incident even when systems are restored. Legal duties may require notification, investigation, or corrective action. A ranking that ignores these differences may look precise while hiding the decision that matters.

<span id="cheap-can-be-critical-expensive-can-be-replaceable"></span>

## Cheap can be critical; expensive can be replaceable

Now return to the configuration file. It may be cheap to store, but if the correct version is lost or changed, equipment may fail to start, behave unexpectedly, or require specialist help. Its value comes from dependency and timing, not file size. The expensive server may matter less in a particular scenario if service can move elsewhere, data is protected, and recovery has been tested. That does not make the server unimportant. It means value is contextual. The same asset can become more critical during a customer deadline, a maintenance window, a safety-related operation, or when no substitute is available. It can become less critical after redundancy, backups, or a safer design reduce the consequence of failure.

<span id="ranking-alderpeaks-assets"></span>

## Ranking Alderpeak's assets

Let us apply this to Alderpeak. The cloud customer dashboard sign-in is internet-facing, protects customer account information, and currently has broad internal permission with no extra gate, and whether its logs are reviewed is unconfirmed. Its compromise could affect customer data, trust, legal duties, and possibly internal systems, so it belongs near the top of our protection priorities. Connected industrial equipment and the information needed to operate it safely also rank highly because disruption or incorrect operation can affect service and safety. Remote maintenance access is valuable because specialists need it, but misuse could reach important systems, so the access path itself deserves strong protection. Supplier updates matter because Alderpeak depends on their integrity; a faulty or malicious update could spread beyond one device. The internal training system is different: it is not internet-facing, uses invented data, has limited permission, has reviewed logs, and has a scheduled patch. It still needs care, but a compromise there would usually have narrower consequences. Notice that we ranked consequences and dependencies, not purchase prices.

<span id="a-ranking-is-a-decision-aid"></span>

## A ranking is a decision aid

A ranking is a decision aid, not a measurement of absolute truth. Different teams may rank assets differently because they see different consequences, and new information should change the ranking. Record the reasons, assumptions, and review date so others can challenge them. With a small IT team and limited budget, Alderpeak cannot protect everything equally. It should focus first where failure or misuse would cause the widest or least reversible harm, while still applying sensible basic protection elsewhere. Before moving on, choose Alderpeak's top three assets and justify each choice in one sentence using consequence, dependency, and recoverability. In Lesson 6, we will examine who or what could threaten those assets, because value alone does not tell us how harm might occur.

## Key takeaway

A cheap component can be critical; an expensive asset can be replaceable. Ranking is a decision aid, not a measurement of truth.

## Key terms

- **Asset value:** judged mainly by the consequences of loss, alteration, exposure, or misuse — together with dependency and recoverability — not by replacement cost.
- **Recoverability:** how quickly and reliably a service or asset can be restored, based on tested recovery rather than hope.
- **Ranking:** a provisional decision aid that orders protection priorities with reasons recorded; it is not a measurement of absolute truth.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- NIST SP 800-30 Rev. 1, *Guide for Conducting Risk Assessments* — threat source/event, vulnerability, likelihood, impact, and risk as function of impact and likelihood. Authoritative definitions behind Lessons 6–7 plain-language wording.
- FIRST, CVSS v4.0 User Guide — https://www.first.org/cvss/user-guide.html — CVSS Base score measures severity, not risk, and should not be used alone to assess risk; Threat and Environmental metrics supplement Base.
