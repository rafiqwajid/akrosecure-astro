---
course: cyber-resilience-act-for-product-teams
module: 3
moduleTitle: "Risk-informed product security engineering"
lesson: "3.2"
order: 10
title: "Annex I essential cybersecurity requirements"
description: "Distinguish product properties from manufacturer vulnerability-handling processes and map applicability."
duration: "4:46"
videoId: "TqUIsw40oBM"
---

**What you will learn:** Distinguish product properties from manufacturer vulnerability-handling processes and map applicability.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="two-complementary-parts"></span>

## Two complementary parts

Annex I is at the heart of the Act. Its first part concerns the cybersecurity properties of products with digital elements. Its second part concerns vulnerability handling processes. They work together: a well-designed product without an effective update and response process may become insecure over time; excellent incident response cannot compensate for fundamentally insecure design. A manufacturer's risk assessment helps determine applicability of specific product requirements and how they are implemented.

<span id="risk-based-product-properties"></span>

## Risk-based product properties

Annex I requires an appropriate level of cybersecurity based on risk and sets detailed product requirements where applicable. Examples include addressing known exploitable vulnerabilities before market availability, secure defaults, the ability to address vulnerabilities through updates, protection against unauthorized access, and protection of data integrity and confidentiality where applicable. Resilience, availability, attack-surface reduction and relevant security-related monitoring also matter. Read the complete legal text, including conditions and exceptions; these examples are not an exhaustive checklist.

<span id="vulnerability-handling"></span>

## Vulnerability handling

The second part requires manufacturers to identify and document product vulnerabilities and components, including a software bill of materials in the required machine-readable form; address and remediate vulnerabilities without delay; carry out regular effective tests and reviews; and have coordinated disclosure and mechanisms to distribute security updates. Once an update is available, publicly disclose relevant information about fixed vulnerabilities, with the narrowly justified delay permitted in Annex I; secure distribution and appropriate user notification matter. Teach these together as an operational process, not as paperwork.

<span id="translate-to-product-specific-checks"></span>

## Translate to product-specific checks

For Alderpeak, take the requirement to protect against unauthorized access. It needs to identify exposed management features, choose an authentication and authorization design, and test the permitted and denied actions. A different product may not have the same interfaces. Where a particular requirement does not apply, Article 13 requires a clear justification in technical documentation. Do not blindly apply a checklist, and do not treat non-applicability as a convenience.

<span id="evidence-is-part-of-engineering"></span>

## Evidence is part of engineering

A manufacturer demonstrates product properties through design and verification evidence, and vulnerability-handling capability through documented, implemented processes and records. For example, a signed update test proves a specific release property; a response exercise, published contact and deployed update history show process capability. Neither alone proves full conformity. Keep the evidence tied to the specific product and release, including unresolved findings.

<span id="map-two-clauses-into-implementation"></span>

## Map two clauses into implementation

Create two examples in the requirements matrix. The first concerns secure defaults. The product's initial configuration is specified and validated against an actual unconfigured device. The technical file links the requirement to design and executed test evidence. The second concerns coordinated vulnerability handling. The manufacturer establishes a reachable reporting channel and documents how reports are assessed, escalated and addressed. It verifies that the process works through an exercise, keeping results and actions. The first is a product property; the second is an operational process. Both need evidence. Do not assign every requirement to the software team alone. Different owners can be accountable for implementation while the manufacturer retains overall responsibility.

<span id="checkpoint"></span>

## Checkpoint

Alderpeak says its gateway encrypts traffic, so Annex I is satisfied. Is that enough? No. Encryption addresses some risks, not all applicable product requirements or vulnerability-handling duties. The takeaway: map the legal clauses to a risk assessment, design controls, operational processes and evidence. Next, we focus on secure architecture and default configuration.

## Key takeaway

The takeaway: map the legal clauses to a risk assessment, design controls, operational processes and evidence.

## Key terms

- **Annex I:** the essential cybersecurity requirements: Part I product properties, Part II vulnerability-handling processes.
- **Essential requirement:** a mandatory outcome; how it is met is engineered per product and risk.
- **Secure by default:** shipping with the safer configuration already enabled, so protection does not depend on user setup.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Parts I/II; Article 13.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
