---
course: cyber-resilience-act-for-product-teams
module: 8
moduleTitle: "Applied CRA implementation case study"
lesson: "8.1"
order: 29
title: "Performing a product-level CRA gap assessment"
description: "Conduct a structured product-specific gap assessment and prioritize evidence gaps versus actual failures."
duration: "4:28"
videoId: "2QdV85zay9c"
---

**What you will learn:** Conduct a structured product-specific gap assessment and prioritize evidence gaps versus actual failures.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="bring-the-case-together"></span>

## Bring the case together

Alderpeak plans to bring its Edge Controller to the European Union market after the general application date. Assume it has a basic risk assessment and some software inventory data, but its vulnerability intake process is informal and several security tests lack evidence. We will practice a product-level gap assessment. This is illustrative, not a declaration that the real regulatory obligations for an actual gateway have been settled.

<span id="confirm-scope-and-decision-context"></span>

## Confirm scope and decision context

First establish the actual product, intended purpose, foreseeable use, connection features, market and role. Consider exclusions and remote processing. Review category definitions and document the proposed classification and assessment route. Do not assign a definitive category to Alderpeak's gateway solely because it is industrial, contains an operating system, or has network connections. Identify open legal questions and get appropriate review.

<span id="map-applicable-requirements"></span>

## Map applicable requirements

Build an applicability matrix using the current legal text. Each row records the requirement, applicability and rationale, present capability, evidence, owner and action. Suppose the inventory misses a supplier firmware version. That is a visibility gap, not necessarily proof of a present exploitable vulnerability. Suppose the update verification test actually fails. That is a control gap requiring engineering action, not simply a missing file.

<span id="prioritize-dependencies-and-deadlines"></span>

## Prioritize dependencies and deadlines

Separate urgent security and reporting capability from tasks required for market placement. Since manufacturer reporting duties started before general application, escalation and notification readiness are not optional future work for covered products. Design changes and supplier evidence may have long lead times. A product risk assessment can help prioritize, but legal requirements must still be satisfied. Explicitly identify blockers that prevent justified release and those requiring competent legal interpretation.

<span id="use-evidence-to-close-gaps"></span>

## Use evidence to close gaps

For each gap, define what completion means. For example, produce release-specific inventory covering required dependencies and validate it against the delivered artifact. Demonstrate that the update system rejects unauthorized firmware and can recover safely as appropriate. Exercise the reporting workflow and retain the result. A gap can close when relevant evidence demonstrates capability; it is not closed because someone changed a spreadsheet status.

<span id="prioritization-worked-example"></span>

## Prioritization worked example

Consider four example findings. First, the manufacturer has no backup for its vulnerability intake contact; assign a security owner and exercise the escalation process. Second, the shipping default permits an unnecessary interface; engineering assesses applicability and changes or justifies the configuration, then verifies it. Third, a test report is not tied to the release; QA establishes traceability or retests. Fourth, the category is unresolved; a qualified compliance owner completes the review of product functionality and current legal definitions. These tasks have different dependency and completion criteria. No single risk ranking measures all of them. Record which findings block product conformity, which affect immediate duties, what evidence is needed, and who decides that the work is complete.

<span id="learner-checkpoint"></span>

## Learner checkpoint

Pause the video and choose three gaps in the fictional case. Name the accountable owner, the action, the evidence and timing. Then compare your answer with the exercise in the package. The goal is to convert regulatory requirements into defensible, product-specific improvement work. Next, construct a roadmap that coordinates this work and supports the release decision.

## Key takeaway

The goal is to convert regulatory requirements into defensible, product-specific improvement work.

## Key terms

- **Gap assessment:** comparing current product practice and evidence against the requirements to find what is missing.
- **Evidence gap:** work may be done but not recorded well enough to demonstrate; distinct from an actual control failure.
- **Owner:** the named party accountable for closing a gap.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Articles 2–3, 7–8, 13–14, 31–32, 69–71; Annex I and VII.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
