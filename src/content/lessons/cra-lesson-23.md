---
course: cyber-resilience-act-for-product-teams
module: 6
moduleTitle: "Secure product lifecycle"
lesson: "6.3"
order: 23
title: "Secure updates, patching and support periods"
description: "Separate support duration, update delivery, availability and safe installation; apply legal minimums correctly."
duration: "4:40"
videoId: "IiEYHZAQ52c"
---

**What you will learn:** Separate support duration, update delivery, availability and safe installation; apply legal minimums correctly.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="why-updates-matter"></span>

## Why updates matter

A product may be secure enough for its intended use when released, yet new vulnerabilities appear during deployment. The ability to deliver corrective security updates is central to product resilience. Alderpeak must plan how supported gateway versions receive fixes and how customers can apply them. An update is itself a security-sensitive part of the architecture, because it can change the software running on deployed devices.

<span id="secure-distribution"></span>

## Secure distribution

Engineering may digitally sign release artifacts, use appropriately protected distribution channels, verify the update on the device and test recovery after interrupted installation. These are examples of risk-informed design. Annex I calls for mechanisms for secure distribution of updates and, where appropriate, automatic security updates and related user choices. Carefully distinguish security and functionality updates as required, and consider operational environments where automatic installation could disrupt essential services.

<span id="support-period"></span>

## Support period

Article 13 requires manufacturers to determine a support period reflecting expected product use, taking into account reasonable user expectations, nature, intended purpose and other relevant factors. The general minimum is five years, except if expected use is less than five years, in which case the support period corresponds to that expected use. If the gateway is reasonably expected to be used eight years, five years is not automatically sufficient. Document the evidence used to determine support and check any category-specific rule.

<span id="availability-versus-ongoing-support"></span>

## Availability versus ongoing support

There is another distinct duty. Security updates made available during the support period must remain available for at least ten years after issue, or the remainder of the support period if longer. This is an availability obligation for released security updates, not a universal requirement to create new updates for ten years after support ends. Annex I also provides that security updates are made available without delay and free of charge, subject to the defined tailor-made business-product exception.

<span id="keep-customers-informed"></span>

## Keep customers informed

Customers need clear, accessible support information, including the support end date at least to the month and year, made easily accessible at purchase, and guidance on securely applying updates. Check the relevant Article 13 and Annex II information requirements. Keep release-specific records and support dates consistent across product information, support portal and technical documentation. Verify that the update process is reliable in practice and that distribution mechanisms remain accessible.

<span id="a-concrete-support-decision"></span>

## A concrete support decision

Suppose industrial customers reasonably expect to operate a gateway for eight years, but a core software supplier promises maintenance for only four. The product team cannot automatically set its support period to four by copying the supplier contract. It needs to assess expected use and other factors required by Article 13, document the decision and arrange a sustainable maintenance path. Options may include longer supplier support, migration to a supported component, or an engineering plan to maintain the dependency. Each carries cost, risk and testing consequences. Communicate support information accurately to customers and ensure security updates remain available as required. The lesson is to make support an engineering, supplier and business planning decision before release.

<span id="checkpoint"></span>

## Checkpoint

Five years is generally a minimum with a shorter-expected-use exception; a product may need a longer support period. Ten years concerns continued availability of issued security updates as described. Do not conflate them. The takeaway is to plan reliable updates, substantiate duration and communicate clearly. Next, we consider the end of support and retirement.

## Key takeaway

The takeaway is to plan reliable updates, substantiate duration and communicate clearly.

## Key terms

- **Support period:** the period during which security updates are provided; generally at least five years unless the product is expected to be in use for less.
- **Secure update:** an update mechanism that protects authenticity and integrity so users can trust what they install.
- **Patch:** a fix delivered to users; availability and clear installation guidance matter as much as the code change.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(8)–(10); Annex I Parts I/II; Annex II.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
