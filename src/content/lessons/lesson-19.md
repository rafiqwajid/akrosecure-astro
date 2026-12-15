---
course: applied-cybersecurity-fundamentals
module: 5
moduleTitle: "Running Security in a Real Organization"
lesson: "19"
order: 19
title: "Patch, Configure, Log and Manage Vulnerabilities"
description: "Prioritize Alderpeak's maintenance backlog using exposure, exploitability, consequence, secure configuration, logging, and control limits."
duration: "5:53"
videoId: "mn8qubKeEAQ"
---

**What you will learn:** Prioritize Alderpeak's maintenance backlog using exposure, exploitability, consequence, secure configuration, logging, and control limits.

<span id="hook-two-patches-one-maintenance-window"></span>

## Hook: Two patches, one maintenance window

Alderpeak has one short maintenance window and two urgent-looking fixes. One is a severe flaw in an isolated training system with invented data and reviewed logs. The other is a moderate flaw in the internet-facing portal that runs with broad internal permission. Which goes first?

Lesson 8 already answered the shape of this question: context decides. Running vulnerability management means turning that judgement into a repeatable process, with configuration and logging beside patching rather than after it.

<span id="preventive-detective-corrective"></span>

## Preventive, detective, corrective

Name the purpose of each control. Preventive controls try to stop harm before it succeeds: patching, secure configuration, least privilege, segmentation, and strong authentication. Detective controls notice that something may be wrong: logging, monitoring, alerts, and review. Corrective controls limit and repair harm: isolating a system, revoking access, rolling back a change, restoring from backup, and fixing the cause.

No category substitutes for another. Patching without logging leaves Alderpeak blind to exploitation that already happened. Logging without response ownership only records the incident in higher detail. Recovery without fixing the entry path invites repetition. Every control needs an owner, a purpose, a limit, and evidence that it works.

<span id="prioritize-by-reachable-consequence"></span>

## Prioritize by reachable consequence

Prioritize vulnerabilities by reachable consequence. Ask whether the weakness is exposed to the internet, customers, suppliers, or broad internal access; whether exploitation is known or plausible; what identity and data the affected process can reach; whether compensating controls genuinely reduce the path; and how quickly harm would matter.

Severity labels help, but they do not know Alderpeak's architecture. A moderate portal flaw with broad permission may outrank a severe isolated flaw. Conversely, a severe flaw in a reachable update or identity component may demand emergency action even before every detail is known. Record the reasoning, the owner, the deadline Alderpeak sets for itself, and the evidence that would change the order.

Patching itself needs care. Test proportionately, plan rollback, communicate downtime, verify the fix actually installed, and watch for breakage. Unsupported software cannot be patched into safety; it must be isolated, replaced, or retired with the risk explicitly owned. Delay can be a reasoned decision with compensating controls and an expiry, never a silent habit.

<span id="secure-configuration-and-safe-defaults"></span>

## Secure configuration and safe defaults

Secure configuration means systems start and remain in a state that exposes only what their purpose requires: unnecessary services off, default credentials removed, broad permissions narrowed, encryption enabled for defined paths and stored copies, updates and logging on, and administrative access restricted. Safe defaults protect the common case without depending on every operator remembering every setting.

Configuration drifts. Projects add exceptions, suppliers request openings, troubleshooting disables a protection, and nobody restores it. Manage approved baselines, detect drift, expire exceptions with owners, and review whether the exception is still needed. Usability matters: if the secure path is unusable, people will route around it, so provide a legitimate path that is easier than the workaround.

This is operations, not the whole of product design. Lesson 25 examines building security into products. Here, Alderpeak configures what it runs, verifies the result, and treats every exception as a decision with a limit.

<span id="logging-detection-and-malware-limits"></span>

## Logging, detection, and malware limits

Logging should answer defined questions: who authenticated, what privileged action occurred, which boundary was crossed, what changed, and whether expected events stopped arriving. Protect logs from alteration, synchronize time, limit access, retain them for a justified period, and review alerts with an owner who can act. Collecting everything forever creates privacy risk, cost, and noise that hides the important signal.

Endpoint protection and malware controls reduce known and some unknown malicious execution, and they can isolate or alert. They do not make unpatched, over-privileged, or poorly configured systems safe, and they may miss novel, fileless, or legitimately signed misuse. Patching, least privilege, segmentation, application control where proportionate, logging, and tested recovery limit malware impact together. Awareness helps people report suspicious messages quickly, without blame; it is not a substitute for technical and process controls.

<span id="alderpeak-prioritize-the-backlog"></span>

## Alderpeak: Prioritize the backlog

Alderpeak patches the reachable portal flaw first, restricts its broad permission as a compensating control, and checks logs for prior exploitation. The isolated training system is scheduled next with its isolation verified, not assumed. Unsupported items get isolation or retirement owners, configuration exceptions receive expiry dates, and every alert path names who responds.

The backlog becomes a governed queue: reachable consequence first, evidence recorded, limits stated, and no control trusted beyond what it can actually do.

## Key takeaway

Patch what attackers can reach and misuse first, configure safe defaults, and log for decisions, not for comfort.

## Key terms

- **Vulnerability management:** finding, prioritizing, fixing, and verifying weaknesses, ordered by reachable consequence rather than severity label alone.
- **Secure configuration:** settings chosen deliberately for safety, checked for drift, with owned and expiring exceptions.
- **Logging:** recording activity for a defined purpose, with the records protected, privacy-governed, and actually reviewed.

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
