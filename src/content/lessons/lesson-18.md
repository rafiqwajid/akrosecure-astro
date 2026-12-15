---
course: applied-cybersecurity-fundamentals
module: 5
moduleTitle: "Running Security in a Real Organization"
lesson: "18"
order: 18
title: "Identity Lifecycle and Privileged Access"
description: "Fix Alderpeak's joiner, mover, leaver, supplier-account, privileged-access, and recovery processes."
duration: "5:34"
videoId: "e8bVgfRPQXI"
---

**What you will learn:** Fix Alderpeak's joiner, mover, leaver, supplier-account, privileged-access, and recovery processes.

<span id="hook-the-account-that-outlived-the-job"></span>

## Hook: The account that outlived the job

Imagine a supplier engineer finishes an Alderpeak project, changes employer, and still holds a working remote-access account months later. Nobody acted maliciously. The project closed, the contract file was archived, and the account simply had no owner watching its end date.

Identity failures are often lifecycle failures. Access is granted during urgency, broadened during incidents, and forgotten during normal work. Running security means treating every account as something with a beginning, a purpose, changes, review, and an end.

<span id="joiner-mover-leaver"></span>

## Joiner, mover, leaver

A joiner process creates one individual identity, verifies the person through a trusted channel, grants only the access the starting role needs, and records who approved it. Strong authentication is enrolled before privileged access is used, not promised for later.

A mover process is where organizations quietly fail. When someone changes team, project, manager, or supplier, old access must be removed as deliberately as new access is added. Otherwise permissions accumulate until a long-serving employee or supplier contact can reach systems no current role justifies. Role changes should trigger review of privileged, customer-data, finance, and remote access first.

A leaver process disables access promptly when employment or engagement ends, revokes sessions and tokens, recovers devices and keys, transfers ownership of records and service accounts, and confirms completion with evidence. Disabling a password while leaving active sessions, application tokens, or supplier-side accounts untouched is an unfinished removal.

<span id="suppliers-and-service-accounts"></span>

## Suppliers and service accounts

Supplier access needs the same lifecycle with an Alderpeak owner, a named purpose, an expiry, and a contract or ticket that explains why it exists. Shared responsibility must be explicit: the supplier may operate its own identity system, but Alderpeak still decides who may enter its systems, with what scope, and when that permission ends. A supplier's assurance does not transfer Alderpeak's accountability for its own authorization decision.

Service accounts, the identities software uses, need owners too. Each should have a narrow purpose, protected credentials, rotation or replacement when staff or suppliers change, and monitoring for use outside its expected pattern. An ownerless service account with broad power is privileged access nobody is governing.

<span id="privileged-access-and-strong-authentication"></span>

## Privileged access and strong authentication

Privileged access should be separate from daily access, individually attributable, time-limited where feasible, approved for sensitive actions, alerted, recorded, and reviewed. Standing administrator power for convenience recreates the blast radius from Lesson 15.

For remote and privileged access, prefer phishing-resistant authentication such as correctly implemented passkeys or security keys, where the private credential is not typed into a page. That reduces credential theft; it does not authorize later actions, protect a compromised endpoint completely, or fix broad permissions. Typed codes and push approvals can still be manipulated under pressure, so authorization scope, session protection, and monitoring remain necessary.

<span id="recovery-is-part-of-authentication"></span>

## Recovery is part of authentication

Account recovery decides who can become the user again after a lost device, forgotten password, or locked account. If recovery is weaker than sign-in, attackers will choose recovery. Social engineering targets exactly this seam, imitating employees, executives, and suppliers with urgency and plausible detail.

Design recovery as a security process: verify through independent known channels, require approval for privileged or authentication changes, delay or limit high-risk changes where proportionate, notify the legitimate user through existing contact points, and record every step. Help-desk staff need authority to pause without punishment and a script for pressure. Awareness training supports this, but the goal is a process that protects people on a tired, busy day, not blame after a convincing deception.

Access reviews close the loop. Owners periodically confirm that people, suppliers, and service accounts still need their access, with evidence sampled rather than rubber-stamped. Remove first and re-approve where need is unclear for high-consequence access. The measure is not how many reviews were signed; it is how much unjustified access was found and removed.

<span id="alderpeak-fix-the-process"></span>

## Alderpeak: Fix the process

Alderpeak ties every supplier and privileged account to an owner, purpose, scope, and expiry. Project closure and role change trigger removal and session revocation, recovery for privileged access requires independent verification and approval, and owners review remaining access with evidence.

The result is not perfect identity security. It is a lifecycle where access has a reason to exist, a date to end, and a person accountable for both.

## Key takeaway

Access should arrive with the role, change with the role, and leave with the person, and recovery must not become the easiest way in.

## Key terms

- **Joiner, mover, leaver:** the identity lifecycle: access granted on arrival, changed on role moves, and removed promptly on departure — including supplier and service accounts.
- **Privileged access:** access that can change systems or reach sensitive data; it needs tighter limits, recording, and review.
- **Recovery path:** how access is regained when credentials are lost; a weak recovery path can bypass strong sign-in.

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
