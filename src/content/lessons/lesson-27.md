---
course: applied-cybersecurity-fundamentals
module: 7
moduleTitle: "Engineering Security into Products"
lesson: "27"
order: 27
title: "Architecture, Verification and Testing"
description: "Choose proportionate verification evidence for an Alderpeak release decision."
duration: "5:44"
videoId: "avNqg65sC1g"
---

**What you will learn:** Choose proportionate verification evidence for an Alderpeak release decision.

<span id="hook-the-penetration-test-passed"></span>

## Hook: “The penetration test passed”

A release meeting hears welcome news: the penetration test found no critical issue. Someone asks whether the dashboard is ready. The honest answer depends on what was tested, which version and configuration, what accounts and data were available, which paths were out of scope, what changed since, and whether the requirements from Lesson 26 were ever verified.

Penetration testing is authorized simulated attack activity against a defined scope. It can reveal exploitable paths and validate whether controls resist realistic techniques. It cannot prove that untested features are safe, that design assumptions are sound, that supplier components will remain trustworthy, or that operations can detect and recover from misuse. A clean report is evidence with boundaries, not a certificate of security.

<span id="architecture-review-catches-different-failures"></span>

## Architecture review catches different failures

Verification begins before testing a running product. Architecture review challenges boundaries, identity, permission, data flows, failure behaviour, and supplier dependencies against requirements and the threat model. It asks whether support can extend its own access by design, whether one customer can reach another customer's data through an integration, and whether update failure leaves devices in a known state.

Design review has limits. Diagrams can omit real integrations, reviewers can share the same blind spot, and implemented behaviour can drift from the approved design. That is why review evidence must connect to build, configuration, and operational evidence for the exact release candidate.

<span id="layer-evidence-by-question"></span>

## Layer evidence by question

Each verification method answers a different question. Requirements traceability asks whether every important requirement has an owner and a test. Code review and automated analysis can find classes of implementation flaws, but they miss business-logic abuse and unsafe architecture. Dependency and component review identifies known vulnerable or unsupported parts, while a component inventory alone does not prove those parts are reachable or safe.

Functional security testing checks expected behaviour: authorization denied, approval expiry enforced, token scope respected, logs recorded, retention applied, recovery resisted impersonation, and rollback worked. Abuse-case testing follows the threat model through realistic misuse. Performance and failure testing asks whether controls still behave when identity, logging, or update services are slow or unavailable. Operational readiness verifies alert ownership, support procedures, vulnerability intake, customer communication, and recovery practice.

Evidence should state version, configuration, scope, date, tester or owner, result, limitations, and unresolved findings. “Tested” without those details cannot support a later decision, especially after code, suppliers, defaults, or reach change.

<span id="findings-need-risk-decisions-not-theatre"></span>

## Findings need risk decisions, not theatre

A finding is not automatically a release blocker, and a low label is not automatically safe. Judge reachable consequence in Alderpeak's context: who can exploit or trigger it, what privilege or data it exposes, whether detection and recovery limit harm, which customers are affected, and what uncertainty remains. A reachable authorization flaw affecting many customers may stop release. A narrow issue in a disabled legacy feature may be removed, restricted, or accepted for a bounded period by an authorized owner.

Fixing the visible symptom is not always enough. Ask whether the same flaw class exists elsewhere, whether the requirement or threat model missed it, and what regression evidence prevents return. Root-cause learning turns one finding into product improvement; ticket closure alone may only hide the pattern.

Release criteria should be agreed before results arrive. Otherwise every inconvenient finding becomes a negotiation about whether the rule really meant this case. Criteria can require no unresolved reachable authorization flaw, no unsupported component in an exposed path, proven rollback, and an accountable owner for every accepted issue. They should also define when a late change restarts verification, because a small identity or update change can invalidate evidence gathered for the previous candidate.

<span id="alderpeak-choose-the-release-evidence"></span>

## Alderpeak: Choose the release evidence

Alderpeak requires five evidence groups before release. Architecture review confirms boundaries and support approval. Requirement tests prove expiry, scope, retention, logging, and rollback. Component review identifies unsupported dependencies and update provenance. Abuse-case testing covers stolen session, copied device identity, leaked token, and support overreach. Operations rehearses alert response, vulnerability intake, and customer communication.

The penetration test is scoped after those basics, against the release candidate, with findings tied to requirements and residual risk. Release approval names unresolved issues, affected customers, compensating limits, owner, expiry, and the evidence that would reverse the decision. Confidence is layered, dated, and honest about its edges.

## Key takeaway

Release confidence comes from layered evidence against requirements, not from one test with a clean report.

## Key terms

- **Verification:** checking, with evidence proportionate to the decision, that requirements are met.
- **Penetration test:** an authorized simulated attack within an agreed scope and time; results describe that scope, not the whole product forever.
- **Component risk:** a vulnerable component matters according to whether the flaw is reachable and exploitable in this product, not by its presence alone.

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
