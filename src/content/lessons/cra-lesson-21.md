---
course: cyber-resilience-act-for-product-teams
module: 6
moduleTitle: "Secure product lifecycle"
lesson: "6.1"
order: 21
title: "Secure software development lifecycle (SSDLC)"
description: "Connect security activities to product development phases and ongoing support."
duration: "4:25"
videoId: "kmBimJDmjlM"
---

**What you will learn:** Connect security activities to product development phases and ongoing support.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="lifecycle-not-a-gate"></span>

## Lifecycle, not a gate

Secure development is not a final penetration test performed just before a release. The Cyber Resilience Act requires manufacturers to consider risk through planning, design, development, production, delivery and maintenance. A secure development lifecycle is one engineering approach to doing this systematically. The aim is to find important risks early, make security decisions as part of development, and retain evidence that they remain effective in the product.

<span id="planning-and-design"></span>

## Planning and design

At planning, define intended purpose, foreseeable use, assets, deployment assumptions and support expectations. During design, identify threats, decide security requirements and assign owners. Alderpeak might specify secure administrative access, update authenticity and separation of privileges. Architecture review asks how the design meets these requirements and whether assumptions are reasonable. This creates verifiable outcomes rather than a generic instruction to “make it secure”.

<span id="implementation-and-build"></span>

## Implementation and build

Developers apply secure implementation practices appropriate to the language and product, review changes, manage third-party components and maintain controlled build environments. Automated checks can help identify errors and dependency issues. They do not replace engineering judgment. Build integrity and traceability are especially important for firmware distributed to customers. Keep release artifacts, component inventory and evidence linked to actual versions.

<span id="verification-and-release"></span>

## Verification and release

Before release, verify applicable requirements and review unresolved findings. The team should choose representative test environments including negative cases. A failed control is a design or implementation problem until resolved, not a paperwork exception. Assessment and documentation need to reflect the actual release. The manufacturer performs or arranges the applicable conformity procedure and makes the required declaration and marking when conformity is demonstrated.

<span id="maintenance-feedback"></span>

## Maintenance feedback

After release, monitor vulnerabilities, assess product impact, communicate and distribute appropriate updates within the support period. New information may change the risk assessment or product design. Reuse the same evidence, test and release discipline for maintenance. A lifecycle must also consider support end and customer migration. Document changes and review any impact on conformity, including substantial modifications where relevant.

<span id="shift-a-requirement-earlier"></span>

## Shift a requirement earlier

Alderpeak originally plans to add firmware updates just before release. During testing, engineers discover that the device cannot reliably verify update authenticity and recover from a failed installation. Now they may need to redesign the boot process, revise build infrastructure and repeat regression tests. If the risk and update requirements had been identified in planning and architecture review, these dependencies would have been visible earlier. Secure development does not guarantee no defects, but it gives teams repeated chances to address them before costly rework. Record update design requirements, build and key ownership, test conditions and support responsibilities early. Revisit each as the design evolves. That is what integrating product security into engineering actually looks like.

<span id="takeaway"></span>

## Takeaway

A final security test can be valuable, but it cannot demonstrate all risk decisions or ongoing vulnerability handling by itself. The takeaway is to integrate cybersecurity into ordinary engineering work, keep records specific to releases, and use new evidence to improve the product. Next, we explore concrete security testing and verification.

## Key takeaway

The takeaway is to integrate cybersecurity into ordinary engineering work, keep records specific to releases, and use new evidence to improve the product.

## Key terms

- **SSDLC:** a secure software development lifecycle: security activities built into design, build, test and release.
- **Threat modelling:** structured analysis of what could go wrong in a design, before code hardens around it.
- **Release gate:** a check that must pass before a version ships.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(2)–(4), (7), (14); Annex I.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
