---
course: applied-cybersecurity-fundamentals
module: 5
moduleTitle: "Running Security in a Real Organization"
lesson: "20"
order: 20
title: "Back Up, Respond and Recover"
description: "Prepare tested restoration, incident roles, communications, evidence preservation, and tabletop decisions for Alderpeak."
duration: "5:29"
videoId: "TqmzDIMGUGE"
exerciseTitle: "Module 5 exercise: First-90-days operations and resilience plan"
---

**What you will learn:** Prepare tested restoration, incident roles, communications, evidence preservation, and tabletop decisions for Alderpeak.

<span id="hook-the-backup-succeeded-recovery-did-not"></span>

## Hook: The backup succeeded, recovery did not

Imagine ransomware encrypts Alderpeak's file services overnight. The backup dashboard shows successful jobs, so leadership relaxes, until restoration reveals that recent copies are also encrypted, the recovery account was disabled with a leaver, and nobody knows which systems must return first.

That gap between backup success and recovery success is the lesson. Resilience is an operating capability prepared in calm conditions, because incidents remove time, information, and sometimes the very systems the plan depends on.

<span id="backups-that-can-actually-restore"></span>

## Backups that can actually restore

A backup is a copy; recovery is a proven outcome. Protect copies from the same compromised identities and network paths as production, keep at least one copy harder for an attacker or mistake to alter or delete, encrypt defined stored copies with governed keys, and monitor failed jobs as operational defects.

Decide two plain questions before an incident. How much recent work can Alderpeak afford to lose, and how long can each critical service stay down before harm becomes unacceptable? Those answers differ for the portal, update service, finance, and internal tools, and they drive copy frequency, restoration order, and spending.

Then test restoration into an isolated environment, verify data and application behaviour, measure the real time and missing pieces, and fix what the test exposes. An untested backup is a hope with a schedule. Restoration must also avoid reintroducing the weakness, compromised account, or malicious content that caused the incident, so recovery includes identity reset, patching or isolation, and monitoring as services return.

<span id="respond-with-named-decision-owners"></span>

## Respond with named decision owners

Incident response needs roles decided in advance: who leads, who can isolate systems or revoke access, who decides customer and supplier communication, who engages legal and privacy support, who preserves evidence, and who can authorize emergency spending or service shutdown. Executives and owners set risk appetite and accept consequences; technical staff should not improvise business decisions alone, and leaders should not improvise technical facts.

First actions balance containment and evidence. Stop ongoing harm proportionately, preserve logs and relevant system state where feasible, record decisions and times, and avoid destroying the information needed to understand scope. Perfect evidence collection must not prolong serious harm, and hurried wiping must not erase the only record of what was taken or changed.

Communications should be accurate, timely, and bounded by what is known. Say what happened, what is affected, what Alderpeak is doing, what customers should do, and when the next update will come. Do not speculate, minimize, or promise restoration times that testing has not earned. Legal and regulatory duties depend on facts and jurisdiction, so qualified advice is part of the plan; this lesson states no deadlines.

<span id="ransomware-and-payment-reality"></span>

## Ransomware and payment reality

Ransomware combines encryption, possible data theft, extortion pressure, and operational disruption. Restoring from protected copies may recover availability, but it does not undo disclosure, prove the attacker is gone, or repair customer trust by itself.

Payment decisions are leadership decisions under legal, ethical, insurance, and operational pressure, with uncertain outcome. Paying does not guarantee decryption, deletion, or non-return. Alderpeak should decide its principles, advisers, and authority before an incident, while investing in the controls and recovery capability that make payment less likely to appear necessary.

<span id="tabletop-exercises-expose-the-seams"></span>

## Tabletop exercises expose the seams

A tabletop exercise walks decision-makers through a simulated incident without touching production. Use it to expose missing owners, unreachable contacts, unclear authority, supplier dependencies, communication delays, and recovery assumptions. Include operations, customer support, finance, legal and privacy support, communications, and key suppliers where appropriate.

Judge the exercise by decisions improved, not by whether participants sounded confident. Record gaps with owners and dates, update inventory, identity, logging, and backup arrangements, and repeat after major change. Governance provides accountability for preparation and residual risk; it does not guarantee that the next incident will be small.

<span id="alderpeak-prove-recovery"></span>

## Alderpeak: Prove recovery

Alderpeak restores the portal and finance service into isolation, measures time and data loss against its stated tolerances, repairs the recovery-account lifecycle, and runs a tabletop where leaders must choose isolation, communication, supplier engagement, and restoration order with incomplete facts.

Module 5 forms an operating loop: know what you have, govern who may act, maintain and observe systems, and prove recovery. Run that loop with owners and evidence, and security becomes daily practice rather than emergency theatre.

## Key takeaway

Recovery is proven by restoring safely under pressure, not by owning backups and a plan nobody has exercised.

## Key terms

