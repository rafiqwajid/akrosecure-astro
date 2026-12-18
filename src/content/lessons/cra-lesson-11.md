---
course: cyber-resilience-act-for-product-teams
module: 3
moduleTitle: "Risk-informed product security engineering"
lesson: "3.3"
order: 11
title: "Secure architecture and secure defaults"
description: "Design safer interfaces, default states and boundaries; understand exceptions."
duration: "4:16"
videoId: "_PS47ynGNtg"
---

**What you will learn:** Design safer interfaces, default states and boundaries; understand exceptions.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="first-power-on"></span>

## First power-on

Imagine a new gateway arrives at a factory and is connected before an administrator configures it. A secure default is the state in which the ordinary installation begins, not a list of optional hardening steps hidden in a manual. The regulation requires secure-by-default configurations where applicable, with a specific exception for agreed tailor-made business products. The principle is to reduce avoidable exposure before a user has time or expertise to tune settings.

<span id="reduce-attack-surface"></span>

## Reduce attack surface

Alderpeak identifies network services and administrative functions. It exposes only those required for the product's purpose and expected deployment. Unnecessary services can remain disabled, and a remote management capability can require appropriate configuration. A secure architecture separates responsibilities and trust boundaries. Restricting access may reduce risk, but it does not fix a vulnerable component. The product still needs appropriate remediation and updates.

<span id="least-privilege-and-separation"></span>

## Least privilege and separation

If a monitoring process only reads measurements, it should not need permission to install firmware. If a management role can view status, that does not automatically imply permission to reconfigure the gateway. Separating privileges and processes limits the consequence of a compromise. Decide how identities, permissions and isolation are enforced. Document which design assumptions are supplied by the product and which rely on the deployment environment.

<span id="secure-reset-and-recovery"></span>

## Secure reset and recovery

Resetting a device should return it to an appropriate initial state without introducing an insecure default. The product must also address vulnerabilities through updates where applicable. Consider safe recovery if an update is interrupted or fails; test that essential functions can be restored and that older untrusted firmware cannot bypass protections. These specific mechanisms are engineering examples selected based on risk, not a universal legal mandate for a named technology.

<span id="verify-assumptions"></span>

## Verify assumptions

Alderpeak validates the first-boot configuration, verifies that only intended services are reachable, tests denied operations, and checks recovery after reset. It records release details and evidence. Secure defaults must make security practical; an unusable product can push users toward dangerous workarounds. Review the actual shipping state and provide useful instructions for supported configuration. Revisit tests when features are added.

<span id="a-concrete-first-boot-check"></span>

## A concrete first-boot check

At the first power-on, an installer connects the gateway to a maintenance network. Use a representative test to observe the actual initial state. Is the administrative service available only in the intended setup context? Are credentials established as designed? Do unnecessary optional interfaces remain disabled? After authorized enrollment, verify that normal monitoring works, and that a user with limited access cannot make privileged changes. Repeat the test after a factory reset. If the product exposes a capability during first boot that was never examined in the threat model, record and assess it. This turns the phrase "secure by default" into a measurable shipping configuration rather than a marketing slogan.

<span id="takeaway"></span>

## Takeaway

The objective is not to remove all functionality or all risk. It is to make the safer path the ordinary path, reduce unnecessary exposure, constrain privileges and verify that controls work in the real product. Next, we build on those foundations with authentication, authorization and cryptographic protection.

## Key takeaway

Secure defaults make the safer path the ordinary path: reduce unnecessary exposure, constrain privileges, and verify controls work in the real product — exceptions need justification, not habit.

## Key terms

- **Secure architecture:** designing components, boundaries and trust relationships so a single failure does not compromise the whole product.
- **Least privilege:** giving each component or account only the access it needs.
- **Trust boundary:** a point where data or control passes between areas with different trust levels.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Part I (2); Article 13.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
