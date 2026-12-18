---
course: cyber-resilience-act-for-product-teams
module: 4
moduleTitle: "Software supply chain and component transparency"
lesson: "4.4"
order: 16
title: "Vulnerability Exploitability eXchange (VEX)"
description: "Explain VEX as evidence-based product vulnerability status with justification and review."
duration: "3:53"
videoId: "NLVzc1YmB20"
exerciseTitle: "Module 4 exercise: Component inventory and impact"
---

**What you will learn:** Explain VEX as evidence-based product vulnerability status with justification and review.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="a-match-is-a-question"></span>

## A match is a question

A scanning tool says a library is affected by a vulnerability. Does that automatically mean the complete product is affected in the same way? No. We must assess the product version, the conditions required for exploitation and its actual configuration. Vulnerability Exploitability eXchange, or VEX, is an approach for communicating vulnerability status in the context of a particular product. It complements a software bill of materials rather than replacing it.

<span id="two-configurations"></span>

## Two configurations

Suppose one gateway release includes the vulnerable function and exposes it to a management interface. Another release includes part of the same library but excludes the affected functionality. The first may be affected and require remediation or mitigation. The second may be not affected on a justified basis. This conclusion needs evidence from build configuration, code review or tests. Merely being behind a firewall or requiring authentication does not automatically justify a not-affected status.

<span id="a-clearly-scoped-assertion"></span>

## A clearly scoped assertion

A meaningful status record identifies the product version and the specific vulnerability, states the assessed status and includes justification and evidence where appropriate. A status such as under investigation means the analysis is not yet complete. Fixed refers to a particular corrected release, not every installed device. Affected means further action may be needed. Terminology depends on the chosen VEX specification, so follow its current format rather than inventing standardized status fields.

<span id="re-evaluate-assumptions"></span>

## Re-evaluate assumptions

What if a later configuration change enables the supposedly absent feature? The original conclusion may no longer hold. Preserve the scope and time of the assertion and update it when new evidence appears. VEX is useful for communicating evidence-based status to customers, suppliers and internal teams. It is not a blanket legal exemption, and a not-affected record cannot override reporting obligations if the actual Article 14 trigger is met.

<span id="a-status-that-changes"></span>

## A status that changes

Alderpeak initially records a possible vulnerability as under investigation in release two point one. Engineering confirms the affected function is used and the status becomes affected. A repair is verified in release two point two, so that release has a supported fixed conclusion. The old release does not magically become fixed merely because a new package exists. Users must know which release they have, and the manufacturer must decide appropriate communication and mitigation. Store the evidence and dates for each assertion. If new information appears about a configuration variant, review the affected products again. The practical value of VEX is scoped and revisable product-impact communication, not a permanent safe badge.

<span id="takeaway"></span>

## Takeaway

The Act requires effective vulnerability handling, risk assessment and documented evidence. VEX can help implement this work, but it is not a universally named mandatory deliverable under the base regulation. The key idea is to distinguish a component advisory from product impact, then substantiate the conclusion. In Module 5, we turn product security evidence into a functioning response process.

## Key takeaway

The key idea is to distinguish a component advisory from product impact, then substantiate the conclusion.

## Key terms

- **VEX:** Vulnerability Exploitability eXchange: a statement of whether a known vulnerability affects a specific product.
- **Affected / not affected:** evidence-based impact status for a product, distinct from a component merely containing a flaw.
- **Justification:** the recorded reason behind a not-affected status, such as the vulnerable code not being present.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(7); Annex I Part II; CISA VEX minimum requirements (guidance, not a CRA mandate).

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 4 exercise: Component inventory and impact

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Fictional records:

| Product release | Component | Version | Function built? | Evidence |
|---|---|---|---|---|
| 2.1 | CommLib | 1.4 | Yes, management function reachable under stated conditions | Build and test |
| 2.2 | CommLib | 1.5 | Yes | Build; repaired release verification |
| 2.1-S | CommLib | 1.4 | Unknown | Supplier evidence incomplete |

Advisory EXAMPLE-01 alleges a vulnerability affecting 1.4 in the relevant function; not an actual CVE.
1. Which are candidate matches?
2. What evidence is required before stating 2.1-S is not affected?
3. Propose an impact/status entry for each release; state assumptions.

<details>
<summary>Reveal model reasoning</summary>

2.1 and 2.1-S. Need reliable actual component/build identity, whether vulnerable functionality is present and reachable, and applicable mitigations; no risk-free conclusion from absent evidence. 2.1 likely affected assuming advisory/conditions confirmed; verify and act. 2.2 fixed if remediation evidence specifically verifies EXAMPLE-01 (version alone not enough). 2.1-S under investigation. SBOM finds candidates; VEX conveys product impact status with evidence. Evaluate Article 14 separately.

</details>

</div>

After the exercise, try the Module 4 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
