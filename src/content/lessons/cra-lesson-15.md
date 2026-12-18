---
course: cyber-resilience-act-for-product-teams
module: 4
moduleTitle: "Software supply chain and component transparency"
lesson: "4.3"
order: 15
title: "SPDX, CycloneDX and traceability"
description: "Distinguish format syntax from reliable inventory and trace release identifiers."
duration: "4:20"
videoId: "UDZkK0kV3lQ"
---

**What you will learn:** Distinguish format syntax from reliable inventory and trace release identifiers.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="one-inventory-two-formats"></span>

## One inventory, two formats

Two teams may generate software inventories using different tools. To exchange them automatically, they need an agreed machine-readable structure. SPDX and CycloneDX are widely used examples of structured software bill of materials formats. The Cyber Resilience Act requires a commonly used, machine-readable format for the required inventory; it does not name one mandatory format for every product. Choose an appropriate format and version based on applicable requirements and ecosystem support.

<span id="identity-and-relationships"></span>

## Identity and relationships

Machine readability helps a tool compare component names and versions, but names alone can be ambiguous. The same project may have variants, forks, renamed packages or differing version schemes. Use stable identifiers where supported, capture provenance and relationships, and record uncertainty explicitly. A dependency graph can show that the gateway's own application relies on a library through another component. If the graph is incomplete, note its coverage instead of assuming missing nodes are absent.

<span id="tie-to-a-build"></span>

## Tie to a build

Alderpeak needs to trace an inventory to the exact software it represents. Build identifiers, artifact digests and a release record help establish that link. A cryptographic hash can identify artifact bytes but does not prove the inventory is complete or truthful. Preserve generation tooling, inputs and validation results. If the build is repeated and a dependency changes, regenerate or reconcile the inventory and preserve the history.

<span id="use-it-in-evidence-and-monitoring"></span>

## Use it in evidence and monitoring

A component matching tool can identify candidates for review by comparing inventory entries with advisories. It may report false positives or miss issues due to naming ambiguity, incomplete version data or unsupported suppliers. Engineering should validate matches against actual installed components and product behaviour. The system should help people prioritize investigation, not automatically label every matching device exploited or compliant.

<span id="mini-example"></span>

## Mini-example

Take a fictional release two point one. Its inventory records CommLib version 1.4 and a link to build B21. A later release updates CommLib; a separate inventory records that change and links to the new artifact. A security reviewer can now trace a vulnerability report to affected releases. The records are evidence of component identity, not evidence of correct authorization or a secure update mechanism.

<span id="the-mislabeled-inventory"></span>

## The mislabeled inventory

Suppose engineering reuses yesterday's inventory for today's build. A package lock file changed, and the released artifact now contains a different dependency version. An automated report may still look valid, but it describes the wrong artifact. To diagnose this, compare the build identifier, generation date, component list and artifact digest with the actual release record. Regenerate the inventory or document the correction and verify the changed component. A machine-readable format helps interoperability, but it cannot correct a mistaken input on its own. Treat inventory as an output of a controlled release process. Preserve its provenance and the history of corrections so later investigators know what the evidence represents.

<span id="takeaway"></span>

## Takeaway

The right format is the start, not the finish. Select a format, establish reliable generation and validation, preserve release-specific identity and use it to drive product security work. Check current specification versions and Commission guidance before production; do not invent required fields or format-specific compliance claims. Next we use VEX to document product impact.

## Key takeaway

SPDX and CycloneDX are formats, not proof of accuracy: traceability comes from release-specific identity, reliable inventory data and links to build and evidence.

## Key terms

- **SPDX / CycloneDX:** standard machine-readable SBOM formats; either can work if generated accurately and kept traceable to the release.
- **Traceability:** linking an SBOM, build and shipped version so records can be matched later.
- **Identifier:** a stable name or reference, such as a package URL, that distinguishes one component version from another.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Part II (1); Annex VII; SPDX and CycloneDX official specifications (format selection examples).

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
