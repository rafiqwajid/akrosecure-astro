---
course: cyber-resilience-act-for-product-teams
module: 4
moduleTitle: "Software supply chain and component transparency"
lesson: "4.2"
order: 14
title: "Software bill of materials (SBOM)"
description: "Recognize an SBOM as a release-specific machine-readable component inventory, not a safety certificate."
duration: "4:25"
videoId: "BCAbb3S4NRA"
---

**What you will learn:** Recognize an SBOM as a release-specific machine-readable component inventory, not a safety certificate.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="a-question-from-an-advisory"></span>

## A question from an advisory

An advisory tells Alderpeak that a communications component may be affected by a vulnerability. Which gateway releases contain that component? Without reliable inventory, the team must search builds, suppliers and archived records while customers wait. A software bill of materials, or SBOM, is a structured inventory of software components and relevant relationships. It helps the manufacturer connect component information with actual released products.

<span id="what-the-inventory-contains"></span>

## What the inventory contains

A useful inventory includes names, versions, identifiers or other means of distinguishing components, suppliers or origins, and dependency relationships where possible. State the product and release to which it belongs. Annex I, Part II, requires manufacturers to identify and document vulnerabilities and components, including drawing up a machine-readable software bill of materials covering at least top-level dependencies. A deeper inventory can help expose transitive dependencies; choose coverage that supports accurate decisions.

<span id="create-it-from-real-builds"></span>

## Create it from real builds

The inventory must reflect what shipped, not merely what a developer intended to include. Tools can inspect package manifests, build artifacts or firmware images. Different methods may miss dynamically linked or embedded supplier components. Reconcile discrepancies and request supplier information. Maintain the inventory for each release and make it accessible to authorized people who need to assess vulnerabilities. An inventory generated once and then copied into later releases is not reliable evidence.

<span id="use-it-for-response"></span>

## Use it for response

When a library advisory arrives, search the inventory for affected versions across supported releases. Then ask whether the vulnerable function is included, reachable and used, and what controls affect exploitation. The software bill of materials helps find candidates; it is not an exploitability assessment. Track the result, update inventory if evidence reveals gaps, and decide whether remediation, mitigation, communication or further investigation is necessary.

<span id="information-access"></span>

## Information access

A common misunderstanding is that the regulation automatically requires every manufacturer to publish the entire SBOM publicly. Its Annex I establishes an inventory obligation. Other disclosure and authority-access circumstances must be evaluated according to the legal requirements and applicable requests. Decide what to share with customers or suppliers, and protect sensitive details appropriately. Do not conflate creating and maintaining the inventory with a blanket obligation to publish it.

<span id="a-miniature-inventory-exercise"></span>

## A miniature inventory exercise

For practice, imagine two released inventory records. Release two point one contains CommLib version 1.4, while release two point two contains version one point five. A fictional advisory lists the first version as a candidate. The team can find the earlier release without searching every project. But the inventory does not establish which devices the customer has updated, or whether vulnerable functionality is used. The security team links the inventory match to a product impact investigation. A support team can help communicate how to determine installed versions and apply the appropriate update. Keep the example fictional; never present these illustrative names and versions as a real vulnerability bulletin.

<span id="check-and-takeaway"></span>

## Check and takeaway

If a gateway has a complete-looking SBOM, is it secure? Not necessarily. The inventory may be accurate but its components may have vulnerabilities or be used insecurely. It gives a basis for identifying and managing those issues. Next we consider machine-readable formats and traceability to builds and evidence.

## Key takeaway

An SBOM is a release-specific, machine-readable component inventory covering at least top-level dependencies — a basis for finding and managing issues, not a safety certificate.

## Key terms

- **SBOM:** a software bill of materials: a release-specific inventory of components and versions. It lists what is present; it does not itself prove a component is safe.
- **Release-specific:** tied to one shipped version, not a generic product description.
- **Transitive component:** a component pulled in by another component rather than chosen directly.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Part II (1); Article 13(5)–(7).

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
