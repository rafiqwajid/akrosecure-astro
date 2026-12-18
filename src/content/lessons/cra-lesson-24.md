---
course: cyber-resilience-act-for-product-teams
module: 6
moduleTitle: "Secure product lifecycle"
lesson: "6.4"
order: 24
title: "End-of-support and product retirement"
description: "Plan end of support, retained updates and safe migration without promising zero post-support risk."
duration: "4:04"
videoId: "Yvjm6a9pnZM"
exerciseTitle: "Module 6 exercise: Updates and support"
---

**What you will learn:** Plan end of support, retained updates and safe migration without promising zero post-support risk.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="the-support-end-is-approaching"></span>

## The support end is approaching

Alderpeak's industrial gateway has been in service for years, and its documented security support period is approaching the end. Customers may still depend on it. End of support does not make a device instantly exploitable, but it changes the expectation that newly discovered vulnerabilities will be addressed. The product may remain operational while its security risk changes. Planning this transition early is part of responsible lifecycle management.

<span id="communicate-clearly"></span>

## Communicate clearly

Provide clear information about the support end in line with manufacturer duties, including identifying when security support ceases and useful instructions for secure use or decommissioning. Do not confuse a commercial warranty with vulnerability-handling support. Where a product's supported version changes, confirm applicable rules rather than assuming every old version can simply be abandoned. Customers may need budget, maintenance windows and replacement hardware to migrate safely.

<span id="practical-retirement"></span>

## Practical retirement

Engineering and support can guide customers through decommissioning: preserve necessary configuration or records, disconnect services safely, revoke credentials, remove sensitive data where appropriate, and securely dispose of or reuse equipment. These are context-dependent recommended practices, not a universal mandated sequence. A replacement device should be securely commissioned and validated before retiring an essential function. Document risk decisions for systems remaining in use.

<span id="keep-records-and-updates-distinct"></span>

## Keep records and updates distinct

Article 13 requires the continued availability of issued security updates for the defined period discussed in the prior lesson. Technical documentation and EU declarations also have a retention rule: at least ten years after placing the product on the market, or the support period if longer. These duties are not identical to developing new fixes after support ends. Preserve records and access as applicable, and inform users clearly about unsupported public software archives where relevant.

<span id="plan-for-customers-who-cannot-migrate-immediately"></span>

## Plan for customers who cannot migrate immediately

One factory can replace its gateway during a scheduled outage. Another cannot migrate immediately because a legacy machine depends on the interface. The manufacturer's transition guidance should clearly identify affected versions, support status and recommended migration or secure retirement options. The customer may need to evaluate network restrictions, monitor the remaining device, and plan replacement based on its operational risk. Those controls can reduce exposure, not restore manufacturer support or guarantee safety. Do not state that every unsupported product must immediately become unusable; assess context and applicable requirements. On the manufacturer side, maintain required security-update access and documentation retention and avoid ambiguous messages about whether newly discovered vulnerabilities will be remediated.

<span id="takeaway"></span>

## Takeaway

Suppose Alderpeak stops supporting a model and removes all released updates the next day. That is not automatically acceptable; the availability obligation can continue beyond support. Determine the exact clocks, maintain the necessary archives and guide customers. The takeaway is that retirement is a planned security transition, not just a sales decision. Module 7 turns to demonstrating conformity and preparing evidence.

## Key takeaway

The takeaway is that retirement is a planned security transition, not just a sales decision.

## Key terms

- **End of support:** when security updates stop; users need clear advance information about that date.
- **Retirement:** planned withdrawal of a product or service, including data and access handling.
- **Substantial modification:** a change that can affect compliance and may bring a product under the Act's duties.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(8)–(11), (19); Annex II.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 6 exercise: Updates and support

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: A gateway is expected to be used 8 years. A supplier offers 4 years of component support. Security update U1 is issued during the product support period. 
1. Is five years automatically adequate support? 
2. What is the distinct rule about continued availability of U1?
3. Propose three appropriate verification cases for the update system and one supplier-risk action.

<details>
<summary>Reveal model reasoning</summary>

No. Determine appropriate support reflecting expected use and required factors; general minimum five with shorter-expected-use exception; document reasoning and category-specific rules. U1 remains available minimum ten years after issue or remainder of support, whichever longer, not automatically ten years of new patches. Examples: authentic update accepts; invalid signature rejects; interrupted update safely recovers as appropriate, regression tests. Request support/maintainer evidence, longer support, alternate component or support plan; assess/test consequences.

</details>

</div>

After the exercise, try the Module 6 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
