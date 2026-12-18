---
course: cyber-resilience-act-for-product-teams
module: 5
moduleTitle: "Vulnerability management and reporting"
lesson: "5.4"
order: 20
title: "Coordinated vulnerability disclosure"
description: "Plan responsible intake, disclosure, user guidance and upstream coordination without delaying required reporting."
duration: "4:03"
videoId: "Z3S_HQPR7_8"
exerciseTitle: "Module 5 exercise: Reporting and response"
---

**What you will learn:** Plan responsible intake, disclosure, user guidance and upstream coordination without delaying required reporting.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="researcher-and-manufacturer"></span>

## Researcher and manufacturer

A researcher finds a weakness in Alderpeak's gateway and wants to notify its manufacturer. What happens next determines whether users benefit from the discovery. Coordinated vulnerability disclosure brings researchers, vendors and other relevant parties together to assess and reduce harm, then communicate useful information. It is different from ignoring a report, suppressing all information or immediately publishing unnecessary technical details. The regulation requires appropriate vulnerability-handling policies and coordinated disclosure processes.

<span id="a-practical-policy"></span>

## A practical policy

The manufacturer should provide a clear contact route, explain what information helps reproduce a suspected issue safely, and define how reports will be acknowledged and assessed. Avoid demanding personal information beyond what is needed. Agree appropriate communication channels, track deadlines and respect legitimate confidentiality. A policy helps reporters know what to expect and engineers know how to respond. The procedure should be operational, not just a website notice.

<span id="coordinate-dependencies"></span>

## Coordinate dependencies

An issue in a third-party component may affect more than one product. Coordinate with the responsible component maintainer or supplier, share relevant evidence and fixes as appropriate, and assess impact on each supported product release. Keep separate communication records and protect sensitive details. Do not assume an upstream patch automatically reaches the device fleet. The product manufacturer must address the issue within its own vulnerability handling process.

<span id="disclosure-and-reporting-are-different"></span>

## Disclosure and reporting are different

Coordinated public disclosure is not a substitute for mandatory notification under Article 14. A reportable event cannot wait for an agreed publication date. The regulator's processes address sensitive information and dissemination under defined conditions; the manufacturer should follow current official guidance. Users also need appropriate information about the issue, affected releases, available updates and measures to reduce risk. Information should be useful and proportionate, not unnecessarily operational for misuse.

<span id="an-advisory-that-people-can-use"></span>

## An advisory that people can use

Imagine a user operates firmware release two point one and receives a notice saying only "security issue fixed". That is not enough to decide what to do. A better advisory identifies affected versions, describes the potential impact in understandable terms, gives a corrected version or available mitigation, and explains where to obtain and verify the update and get help. If a fix is still being developed, explain what is known and provide a way to receive updated information. Coordinate technical details and appropriate timing with relevant parties, without delaying any reporting duty. Effective communication allows users to manage risk without requiring them to reconstruct an exploit or diagnose the manufacturer's source code.

<span id="case-resolution"></span>

## Case resolution

Alderpeak can issue a clearly scoped advisory explaining which releases are affected, what the vulnerability could mean, the corrected version if available, what users can do, and where to ask questions. Keep outdated guidance updated as conclusions change. The takeaway is coordinated, accountable action: receive evidence, investigate, mitigate, communicate and comply with separate legal timelines. Module 6 covers the development and maintenance processes that make remediation practical.

## Key takeaway

The takeaway is coordinated, accountable action: receive evidence, investigate, mitigate, communicate and comply with separate legal timelines.

## Key terms

- **Coordinated disclosure:** working with a reporter on timing and details so users get a fix and clear guidance together.
- **Embargo:** an agreed period before public details are released.
- **Advisory:** the customer-facing notice identifying affected versions and the update path.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(8); Article 14; Annex I Part II (4)–(8).

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 5 exercise: Reporting and response

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: The manufacturer becomes aware of reliable evidence of active malicious exploitation at 10:00 UTC on Monday 4 January 2027. Assume an in-scope product and Article 14 trigger established. A corrective measure becomes available at 15:00 UTC on 8 January. No notification yet made.
1. Outer early warning and notification deadlines? Should company wait until then?
2. Vulnerability final-report outer deadline date? What if the case is a severe incident instead?
3. What else must the team coordinate?

<details>
<summary>Reveal model reasoning</summary>

Without undue delay, no later than 10:00 UTC 5 Jan (24h) and 10:00 UTC 7 Jan (72h), both from awareness. Do not wait. Vulnerability final-report no later than 14 days after corrective or mitigating measure availability (in this simple illustrative calculation 22 Jan at 15:00 UTC; verify legal time computation and submit promptly). Severe incident final report no later than one month from the incident notification submission (not the vulnerability corrective-measure clock; the CSIRT may request intermediate reports; include ongoing mitigation in final report). Use current SRP routing and official guidance, preserve evidence and submission records, inform impacted users/other users where appropriate, coordinate appropriate corrective action and disclosure. Do not wait for patch to make first report.

</details>

</div>

After the exercise, try the Module 5 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
