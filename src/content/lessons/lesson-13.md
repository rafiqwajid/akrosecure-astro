---
course: applied-cybersecurity-fundamentals
module: 4
moduleTitle: "Fundamental Security Principles"
lesson: "13"
order: 13
title: "Confidentiality, Integrity and Availability"
description: "Set and justify different confidentiality, integrity, and availability priorities for three Alderpeak systems, including the purpose and limits of encryption."
duration: "6:21"
videoId: "UNgw9iwHU7I"
---

**What you will learn:** Set and justify different confidentiality, integrity, and availability priorities for three Alderpeak systems, including the purpose and limits of encryption.

<span id="hook-one-system-three-different-failures"></span>

## Hook: One system, three different failures

Imagine Alderpeak's portal works perfectly, except every customer can see another customer's account information. It is available and records may be accurate, yet this is a serious security failure.

Or nobody unauthorized can see it and records are correct, but customers cannot sign in when they need support. Or it is fast and private, while balances, equipment status, or history quietly show wrong values. Three failures need three kinds of protection. Notice that fixing one failure does not automatically fix the others. Restoring sign-in does not correct wrong values, and hiding records does not make a service dependable. Each property needs its own reasoning, controls, and evidence that the protection is working.

<span id="three-properties-three-questions"></span>

## Three properties, three questions

Confidentiality asks: who may see or receive this information? Loss means disclosure to someone or something unauthorized. Customer details, employee records, designs, and credentials usually need strong confidentiality, though harm depends on what is disclosed and to whom.

Integrity asks: is information or the system still what it should be, without improper change or destruction? A price, permission, update, sensor reading, or payment instruction can be confidential and available, yet dangerously wrong. It also includes practical authenticity: genuinely from the claimed source, unaltered on the way.

Availability asks: can authorized people and systems use it when needed, reliably and in time? A switched-on server is not enough. A dashboard unable to retrieve current status, or recovery slower than the business can tolerate, may fail.

These form the CIA triad—a memory aid, not a ranking. Confidentiality is not automatically first; availability is not an afterthought. Priority depends on system, information, users, timing, and consequence. That is why copying another system's ranking can mislead. Ask what loss would cause the greatest harm here, how quickly that harm would appear, whether it could be reversed, and who would bear it. The answers may differ even when the underlying technology looks similar.

<span id="priorities-change-by-system"></span>

## Priorities change by system

For the portal, confidentiality protects account information; integrity matters because customers and staff act on status and history; availability supports the promised service. A short outage may be tolerable with another support route and no safety decision depending on it. Disclosure or silently wrong information may be harder to undo.

For updates to connected equipment, integrity usually leads: an altered or wrongly targeted update could affect many systems at once. Availability matters because delayed fixes leave weaknesses exposed and interrupted updates create inconsistent states. Confidentiality may protect release plans or customer-specific packages, but public announcement does not make a changeable update harmless.

In finance, integrity is central: altered payment instructions, account details, or approvals can move money and corrupt decisions. Confidentiality protects financial and employee information. Availability peaks around payroll, payment, reporting, and closing deadlines. Priority reflects consequence and timing, not a permanent technology label.

<span id="encryption-helps-a-specific-property-on-a-specific-path"></span>

## Encryption helps a specific property on a specific path

Encryption is not security in a box. It transforms readable information so only a holder of the right key can recover it, supporting confidentiality across a network or in storage others might obtain. Authenticated encryption and related mechanisms can help detect alteration, depending on design.

But it protects a defined path or state, not either end. A taken-over account may cause decryption for the attacker; endpoint malware may read data before encryption or after decryption; encryption does not judge a malicious or careless operator. An encrypted connection to a malicious site protects the wrong conversation from eavesdroppers.

Never ask only, “Is it encrypted?” Ask what, between which points or in which state, who holds keys, how the other end is authenticated, what happens at endpoints, and what remains unprotected. Naming encryption's boundary is part of using it well. Key custody deserves the same precision. If keys are stored beside the protected copies, shared too widely, or controlled by an account with excessive access, the practical protection may be much weaker than the word encrypted suggests to a non-specialist reader.

<span id="trade-offs-are-real"></span>

## Trade-offs are real

Controls can strain another property: stronger checks delay urgent work; many copies aid availability but need protection; locking down after suspicious changes preserves integrity but interrupts service. Choose consciously, explain the trade-off, and monitor the balance.

Tested backups support availability and restoring integrity, but copies need confidentiality and integrity protection. Restoring an old copy may reintroduce a weakness or lose legitimate changes. Controls help; they do not erase judgement.

<span id="alderpeak-set-the-priorities"></span>

## Alderpeak: Set the priorities

Alderpeak's starting position: portal—confidentiality and integrity lead, availability follows the customer promise and alternative support; updates—integrity leads, availability follows, confidentiality protects customer-specific or pre-release material; finance—integrity leads, confidentiality close behind, availability rises at deadlines.

These are not scores or permanent rankings; safety functions, contracts, or new data could change them. Record priority, consequence, controls, their limits, and review triggers—an engineering decision, not a poster.

## Key takeaway

Protect the property whose loss would hurt this system most, without pretending the other two do not matter.

## Key terms

- **Confidentiality:** information is reachable only by those authorized to see it.
- **Integrity:** information and systems are accurate and unchanged except by authorized action.
- **Availability:** systems and information are usable when needed. Priorities among the three depend on context; none always ranks first.
- **Encryption:** protecting information along a defined path or in a defined stored state. It does not by itself make endpoints, accounts, or operators trustworthy.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **FIPS Publication 199, Standards for Security Categorization of Federal Information and Information Systems** (February 2004) — confidentiality, integrity, and availability objectives and potential-impact framing.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator types, phishing resistance, MFA, recovery, and session considerations. This foundation course uses principle-level treatment only and does not teach assurance-level implementation.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — AC-5 Separation of Duties, AC-6 Least Privilege, SC-7 Boundary Protection, and related audit/accountability controls. Control names are reference anchors, not a compliance claim.
- National Institute of Standards and Technology, **SP 800-12 Rev. 1, An Introduction to Information Security** — foundational security principles and control concepts.
- National Institute of Standards and Technology, **NIST Privacy Framework 1.1** — privacy risk, data lifecycle, and governance concepts at principle level.
- Cybersecurity and Infrastructure Security Agency, **More than a Password / phishing-resistant MFA guidance** — plain-language support for stronger authentication and phishing limits.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.
