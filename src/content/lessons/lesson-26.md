---
course: applied-cybersecurity-fundamentals
module: 7
moduleTitle: "Engineering Security into Products"
lesson: "26"
order: 26
title: "Security Requirements and Threat Modelling"
description: "Write testable security requirements and threat-model Alderpeak's cloud dashboard."
duration: "5:33"
videoId: "NtLdVgmJVH0"
---

**What you will learn:** Write testable security requirements and threat-model Alderpeak's cloud dashboard.

<span id="hook-make-it-secure-is-not-a-requirement"></span>

## Hook: “Make it secure” is not a requirement

A product manager asks engineering to make Alderpeak's cloud dashboard secure, private, and easy to use. Everyone agrees, and nobody can test whether the result satisfies the request. Secure against whom? Private from which roles? Easy for which customer task, and what may the system refuse even when refusal is inconvenient?

Security requirements translate business, safety, privacy, and operational needs into statements that can be designed, reviewed, and tested. They name the actor, action, asset, condition, expected behaviour, and evidence. “Only an authorized customer administrator may approve remote support, approval expires, and the decision is recorded” can be tested. “Support access must be secure” cannot.

<span id="requirements-come-from-consequence"></span>

## Requirements come from consequence

Start with what must be protected and what failure would mean. Dashboard data may reveal customer operations. Support actions may change device behaviour. Billing and identity records may enable fraud or impersonation. Availability may matter during an incident, while integrity may matter more when a displayed status drives a safety or maintenance decision.

Requirements therefore cover more than keeping attackers out. They include authorization for each sensitive action, separation of duties where one person should not both request and approve, session and recovery behaviour, data minimization and retention, logging and alert ownership, update and rollback behaviour, accessibility and error messages, and safe failure when a dependency is unavailable. A requirement should also state what the product must not do, such as silently widening access during migration or retaining support recordings without a purpose.

Good requirements have scope and exceptions. Which customers, devices, regions, integrations, and legacy versions are included? Which emergency path exists, who may use it, and how is it reviewed? An exception without owner and expiry becomes the real design, whatever the requirement document says.

<span id="threat-modelling-makes-assumptions-visible"></span>

## Threat modelling makes assumptions visible

Threat modelling is a structured way to ask how a system could be misused or fail, before attackers or customers answer the question for you. Begin with a clear diagram: users, administrators, support staff, devices, dashboard, identity service, update service, data stores, suppliers, and the boundaries where trust or control changes. Draw data flows and label what each flow carries and who can initiate it.

Then examine abuse cases. A stolen customer session tries to approve support. A support employee exceeds an approved window. A device identity is copied to another device. An integration token with broad permission leaks. A supplier update is authentic but defective. Telemetry reveals more customer behaviour than its purpose requires. Each case asks what asset is harmed, which boundary is crossed, what control should prevent, detect, or limit it, and what evidence would show the control worked.

Threat modelling is not a prediction contest and not proof that unlisted attacks are impossible. Its quality depends on accurate architecture, honest assumptions, and updating the model when features, suppliers, data, or reach change. A model that only lists external hackers misses insider misuse, supplier failure, unsafe defaults, recovery deception, and ordinary mistakes with serious consequence.

<span id="prioritize-by-reachable-consequence"></span>

## Prioritize by reachable consequence

Not every modelled threat deserves the same response. Use Module 2 judgement: exposure, required access, privilege gained, data or operational consequence, detectability, recovery, and uncertainty. A flaw reachable by any internet user that exposes many customers differs from a flaw requiring physical access to one retired device, even if both sound severe in isolation.

Responses can change architecture, narrow permission, remove a feature, add detection, improve recovery, accept bounded residual risk, or delay release. The model should record rejected options and why, so a later team does not mistake an old constraint for a permanent truth.

<span id="alderpeak-threat-model-the-dashboard"></span>

## Alderpeak: Threat-model the dashboard

Alderpeak's dashboard model produces five requirements. Customer administrators approve time-limited support, and support cannot extend its own access. Device identity is unique, revocable, and monitored for impossible reuse. Integration tokens are scoped, expiring, and owned. Telemetry purpose and retention are enforced, not merely documented. Update failure leaves the device in a known state and alerts both customer and Alderpeak.

Each requirement names owner, test evidence, exception path, and residual risk. The diagram is now a decision record: what Alderpeak believes, what it will prove, and what would force the model to change.

## Key takeaway

A requirement you cannot test is a hope; a threat model you cannot challenge is a diagram.

## Key terms

- **Security requirement:** a testable statement of what a product must do or resist, so it can be verified rather than merely intended.
- **Threat modelling:** structured thinking about what could go wrong in a design — assets, boundaries, abuse cases, assumptions. It informs decisions; it does not prove safety.
- **Abuse case:** a description of how an attacker or misuse could defeat a feature, used to shape requirements.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- Cybersecurity and Infrastructure Security Agency and partners, *Shifting the Balance of Cybersecurity Risk: Principles and Approaches for Security-by-Design and -Default*, joint guidance — manufacturer ownership of customer security outcomes, secure defaults, transparency, and leadership responsibility at principle level.
- National Institute of Standards and Technology, *Secure Software Development Framework (SSDF) Version 1.1*, NIST SP 800-218, 2022 — prepare organization, protect software, produce well-secured software, and respond to vulnerabilities. A Version 1.2 / SP 800-218 Rev. 1 initial public draft was noted during verification; this package cites final Version 1.1 and does not treat the draft as final.
- National Institute of Standards and Technology, *Security and Privacy Controls for Information Systems and Organizations*, NIST SP 800-53 Rev. 5, 2020, including updates — design, configuration, audit, incident-response, and maintenance control context only; no catalogue mapping is taught.
- National Institute of Standards and Technology, *The NIST Cybersecurity Framework (CSF) 2.0*, NIST CSWP 29, 2024 — Govern, Identify, Protect, Detect, Respond, and Recover outcomes for product and supply-chain decisions at map level.
- National Institute of Standards and Technology, *Recommendations for Federal Vulnerability Disclosure Guidelines*, NIST SP 800-216, 2023 — disclosure programme structure and coordination concepts; federal context is not presented as a universal legal duty.
- ISO/IEC 29147:2018, *Vulnerability disclosure*, and ISO/IEC 30111:2019, *Vulnerability handling processes* — current published editions noted during verification, with revisions under development; cited for intake/disclosure versus internal handling distinction, not clause-level conformance.
- NIST SP 800-154, *Guide to Data-Centric System Threat Modeling*, remains an initial public draft in NIST listings checked for this package; it is not cited as a final standard, and threat modelling is taught from architecture, boundary, abuse-case, and assumption principles.

No reference is used to invent Alderpeak statistics, costs, savings, scores, legal deadlines, support periods, or guaranteed outcomes. Frameworks and standards are mapped at principle level and do not imply that every duty applies to every product or organization. Dated regulatory applicability belongs to Module 8 and must be re-verified from primary sources before publication.
