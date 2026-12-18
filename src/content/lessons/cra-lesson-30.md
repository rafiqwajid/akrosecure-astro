---
course: cyber-resilience-act-for-product-teams
module: 8
moduleTitle: "Applied CRA implementation case study"
lesson: "8.2"
order: 30
title: "Building a CRA compliance implementation roadmap"
description: "Create a phased roadmap with dependencies, governance and ongoing evidence; close course with clear limitations."
duration: "4:52"
videoId: "M1SSIe-r3Kg"
exerciseTitle: "Module 8 exercise: Capstone: gap assessment and roadmap"
---

**What you will learn:** Create a phased roadmap with dependencies, governance and ongoing evidence; close course with clear limitations.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="from-gap-list-to-work-plan"></span>

## From gap list to work plan

A gap assessment tells us what needs attention. A roadmap describes what happens next, in what sequence, with which owners and evidence. Alderpeak cannot solve product cybersecurity by handing a list of legal requirements to a compliance manager. Product management, engineering, product security, supplier teams and qualified compliance expertise need coordinated work. The aim is to demonstrate applicable conformity and sustain security through the product lifecycle.

<span id="immediate-reporting-readiness-and-scope"></span>

## Immediate reporting readiness and scope

Begin with duties that already apply and time-sensitive risks. For covered products, Article 14 reporting needs operational intake, awareness tracking, assessed triggers, escalation and notification capability. Existing product transitions must be evaluated. In parallel, document scope, category and assessment route for planned releases, including sector-specific obligations, current Commission measures and relevant standards. Obtain competent review before commitments about market placement.

<span id="build-and-verify"></span>

## Build and verify

Next, address applicable product requirements. Update architecture and risk assessment, resolve high-impact design findings, establish reliable component inventory and secure update capability, and verify the controls. Create evidence while engineering work happens rather than trying to reconstruct it at the end. For supplier-dependent items, agree deliverables and lead times early. Test vulnerability handling, customer communication and support readiness, not only the device.

<span id="conformity-and-release"></span>

## Conformity and release

Before market placement, review applicable requirements, documentation, selected assessment procedure, findings, support commitments and user information. If independent assessment is required, coordinate it early. Do not treat an internal risk acceptance as permission to ignore unsatisfied legal requirements. Where conformity is not demonstrated, resolve the relevant issues or delay the release. Once conformity is demonstrated, perform the required declaration and marking steps.

<span id="post-release-operation"></span>

## Post-release operation

After release, maintain vulnerability handling, monitor component issues, update the risk assessment as appropriate, communicate with customers, retain required records and manage security support through retirement. A roadmap should include owners, milestones, dependencies and evidence, as well as a way to check the effectiveness of the processes. Changes to the product or legal landscape may require reassessment. The release gate is not the finish line.

<span id="a-roadmap-with-measurable-gates"></span>

## A roadmap with measurable gates

A useful implementation roadmap has measurable acceptance gates rather than an arbitrary calendar. The first establishes reviewed scope, role, classification and operational reporting readiness. The second produces verified product security requirements, supplier evidence and update capability. The third checks current technical documentation, required conformity assessment and user information, with unresolved blockers clearly identified. The fourth sustains support, vulnerability handling, evidence and review after release. Some work runs in parallel, and specific regulatory deadlines and product release plans govern timing. Assign permanent owners and backups. At each review ask what evidence exists, what assumptions changed and what work remains. This makes the roadmap useful to both engineers and leaders without pretending compliance can be assured by a project-management score.

<span id="course-close"></span>

## Course close

You have followed a connected industrial product from its market and risk questions through secure development, supply chain, vulnerability response, lifecycle support and conformity evidence. The central lesson is that product security is not a single test, document or declaration. It is a coordinated engineering and compliance responsibility. Use the exercise and checklist to practice on your own product, seek qualified advice for actual legal determinations, and keep learning as the requirements evolve. Thank you for learning with AkroSecure.

## Key takeaway

A defensible roadmap sequences reporting readiness and release blockers first, assigns owners and evidence, and keeps vulnerability handling and reassessment running after release.

## Key terms

