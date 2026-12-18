---
course: cyber-resilience-act-for-product-teams
module: 5
moduleTitle: "Vulnerability management and reporting"
lesson: "5.2"
order: 18
title: "Vulnerability discovery, triage and remediation"
description: "Distinguish component severity from product risk and demonstrate a remediation workflow."
duration: "4:23"
videoId: "TC7WCqSgNHc"
---

**What you will learn:** Distinguish component severity from product risk and demonstrate a remediation workflow.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="discovery-and-triage"></span>

## Discovery and triage

A product vulnerability may be discovered through internal testing, external researchers, supplier notices or component advisories. Alderpeak needs a consistent way to capture and assess these sources. Triage answers what is known, which product releases may be affected, and how quickly investigation or mitigation is needed. Do not close a case merely because a scanner's score is low, nor assume a high score proves exploitation in the product.

<span id="determine-actual-impact"></span>

## Determine actual impact

The team checks whether an affected component version is present, whether the vulnerable code is used, relevant access conditions, existing controls and possible consequences. Consider the environment and reasonably foreseeable deployment. A scoring system such as CVSS can describe vulnerability severity, but it is only one input. Exploitation evidence, available mitigation, product criticality and uncertainty matter. If facts are missing, record under investigation and escalate appropriately.

<span id="remediate-or-mitigate"></span>

## Remediate or mitigate

A manufacturer might update a library, repair its own code, redesign the feature, or use temporary compensating measures while preparing a repair. Compare consequences and test whether the change actually addresses the weakness without disrupting essential functions. The Act calls for effective vulnerability handling, including addressing and remediating vulnerabilities without delay. “We accept the risk” is not a substitute for meeting applicable requirements. Coordinate with maintainers where appropriate.

<span id="test-release-communicate"></span>

## Test, release, communicate

After implementing a fix, test the corrected behavior and regressions, verify the update path, and identify affected and corrected release versions. Communicate appropriate information to users, including practical actions and mitigation if needed. Publishing a patch does not mean every device has installed it. Customer deployment, support and monitoring matter, while the manufacturer retains responsibility for its processes. Keep the record current with any new evidence.

<span id="reporting-is-a-separate-question"></span>

## Reporting is a separate question

During triage, evaluate whether the facts trigger Article 14 reporting. A vulnerability discovered in a component is not automatically reportable under that article. Evidence of malicious exploitation in the relevant product context and severe product-security incidents must be assessed against the definitions and circumstances. Do not delay legal reporting until the fix, full root cause or final severity score is ready. Module 5's next lesson covers the reporting clocks.

<span id="two-issues-two-decisions"></span>

## Two issues, two decisions

Imagine Alderpeak receives two reports. The first is a high-severity advisory matched to an inventory; the product impact is still unknown. The second concerns another vulnerability for which the manufacturer has reliable evidence of active malicious exploitation in an affected product. Both warrant timely assessment and vulnerability handling, but the second has a potential mandatory reporting trigger independent of the numerical severity score. The team should not delay checking that trigger while investigating the first report. Keep distinct case records, coordinate resources and preserve the timing of evidence. Explain to stakeholders why vulnerability severity, product risk and legal reporting are related but different decisions.

<span id="checkpoint"></span>

## Checkpoint

Should every high-severity advisory generate a mandatory Article 14 report? Not necessarily. Investigate and remediate according to applicable duties, and separately evaluate the reporting trigger. Keep the reasoning, timing and owners. The takeaway is a closed loop: discovery, product impact, prioritized action, verification, communication and updated evidence.

## Key takeaway

The takeaway is a closed loop: discovery, product impact, prioritized action, verification, communication and updated evidence.

## Key terms

- **Triage:** assessing a report's validity, affected versions, reachability and impact to prioritise response.
- **Remediation:** fixing or mitigating a vulnerability, including delivering the update to users.
- **Severity:** how serious the impact could be; it is assessed for the product, not copied blindly from a component score.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(6)–(8); Annex I Part II; Article 14.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
