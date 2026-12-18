---
course: cyber-resilience-act-for-product-teams
module: 2
moduleTitle: "Scope, classification and economic operators"
lesson: "2.1"
order: 5
title: "Products with digital elements"
description: "Use a product boundary and connection test to identify likely scope."
duration: "4:34"
videoId: "PeWOI4OLCu0"
---

**What you will learn:** Use a product boundary and connection test to identify likely scope.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="what-is-being-sold"></span>

## What is being sold?

Imagine two products: Alderpeak's physical gateway and a software application that configures connected devices. The regulation is not limited to boxes with electronics. A product with digital elements can be hardware or software, including qualifying remote processing and hardware or software components marketed separately. Start with what is made available on the market, by whom and for what intended purpose. The physical enclosure is not always the legal or technical product boundary.

<span id="the-connection-criterion"></span>

## The connection criterion

Scope generally considers products whose intended purpose or reasonably foreseeable use includes a direct or indirect logical or physical data connection to a device or network. Internet connectivity is not required. The gateway could be managed over a local industrial network; a software tool may communicate through another device. An indirect connection can still create security exposure. A product's marketing description alone may not describe foreseeable use, so inspect design and instructions.

<span id="separate-component-or-incorporated-part"></span>

## Separate component or incorporated part?

A software component supplied separately can itself be a product with digital elements if the legal conditions are satisfied. An integrated third-party library is a component of the gateway and creates manufacturer due diligence and vulnerability-handling responsibilities. Whether a component supplier independently has duties depends on its circumstances. The gateway manufacturer cannot assume that integration of a component transfers responsibility for the complete product. It must know what it is shipping.

<span id="draw-the-boundary"></span>

## Draw the boundary

A useful engineering artifact is a product boundary diagram. Show firmware and hardware, user interfaces, external connections, third-party dependencies and manufacturer-controlled remote functions. Record what the product needs to operate and what is optional. For Alderpeak, the update service and management interfaces must be considered in the risk assessment even if a particular remote service is not part of the legal product definition. Legal scope and technical attack surface are related but not identical.

<span id="make-a-defensible-preliminary-decision"></span>

## Make a defensible preliminary decision

Record the model and release version, intended purpose, foreseeable use, whether it is made available in the EU market, connection characteristics, and who supplies it. Check for exclusions and special regimes before concluding. A gateway description alone cannot prove classification. Your initial output should be a written scope determination, with assumptions and questions requiring legal review. It should remain traceable to the actual product configuration.

<span id="three-products-to-evaluate"></span>

## Three products to evaluate

Imagine a vendor sells a mechanical mounting bracket, a separate software tool that communicates with gateways, and the gateway itself. The bracket, purely mechanical and with no digital elements, is unlike the connected products being discussed. The software tool is a stronger scope candidate because it is software supplied to users and designed to connect to a device. The gateway is also a strong candidate. For both digital products, we still check the market, the legal definition, exclusions and role. The word "industrial" does not answer those questions. When documenting this portfolio, create separate entries for the software tool and gateway. A shared vendor, customer or sales package does not mean that every item automatically has identical legal obligations.

<span id="check"></span>

## Check

A customer says the gateway is local-only, so the Cyber Resilience Act cannot apply. Is that enough? No. A physical or logical connection to another device or network may be relevant, even without internet access. Evaluate the full scope test and exclusions, not just location. Next, we examine scope boundaries and remote processing in more detail.

## Key takeaway

Scope turns on the product definition, connection, intended and foreseeable use, market placement and exclusions together — internet access is not required, and location alone settles nothing.

## Key terms

- **Remote data processing:** processing at a distance that the product needs to perform its functions; it can fall inside the Act's scope.
- **Core functionality:** the main function a product is intended to perform, used in classification.
- **Intended purpose:** the use the manufacturer states for the product, which drives scope decisions.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Articles 2–3, 6.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
