---
course: applied-cybersecurity-fundamentals
module: 4
moduleTitle: "Fundamental Security Principles"
lesson: "15"
order: 15
title: "Least Privilege and Separation of Duties"
description: "Redesign a broad Alderpeak role using least privilege, separation of duties, and a governed emergency path."
duration: "6:35"
videoId: "8OdyjcJpb1k"
---

**What you will learn:** Redesign a broad Alderpeak role using least privilege, separation of duties, and a governed emergency path.

<span id="hook-helpful-access-becomes-blast-radius"></span>

## Hook: Helpful access becomes blast radius

An Alderpeak support lead can view every account, change settings, approve refunds, manage users, export records, and alter logs. Helpful on busy days, this lets one stolen session, mistaken click, or dishonest action travel far beyond the task.

The lead need not be untrusted; consequence is concentrated in one identity. Least privilege and separation of duties reduce it while preserving real work. Think of this as designing the size of a possible accident or compromise before it happens. The question is not only who is trusted today, but how much harm one identity could cause if trust, judgement, or session security failed tomorrow.

<span id="least-privilege-only-the-power-the-task-needs"></span>

## Least privilege: Only the power the task needs

Least privilege gives a person, service, device, or process only access necessary for its task, scope, and duration: recent logs for one customer's equipment, not all records; dashboard status reads and narrow writes, not account administration or unrelated reach. Scope should follow the work in front of the person. Temporary elevation for a named customer, system, or incident is usually easier to justify and review than permanent access granted because a similar need might arise someday.

Privilege covers actions, records or systems, standing versus temporary access, and power to grant more. Standing breadth is convenient, but continuously available to mistakes, malware, stolen sessions, and misuse.

It must not make work unusable: poor restriction breeds shared accounts, copied data, unofficial tools, and permanent exceptions. Provide usable legitimate and deliberate exceptional paths; if diagnosis needs whole databases, fix the tool or data view. Exceptions should have owners and expiry dates. Otherwise yesterday's urgent workaround quietly becomes today's normal access, long after the original reason, project, or responsible manager has disappeared from view.

<span id="processes-need-limits-too"></span>

## Processes need limits too

Software needs limits too. In Lesson 8, the dashboard's broad internal reach increased one vulnerability's consequence. Separate service identities, narrow data access, and restricted destinations limit compromised code; development convenience is no justification for administrative reach.

It does not make flaws harmless or guarantee detection; legitimate access can be misused. It reduces reachable consequence alongside patching, authorization, segmentation, logging, and recovery.

<span id="separation-of-duties-no-single-person-completes-the-sensitive-act"></span>

## Separation of duties: No single person completes the sensitive act

Separation of duties prevents one person completing a sensitive process alone: request versus approve payment, prepare versus authorize release, create versus review or activate privileged accounts. Independent decisions precede irreversible or hard-to-detect consequence. The reviewer needs enough information and authority to say no, pause, or ask for correction. A second click without context, time, or real independence adds ceremony rather than protection.

It also protects honest people: reviewers catch wrong accounts, unsafe settings, or misunderstood instructions and test necessity, scope, and evidence.

Limits remain: collusion and rubber-stamping. Small teams should focus on highest-consequence actions, with compensating evidence, rotation, delay, or external approval where proportionate. A shared all-powerful administrator makes separation fictional.

<span id="emergency-access-must-be-designed-before-the-emergency"></span>

## Emergency access must be designed before the emergency

Limits must still permit outage response. Break-glass access is a governed exception: named person, defined incident, strong authentication, explicit activation, time limit, alerts, records, and prompt review—tested, without depending on one individual.

It is not a permanent back door. Routine use signals faulty roles; silent, unlimited, unreviewed activation recreates broad access. Define activators, conditions, limits, expiry, and reviewers. Review should compare what was done with the incident that justified activation, confirm elevated access has ended, and decide whether normal permissions or procedures need changing so the same emergency path is not needed repeatedly.

<span id="social-engineering-targets-the-exception-path"></span>

## Social engineering targets the exception path

Help desks are targets: callers imitate employees or suppliers, invent urgency, and seek resets, authentication changes, or privilege. Social engineering manipulates people or procedures rather than defeating technology directly.

Verify via known contacts or independent channels, approve sensitive changes, delay or limit high-risk recovery, and allow pausing without punishment. Voice, caller display, and public details are fragile; help quickly without letting callers control authentication. Staff need scripts and escalation routes for pressure, threats, or claimed executive authority. If pausing feels personally risky, procedure on paper may collapse exactly when an attacker applies the greatest urgency.

<span id="alderpeak-redesign-the-role"></span>

## Alderpeak: Redesign the role

For Alderpeak's support lead, separate daily work from exceptional power. Daily access covers assigned customers, diagnostic views, and defined setting changes, with approval where consequence is high. Refund approval, bulk export, privileged-account creation, and log administration move to different roles or require independent approval. The dashboard process gets its own narrow service identity, not borrowed human administrative reach.

Emergency elevation stays individual, time-limited, alerted, recorded, and reviewed; recovery is independently verified. Not zero risk, but a smaller blast radius, fewer single-person harm paths, and evidence of designs too tight, loose, or bypassed. That evidence should feed redesign, not merely discipline individuals. Repeated exceptions, slow approvals, or frequent emergency use are signals about the system of work Alderpeak has created.

## Key takeaway

Give each person and process only the power the task needs, and divide sensitive actions so one compromised or mistaken identity cannot complete them alone.

## Key terms

- **Least privilege:** each person and process gets only the access needed for its work — limited by action, scope, and duration, including the power to grant access to others.
- **Separation of duties:** splitting a sensitive task so no one person can complete and approve it alone; collusion and rubber-stamp review remain possible.
- **Emergency access:** a governed break-glass path that is tested, time-limited, alerted, recorded, and reviewed — not a routine shortcut.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **FIPS Publication 199, Standards for Security Categorization of Federal Information and Information Systems** (February 2004) — confidentiality, integrity, and availability objectives and potential-impact framing.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator types, phishing resistance, MFA, recovery, and session considerations. This foundation course uses principle-level treatment only and does not teach assurance-level implementation.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — AC-5 Separation of Duties, AC-6 Least Privilege, SC-7 Boundary Protection, and related audit/accountability controls. Control names are reference anchors, not a compliance claim.
- National Institute of Standards and Technology, **SP 800-12 Rev. 1, An Introduction to Information Security** — foundational security principles and control concepts.
- National Institute of Standards and Technology, **NIST Privacy Framework 1.1** — privacy risk, data lifecycle, and governance concepts at principle level.
- Cybersecurity and Infrastructure Security Agency, **More than a Password / phishing-resistant MFA guidance** — plain-language support for stronger authentication and phishing limits.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.
