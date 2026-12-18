---
course: cyber-resilience-act-for-product-teams
module: 4
moduleTitle: "Software supply chain and component transparency"
lesson: "4.1"
order: 13
title: "Software supply-chain risks"
description: "Explain how component dependencies create product-level risk and practical due diligence."
duration: "3:56"
videoId: "fPQk89w_jw8"
---

**What you will learn:** Explain how component dependencies create product-level risk and practical due diligence.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="open-the-gateway"></span>

## Open the gateway

Modern products rarely consist entirely of code written by one manufacturer. Alderpeak's gateway contains its own application, an operating system, communication libraries and supplier firmware. Components may depend on other components. Their quality and maintenance affect the product long after release. Supply-chain risk is not only a malicious supplier. A trusted upstream project can discover a weakness, stop maintaining a release or distribute a flawed update.

<span id="different-kinds-of-dependency-risk"></span>

## Different kinds of dependency risk

Consider a communication library with a known issue in one release. Its presence creates a question. The actual risk depends on version, use, reachability and controls. Another library may have no known vulnerability today but an uncertain maintenance future. Procurement and engineering should consider support, authenticity, dependency depth, licensing, and the ability to update. Do not assume open source is less secure or commercial software is secure by default.

<span id="due-diligence"></span>

## Due diligence

Article 13 requires due diligence when integrating third-party components, including noncommercial open-source components. Engineers can identify sources and versions, evaluate support and security posture, verify integrity of inputs and track known issues. Supplier contracts and vulnerability notification channels may be helpful. These activities are practical means to support the legal requirement, not a promise of zero supply-chain risk. The manufacturer must be able to act on findings in the final product.

<span id="when-a-component-issue-appears"></span>

## When a component issue appears

A researcher reports a weakness in a dependency. Alderpeak checks where it occurs in released products. If applicable, it reports the component vulnerability to the maintainer or supplier, addresses product vulnerabilities under the vulnerability-handling requirements, and shares relevant fixes or documentation as appropriate. Waiting for an upstream fix while leaving customers uninformed may create risk; evaluate temporary mitigations and communication, and separately assess reporting triggers.

<span id="supplier-evidence-negotiation"></span>

## Supplier evidence negotiation

When Alderpeak selects a supplier firmware module, it might request a current component inventory, integrity evidence for the delivered artifact, a security contact and support arrangements. The supplier provides update packages but cannot identify embedded library versions. The purchasing decision is not just about delivery time and price. Engineering must assess how that gap affects visibility and the ability to respond. Possible actions include requesting more evidence, requiring a contractual notification process, evaluating an alternative component or documenting appropriate controls and remaining uncertainty. If a vulnerability later appears, the supplier's promise should be backed by an actual communication and update path. Retain the decision and reassess it as the product changes.

<span id="decision-evidence"></span>

## Decision evidence

Suppose a supplier cannot explain which version shipped in a firmware module. Alderpeak should resolve the identity and support question before claiming visibility. It could request a component inventory and evidence, isolate the dependency, or select another supported component where justified. Record the decision and verify it. The key takeaway is that product security extends through the supply chain, while the manufacturer remains responsible for its product.

## Key takeaway

The key takeaway is that product security extends through the supply chain, while the manufacturer remains responsible for its product.

## Key terms

- **Supply chain:** the components, suppliers and build steps that produce a released product.
- **Due diligence:** checking that components and suppliers meet the security expectations the product depends on.
- **Component transparency:** knowing what is inside a release well enough to answer impact questions.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Article 13(5)–(7); Annex I Part II.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