- **Roadmap:** a phased plan with owners, dependencies and dates to reach compliance readiness.
- **Release decision:** a defensible ship, delay or redesign judgement based on risk and evidence.
- **Dependency:** work that must finish before another step can proceed, such as SBOM generation before impact analysis.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Articles 13–14, 28–32, 69–71; Annex I and VII.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 8 exercise: Capstone: gap assessment and roadmap

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: Alderpeak has documented its gateway's core product functionality but has not completed category review. Its SBOM misses supplier firmware version details. The secure update path has not been verified for an invalid artifact. Its vulnerability mailbox has only one owner, and support period rationale is missing.
1. Create five gap records with source/requirement, facts, type of gap, action, owner, evidence and deadline.
2. Prioritize present reporting readiness and product release blockers; what work may proceed in parallel?
3. Explain a defensible release decision and post-release plan.

<details>
<summary>Reveal model reasoning</summary>

Scope/category: compliance + engineering, category analysis and reviewed route. Inventory: build/supplier team, release-specific validated SBOM. Update: security engineering + QA, positive and negative tests tied to product version, fix any failure. Reporting: product security lead, backups, contact and reporting-tabletop evidence with measured timestamps. Support: product management/supplier/engineering, documented reasonable expected use and maintenance plan, customer information. Distinguish missing evidence from actual failed control. Do not treat priorities as waivers. If required conformity has not been demonstrated, defer placing product on EU market until resolved. Continue vulnerability handling, verified updates, record retention, support communication, reassessment when new evidence or changes arise.

</details>

</div>

### Capstone template

Download the gap-assessment template used in this exercise: [CRA capstone gap template (CSV)](/downloads/cra-capstone-gap-template.csv). It contains the five worked Alderpeak gap records from the exercise; replace them with your own product facts, and do not put confidential product information in a shared copy.

<div class="exercise-box">

## Final self-check

Twelve questions covering the whole course. Attempt them before revealing the answers. This is an optional self-assessment — no pass threshold, and it does not affect your certificate of completion.

1. What is the distinction between the CRA's entry into force and general application date?
2. Can an indirectly connected product supplied into the EU market fall within scope? Why is this not sufficient to conclude scope?
3. Is a commercial gateway exempt simply because it incorporates open-source software?
4. What is the relationship between a listed important component and classification of the integrating product?
5. Does an SBOM prove a vulnerability is exploitable or not exploitable in a product?
6. What are the two Article 14 reporting triggers? Are all vulnerability discoveries reportable?
7. From which point are the 24-hour and 72-hour deadlines measured?
8. How do the two final-report clocks differ?
9. Is a support period always exactly five years? What does ten-year update availability mean?
10. Does using any industry cybersecurity standard create the statutory presumption of conformity?
11. Is conformity or CE marking a guarantee that the product will never be compromised?
12. What evidence should a manufacturer retain when a security control is tested and a new release is produced?

<details>
<summary>Reveal answers</summary>

1. Entered into force 10 Dec 2024; general application 11 Dec 2027; reporting 11 Sep 2026 and Chapter IV 11 Jun 2026 are separate milestones.
2. Yes, subject to intended/foreseeable use, product definition, market placement and exclusions; internet connectivity is not a requirement.
3. No. Determine roles and commercial activity; the commercial manufacturer retains due diligence and product duties.
4. Core functionality matters; integration alone does not automatically assign the listed category to the incorporating product.
5. No; inventory supports matching and investigation; product-impact evidence is required.
6. Actively exploited vulnerabilities and severe incidents impacting product security, as defined. Not every discovered vulnerability.
7. Awareness; without undue delay and no later than the stated outer deadlines.
8. Vulnerability: 14 days after corrective/mitigating measure available. Severe incident: one month after incident notification, with relevant ongoing-incident procedure.
9. General minimum five years, shorter if expected use shorter; expected use and required factors can justify longer. Each issued security update remains available at least 10 years after issue or remainder support if longer, not necessarily new fixes throughout ten years.
10. No. Officially referenced harmonised standards or applicable mechanisms according to Article 27 may provide presumption only for covered requirements; route/conditions matter.
11. No. Conformity is demonstrated against applicable requirements; security remains ongoing.
12. Requirement and risk link, applicability, test environment, version/artifact identity, expected/actual result, evidence, findings and retest, owner, date and change history. Preserve evidence for the required retention period.

</details>

</div>

After the exercise, try the Module 8 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
