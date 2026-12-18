---
course: cyber-resilience-act-for-product-teams
module: 6
moduleTitle: "Secure product lifecycle"
lesson: "6.2"
order: 22
title: "Security testing and verification"
description: "Create meaningful tests tied to requirements, assumptions, product releases and remediation."
duration: "4:25"
videoId: "WuPTa7f5598"
---

**What you will learn:** Create meaningful tests tied to requirements, assumptions, product releases and remediation.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="test-a-claim"></span>

## Test a claim

Alderpeak claims its monitoring users cannot change gateway configuration. How should engineering prove that? A meaningful test starts with a clearly identified security requirement, product version and expected result. The test should exercise the actual trusted mechanism, not just confirm that a button is hidden. Verification provides evidence about a particular claim under tested conditions. It is not a guarantee that no other vulnerability exists.

<span id="several-complementary-techniques"></span>

## Several complementary techniques

Static analysis and code review can find some implementation defects. Dependency analysis can identify components needing review. Dynamic tests check actual behavior, including unauthorized operations, invalid inputs and configuration errors. Robustness testing can explore unexpected input handling under controlled conditions. Expert penetration testing may identify interactions or weaknesses automated tools miss. Choose a combination suited to the product's risk and interfaces. Tools do not provide comprehensive certainty.

<span id="positive-and-negative-cases"></span>

## Positive and negative cases

A positive test shows legitimate operation still works. A negative test shows that inappropriate actions are prevented or handled safely. For the gateway, validate that the administrator can configure an approved function and that a lower-privileged viewer cannot. Test invalid or interrupted updates and verify recovery as appropriate. Capture the exact version, configuration, preconditions, expected and actual outcomes, and relevant logs. A reproducible test provides stronger evidence than a generic pass screenshot.

<span id="find-fix-retest"></span>

## Find, fix, retest

When a security test fails, create a tracked finding, assess impact and define the corrective action. Retest the failure and relevant regressions after the change. Record the result and release version. Don't silently remove a failing test, weaken an expected result or call the issue documentation-only. Escalate unresolved cases affecting applicable requirements. Risk acceptance cannot override legal obligations.

<span id="continuous-assurance"></span>

## Continuous assurance

Annex I's vulnerability handling requirements include regular, effective security tests and reviews. Reevaluate critical controls when dependencies, interfaces, update infrastructure or threat information changes. Consider independence appropriate to risk and applicable conformity procedure. The manufacturer needs a repeatable evidence process, not a one-off photograph of a passing test. A product can change while a previous test report remains unchanged.

<span id="a-practical-verification-record"></span>

## A practical verification record

A tester creates a record for an authorization check. The product version is two point one, the role is viewer, and the attempted configuration operation should be denied. The actual result is denial, and the tester preserves the relevant evidence. A second test checks whether an invalid session is rejected; the actual result is inconsistent under a specific condition. The second record remains open until the underlying cause is fixed and tested. Both records link to the requirement and risk scenario. A dashboard that simply aggregates these tests into one average score might hide the unresolved security condition. A meaningful release review considers individual findings, impacts and applicable requirements, not just a percentage of passed automated checks.

<span id="takeaway"></span>

## Takeaway

Passing automated tests is useful evidence. It does not prove all attack paths have been considered or every applicable requirement met. Match tests to risk and requirements, validate results, and maintain evidence over releases. Next, we explore secure updating and the support period.

## Key takeaway

A test result is evidence only when it is tied to a requirement, stated assumptions, an identified product release and a recorded outcome — including negative tests that must fail safely.

## Key terms

- **Negative test:** a test that the product correctly rejects invalid or malicious input or actions.
- **Verification evidence:** test results and records showing security requirements were checked.
- **Fuzzing:** feeding malformed or random input to find crashes and flaws; it complements, not replaces, design review.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Parts I/II; Articles 13, 31; Annex VII.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
