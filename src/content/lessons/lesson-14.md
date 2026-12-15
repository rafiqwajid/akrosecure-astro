---
course: applied-cybersecurity-fundamentals
module: 4
moduleTitle: "Fundamental Security Principles"
lesson: "14"
order: 14
title: "Authentication, Authorization and Accountability"
description: "Distinguish authentication, authorization, and accountability and apply all three to Alderpeak remote-support access."
duration: "6:33"
videoId: "HdrjbL-SivQ"
---

**What you will learn:** Distinguish authentication, authorization, and accountability and apply all three to Alderpeak remote-support access.

<span id="hook-the-right-person-the-wrong-permission"></span>

## Hook: The right person, the wrong permission

A supplier engineer genuinely signs in to diagnose an Alderpeak customer fault, then opens unrelated records, changes a setting outside the agreed work, and leaves no clear record. Was security working?

Partly. Authentication may have worked. Authorization failed if reach exceeded the task. Accountability failed if Alderpeak cannot reconstruct approval, access, changes, and session end. Three questions were collapsed into one login. A useful review therefore refuses to treat sign-in success as the whole story. It asks separately whether identity evidence was strong, whether permission matched the approved task, and whether the resulting record would let another person reconstruct the session without relying on memory or goodwill.

<span id="authentication-who-or-what-is-claiming-access"></span>

## Authentication: Who or what is claiming access?

Authentication gains confidence that a person, device, or service is who or what it claims to be. Passwords evidence something known; registered phones or security keys, something held; fingerprint or face checks may unlock a device or credential locally. These categories matter because evidence can fail in different ways. A known secret can be guessed or disclosed, a held device can be lost, and a local biometric unlock depends on the device and its enrollment. Naming the evidence helps expose those failure modes.

Multi-factor authentication combines distinct evidence, so one stolen item is less likely to suffice. It is not magic: typed codes can be relayed or reused while valid, sessions stolen, and weak recovery can replace strong evidence with weak.

Correctly implemented, service-bound passkeys and security keys can be phishing-resistant: the private credential is not typed into the page and responses are not reusable secrets. They do not prove later actions wise, authorized, or freely performed; device loss, recovery, enrollment, sessions, and authorization still matter.

<span id="authorization-what-is-this-authenticated-entity-allowed-to-do"></span>

## Authorization: What is this authenticated entity allowed to do?

Authorization decides permitted actions using identity, role, device, customer, equipment, time, approval, location, risk, and operation. Reading logs, viewing contacts, changing settings, exporting records, and approving releases are distinct permissions.

An authenticated insider, supplier, or compromised account can still exceed its task. Separate viewing from changing, one customer from all, routine from exceptional work, and revoke access when tasks, roles, or trust change.

Authorization is not a one-time gate: diagnosis must not silently become export permission. Sensitive actions may need fresh authentication, approval, or a narrower temporary grant. Check the attempted action, not just sign-in. Time limits help make that check meaningful. Access granted for a named fault should expire when the work ends, rather than waiting for someone to remember a manual cleanup weeks later, after roles or supplier arrangements have changed.

<span id="accountability-can-we-prove-who-did-what"></span>

## Accountability: Can we prove who did what?

Accountability attributes actions to an identity with reliable evidence for review, learning, dispute, or investigation: who authenticated and approved, scope, views and changes, session times, and emergency use.

Logs alone are insufficient. Shared accounts hide the person; wrong clocks, gaps, or administrator-alterable logs weaken evidence; unreviewed records protect late. Collect for a defined purpose, protect and limit access, retain only as justified.

It is not mainly blame: it confirms scope, reconstructs faults, supports revocation and correction, and shows customers what happened. Without it, disagreements become competing memory. Good records also protect the supplier engineer. If an unrelated change occurs during the same period, clear scope and session evidence can show what that engineer did and did not do, instead of leaving suspicion to fill the gap.

<span id="phishing-attacks-the-seams"></span>

## Phishing attacks the seams

Phishing induces people to reveal credentials, approve sign-in, run malicious content, send information, or act harmfully, often imitating suppliers, executives, customers, or sign-in pages. Urgency, authority, familiarity, and workload reduce checking.

“Inspect carefully” cannot be the whole control: people are tired, rushed, new, or shown real details from compromised mailboxes or public sources. Design should limit stolen passwords and codes, bind authentication to the legitimate service where feasible, restrict authorization, protect recovery, and expose unusual actions.

Training matters, with fast, blame-free reporting and verification through a separate known channel. Still, design as if some messages will deceive some people, and limit resulting damage. Reporting should be easy enough to use during a busy shift, and the first response should preserve evidence and contain possible credential exposure rather than punish the person who raised the concern. That response culture affects whether the next report arrives quickly.

<span id="alderpeak-review-remote-support"></span>

## Alderpeak: Review remote support

For Alderpeak's supplier engineer, separate the three questions. Authentication: an individual account with strong, preferably phishing-resistant authentication for privileged remote access. Authorization: only the named equipment, diagnostic functions, and approved time window; separate viewing logs from changing settings or exporting records. Accountability: record approval, session times, scope, significant views and changes, and review exceptions.

If any leg is missing, say so. Strong authentication with broad authorization permits excessive access. Narrow authorization with shared accounts weakens attribution. Detailed logs with weak authentication may faithfully record an impersonator. Identity, permission, and evidence must be designed together; none substitutes for the others.

## Key takeaway

Proving who someone is does not decide what they may do, and neither replaces evidence of what happened.

## Key terms

- **Authentication:** proving an identity claim — showing you are who the account says you are.
- **Authorization:** deciding what an authenticated identity may do. Authentication does not grant permission by itself.
- **Accountability:** being able to attribute actions to an identity afterwards, through records that are protected and reviewed.
- **Phishing-resistant authentication:** methods, such as passkeys, that cannot be replayed on a look-alike site the way typed codes can; session theft and recovery still need care.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **FIPS Publication 199, Standards for Security Categorization of Federal Information and Information Systems** (February 2004) — confidentiality, integrity, and availability objectives and potential-impact framing.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator types, phishing resistance, MFA, recovery, and session considerations. This foundation course uses principle-level treatment only and does not teach assurance-level implementation.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — AC-5 Separation of Duties, AC-6 Least Privilege, SC-7 Boundary Protection, and related audit/accountability controls. Control names are reference anchors, not a compliance claim.
- National Institute of Standards and Technology, **SP 800-12 Rev. 1, An Introduction to Information Security** — foundational security principles and control concepts.
- National Institute of Standards and Technology, **NIST Privacy Framework 1.1** — privacy risk, data lifecycle, and governance concepts at principle level.
- Cybersecurity and Infrastructure Security Agency, **More than a Password / phishing-resistant MFA guidance** — plain-language support for stronger authentication and phishing limits.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.