- **Backup versus restoration:** a backup is a copy; restoration is proven only when data and services are actually recovered in a test, isolated from the original compromise.
- **Incident roles:** named responsibilities decided before an incident: who leads, who communicates, who preserves evidence, who decides.
- **Tabletop exercise:** a discussion walkthrough of a fictional incident to test decisions and expose gaps before a real one.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **Cybersecurity Framework (CSF) 2.0** (2024) — Govern, Identify, Protect, Detect, Respond, and Recover outcomes, including asset management, identity management, continuous monitoring, incident management, and recovery planning. Used at outcome level, not as a compliance claim.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — component inventory, account management, least privilege, audit, configuration, contingency, and incident-response control concepts. Control names are reference anchors only.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator, phishing-resistance, recovery, and session considerations at principle level.
- National Institute of Standards and Technology, **SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology** (2022) — patch identification, prioritization, installation, and verification as preventive maintenance.
- National Institute of Standards and Technology, **SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile** (2025) — current incident-response framing aligned to CSF 2.0; supersedes the Rev. 2 four-phase model.
- National Institute of Standards and Technology, **SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems** — contingency planning, backup, testing, and recovery concepts, adapted here for a fictional private organization without federal-duty claims.
- Center for Internet Security, **CIS Critical Security Controls v8.1** — inventory of enterprise and software assets, account and access management, secure configuration, vulnerability management, log management, data recovery, and incident-response safeguards at principle level.
- Cybersecurity and Infrastructure Security Agency, **phishing-resistant MFA and ransomware guidance** — plain-language support for stronger authentication, protected backups, tested restoration, and uncertain payment outcomes.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.

<div class="exercise-box">

## Module 5 exercise: First-90-days operations and resilience plan

Written scenario exercise using only fictional Alderpeak information. Do not use or upload information about your real organization.

Use fictional Alderpeak information only. Alderpeak has a small IT team, one security lead, product engineering, operations, legal and privacy support, and a limited budget. Produce a first-90-days plan in three phases, without inventing prices or numerical risk scores.

For each phase state:

1. The operational outcome, not only the tool or activity.
2. Inventory, identity, maintenance/configuration/logging, or recovery work included.
3. Named owner role and decision authority.
4. People, process, and technology elements.
5. Preventive, detective, or corrective purpose of each control.
6. Evidence that the control works, and its stated limit.
7. What is deliberately deferred, the residual risk, and the review trigger.
8. Supplier or shared-responsibility boundary where relevant.
9. Awareness or reporting support that avoids blame.
10. The date or event by which completion is confirmed.

Your plan must include unknown-item handling, leaver and supplier-account removal, privileged-access recovery, reachable-vulnerability prioritization, one configuration exception with expiry, alert ownership, protected backups, a tested restoration, incident decision roles, and a tabletop exercise. Do not propose hands-on configuration steps.

<details>
<summary>Reveal model reasoning</summary>

- **Days 1–30, see and stop the obvious harm:** reconcile inventory sources; assign owners to portal, dashboard, update service, finance, supplier paths, service accounts, and data copies; restrict and date unknown reachable items; remove leaver and expired supplier access with session/token revocation; protect recovery for privileged accounts; patch or compensate the most reachable vulnerabilities; confirm alert ownership; verify protected backup copies exist and schedule restoration testing. Evidence includes owner register, removal confirmations, backlog reasoning, and backup-job defect list. Residual risk remains high where inventory completeness, logging coverage, and restore capability are unproven.
- **Days 31–60, make it repeatable:** formalize joiner/mover/leaver triggers with human resources, procurement, and project closure; expire supplier and privileged access by default; run evidence-based access reviews; set configuration baselines, drift detection, and expiring exceptions; tune logging to defined questions with privacy and retention limits; isolate or retire unsupported items; test portal and finance restoration into isolation and repair gaps. Evidence includes sampled reviews, drift/exception register, alert-response records, and measured restore time and data loss.
- **Days 61–90, prove decisions under pressure:** run a tabletop with operations, support, finance, legal/privacy, communications, executives, and key suppliers; confirm incident authority, communication templates bounded by known facts, evidence preservation, ransomware principles and advisers; repeat restoration after fixes; report residual risks, deferred work, and next investment choices to leadership without claiming elimination of risk. Evidence includes tabletop gaps with owners/dates, updated plans, and retest results.
- Strong answers sequence by reachable consequence, name owners and evidence, state control limits, protect the inventory itself, separate supplier operation from Alderpeak accountability, support reporting without blame, and defer lower-consequence work explicitly. Weak answers buy tools first, treat inventory or backup dashboards as proof, leave shared or standing privileged access, patch by severity label alone, collect logs without response ownership, or promise guaranteed recovery.

</details>

</div>

After the exercise, try the Module 5 practice questions below. Select an answer, then press Check. There is no pass threshold, and practice scores do not affect your certificate of completion.
