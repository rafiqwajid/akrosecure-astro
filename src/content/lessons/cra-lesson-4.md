---
course: cyber-resilience-act-for-product-teams
module: 1
moduleTitle: "Foundations of the Cyber Resilience Act"
lesson: "1.4"
order: 4
title: "From regulatory obligations to engineering responsibilities"
description: "Map requirements to ownership, design controls, verification and retained evidence."
duration: "4:37"
videoId: "q1xj44DGnLM"
exerciseTitle: "Module 1 exercise: Product lifecycle and dates"
---

**What you will learn:** Map requirements to ownership, design controls, verification and retained evidence.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

This is educational material, not legal advice. Confirm how the Cyber Resilience Act applies to a specific product with qualified counsel.

<span id="a-requirement-is-not-a-control"></span>

## A requirement is not a control

A regulation describes outcomes and processes that manufacturers must satisfy. An engineering team has to translate them into something it can build, test and maintain. Consider the gateway's remote management interface. Saying the product must resist unauthorized access is not yet an implementation. We need to know who is allowed to connect, what actions they may perform, what trust assumptions exist, and how the manufacturer will show that the protection actually works.

<span id="turn-the-outcome-into-a-design"></span>

## Turn the outcome into a design

Alderpeak defines a requirement: only authorized administrators may change security-sensitive settings. Engineers might implement unique credentials, role-based authorization and a secure management channel. The architecture must define where authentication occurs and where each operation is authorized. A user who can view monitoring data should not automatically be permitted to install firmware. These are example engineering choices, not a universal prescription of one technology by the Act.

<span id="make-it-verifiable"></span>

## Make it verifiable

The test team derives cases from the requirement. Can a valid administrator change a setting? Does the system reject a viewer's attempt? What happens if a session expires? A passing test records the product version, environment, expected behaviour, actual result and evidence. A failed test generates a tracked finding, remediation and retest. “We use security controls” is a claim; test results and design rationale make it defensible.

<span id="assign-durable-ownership"></span>

## Assign durable ownership

Product management knows how and how long customers expect to use the gateway. Engineering knows its design, dependencies and release process. Security can help evaluate threats and coordinate vulnerability handling. Compliance helps link requirements to evidence and select the appropriate assessment procedure. The manufacturer retains responsibility; creating a compliance team does not transfer engineering obligations. The roles must cooperate before release and after field vulnerabilities are found.

<span id="track-the-whole-chain"></span>

## Track the whole chain

Record the requirement, applicability decision, source, design owner, test and evidence. If a requirement is not applicable, document a reason linked to the risk assessment, not merely a checkbox. If a critical test remains open, do not hide it with a green compliance score. Investigate what must change before release and who owns the decision. Risk acceptance by management does not excuse failure to meet a mandatory legal requirement.

<span id="a-small-traceability-demonstration"></span>

## A small traceability demonstration

Let's create two sample traceability entries. For initial setup, the requirement is to establish authorized administrative access without exposing a shared default credential. The design describes the setup mechanism, the test uses a fresh device, and the record shows whether an authorized administrator can complete setup without an unintended access path. For configuration, the requirement is to deny changes from an unprivileged account. The verification attempts a permitted read and a denied change in a controlled environment. Both entries record the version, test environment and owner. If setup was tested but authorization was not, only the first entry has verification evidence. A single green release label would conceal that difference. This is why a precise requirement-to-evidence map is so powerful.

<span id="apply-it"></span>

## Apply it

Suppose a gateway has a secure update design, but nobody can produce a test of a corrupted update. Is the issue only documentation? No. It may be an unresolved verification gap. The appropriate response is to run a meaningful test and address its result. The takeaway is to connect a legal outcome to product-specific implementation, reliable verification and owned evidence. Module 2 examines whether a product falls within the Act in the first place.

## Key takeaway

The takeaway is to connect a legal outcome to product-specific implementation, reliable verification and owned evidence.

## Key terms

- **Obligation:** a legal outcome the manufacturer must achieve; it becomes engineering work through an owner, control, verification and evidence.
- **Evidence:** records that let a reviewer trace that a requirement was implemented and checked.
- **Verification:** testing or review showing a control works as intended, including failure cases.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13; Annexes I, II, VII.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 1 exercise: Product lifecycle and dates

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: A gateway was placed on the EU market before 11 Dec 2027. A product manager intends to sell newly manufactured units in 2028. A researcher has provided reliable evidence of active malicious exploitation in a covered product release in October 2026.
1. Identify the reporting application date, the general application date and the entry-into-force date.
2. Does the earlier placement alone exclude the product from Article 14 reporting?
3. Name three engineering/organizational capabilities needed and an evidence item for each.

<details>
<summary>Reveal model reasoning</summary>

11 Sep 2026; 11 Dec 2027; 10 Dec 2024. No; Article 69(3) specifically makes Article 14 applicable to prior in-scope products. Reporting trigger must be assessed promptly. Examples: version-specific inventory; tested update mechanism; owned escalation and contact procedure. For new units, determine placement and actual scope/required conformity route; do not assume prior model launch covers them.

</details>

</div>

After the exercise, try the Module 1 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
