---
course: cyber-resilience-act-for-product-teams
module: 3
moduleTitle: "Risk-informed product security engineering"
lesson: "3.1"
order: 9
title: "Product cybersecurity risk assessment"
description: "Build a risk assessment tied to architecture, foreseeable use and evidence."
duration: "4:43"
videoId: "lFTr6DrgjnA"
---

**What you will learn:** Build a risk assessment tied to architecture, foreseeable use and evidence.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="a-real-loss-scenario"></span>

## A real loss scenario

Suppose a weakness in the Edge Controller allows an unauthorized user to change its configuration. What is the risk? A vulnerability is the weakness. Risk concerns what could happen in context, considering the conditions that make adverse consequences possible and their impact. Product risk is not simply a list of vulnerabilities or a severity score. Alderpeak needs to understand the product's intended and reasonably foreseeable use, what matters to customers, and what failures could do.

<span id="map-assets-and-trust-boundaries"></span>

## Map assets and trust boundaries

Draw how information and commands enter and leave the product. Identify what needs protection: configuration integrity, service availability, credentials, software updates, sensitive data where present. Identify trust boundaries and dependencies. The management interface might be local, but a compromised maintenance workstation could reach it. Record assumptions, such as network segmentation, rather than treating them as guaranteed. Assess reasonably foreseeable misuse alongside intended use.

<span id="define-a-risk-scenario"></span>

## Define a risk scenario

Imagine an unauthorized party can reach the management service and exploit a weakness to change settings. Potential consequences differ: a monitoring interruption might be operationally inconvenient in one deployment, but serious in another. Engineering must evaluate exposure, required conditions, consequences, existing controls and uncertainty. Do not invent precise probability numbers without evidence. A qualitative likelihood and consequence scale is useful if its meaning is documented and decisions are consistently made.

<span id="treat-and-verify"></span>

## Treat and verify

Reduce the risk through appropriate design: enforce authorization, secure defaults, limit reachable services and monitor relevant security events where appropriate. Determine which Annex I requirements apply and how risk informs their implementation. Verify the controls. Reassess residual risk after the change, including risk introduced by the control itself. If an applicable mandatory requirement is unsatisfied, accepting the risk internally does not excuse non-conformity. Escalate unresolved issues.

<span id="maintain-the-assessment"></span>

## Maintain the assessment

Article 13 calls for a documented cybersecurity risk assessment, updated as appropriate during the support period. The assessment accompanies the technical documentation when the product is placed on the market. Justify non-applicability of particular essential requirements where relevant. Alderpeak should revise its assessment when a new interface, dependency, vulnerability, deployment assumption or security control changes the picture. Maintain release-specific references and ownership.

<span id="compare-risk-scenarios"></span>

## Compare risk scenarios

Imagine two versions of the gateway contain a communication library with a weakness. Version A uses an affected function on a management service accessible to authorized maintenance networks. Version B is compiled without that function. For A, engineers assess the access conditions, possible loss of configuration integrity and mitigations. For B, they verify the build configuration and absence of the vulnerable functionality before drawing a conclusion. They do not simply copy the vulnerability score into the same risk entry. Document the evidence and uncertainty. If B later enables the feature, revisit the decision. The risk assessment is a living product artifact, so include triggers for re-review and connect the assessment to the released configuration.

<span id="mini-check"></span>

## Mini-check

Two devices contain the same vulnerable library. One exposes the vulnerable function; the other does not use it. Must they have identical product risk? Not necessarily. Determine the actual affected version, exposure and potential consequences, and validate the assumptions. The output of risk assessment is a defensible set of design and maintenance decisions, not just a coloured matrix.

## Key takeaway

The output of risk assessment is a defensible set of design and maintenance decisions, not just a coloured matrix.

## Key terms

- **Risk assessment:** identifying threats and vulnerabilities for a specific product and deciding proportionate controls; it is not a generic checklist.
- **Threat:** a potential cause of harm, such as an attacker abusing an exposed interface.
- **Attack surface:** every interface or function an attacker could reach.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(2)–(4), (7); Annex I.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
