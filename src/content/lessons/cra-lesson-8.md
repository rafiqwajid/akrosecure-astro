---
course: cyber-resilience-act-for-product-teams
module: 2
moduleTitle: "Scope, classification and economic operators"
lesson: "2.4"
order: 8
title: "Responsibilities and open-source software"
description: "Distinguish manufacturer, importer, distributor, open-source steward and integrator responsibilities."
duration: "4:45"
videoId: "ESk-OBqI9Eg"
exerciseTitle: "Module 2 exercise: Scope and classification"
---

**What you will learn:** Distinguish manufacturer, importer, distributor, open-source steward and integrator responsibilities.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="a-supply-chain-not-one-role"></span>

## A supply chain, not one role

Alderpeak sources components, builds its own gateway and sells through an EU partner. Which organization is responsible for product conformity? The manufacturer has the core duty to ensure its product and vulnerability-handling processes comply with applicable requirements. It assesses risks, performs or arranges assessment, prepares documentation and supports the product. Other economic operators have their own obligations. The exact role depends on activities, not what the organization calls itself.

<span id="importers-and-distributors"></span>

## Importers and distributors

Importers bringing in products from outside the Union need to perform the checks required by the regulation before placing them on the market, and take appropriate action when non-conformity is suspected. Distributors must exercise due care and check specified conformity information before making a product available. Under certain conditions, an importer or distributor that markets under its own name or substantially modifies a product can assume manufacturer obligations. Contracts help allocate work but cannot erase statutory duties.

<span id="open-source-is-not-a-licence-exemption"></span>

## Open source is not a licence exemption

Free and open-source software supplied outside commercial activity is excluded from the Act's scope. The relevant facts include the activity and role, not simply the licence or zero price. A company offering a commercially supplied product with open-source components cannot transfer responsibility to volunteer maintainers. Under Article 13, it must exercise due diligence on third-party components and handle vulnerabilities in its product. Where applicable, it must report vulnerabilities to the component maintainer and share appropriate fixes or documentation.

<span id="stewards-are-a-distinct-role"></span>

## Stewards are a distinct role

An open-source software steward is a specifically defined organizational role supporting sustained development of certain open-source products intended for commercial activity. Article 24 establishes tailored duties, including cybersecurity policy and cooperation with authorities, plus defined reporting obligations applying from the general application date. A volunteer who fixes a bug is not automatically a steward or manufacturer. Evaluate the legal definition separately and verify current guidance; do not equate all open-source projects.

<span id="scenario-check"></span>

## Scenario check

Suppose the maintainer of the gateway's communications library stops providing updates. Alderpeak still needs to assess product impact, arrange a sustainable fix, and fulfil applicable duties throughout its promised support. It may need to migrate, maintain a fork or replace the component. Each choice creates testing and maintenance work. Record supplier evidence and responsibility boundaries. Customer security guidance should be clear about what the manufacturer will support.

<span id="changing-a-label-can-change-a-role"></span>

## Changing a label can change a role

Suppose the distributor buys the gateway, removes Alderpeak's brand and markets it under its own name. This is not just a cosmetic business decision. The regulation describes when an importer or distributor is treated as a manufacturer, including own-name marketing or a substantial modification. The commercial agreement should not be used as a shortcut to avoid a legal assessment. Determine who prepares and maintains the product's technical documentation, who manages vulnerabilities, who issues any required declaration and who informs customers. In a separate situation where the partner simply resells the original product, check the distributor duties applicable to that activity. Build a responsibility matrix for the actual supply chain rather than assuming responsibility sits only with the factory.

<span id="takeaway"></span>

## Takeaway

The goal is to avoid gaps between organizations. Identify roles for each product and route to market, then assign owners for conformity checks, vulnerability intake, fixes and communication. Where a role changes, reevaluate the obligations. Module 3 turns these responsibilities into risk-informed product design.

## Key takeaway

Manufacturer, importer, distributor, open-source steward and integrator duties differ by role and route to market; assign an owner for each duty so responsibility does not fall between organizations.

## Key terms

- **Open-source steward:** an organisation that systematically supports open-source software intended for commercial activity, with lighter duties than a manufacturer.
- **Importer:** the EU-established party that places a product from outside the EU on the EU market.
- **Distributor:** a party in the supply chain, other than manufacturer or importer, that makes a product available.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Articles 13, 18–24; Article 69; Commission CRA reporting page.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 2 exercise: Scope and classification

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: Alderpeak sells an industrial gateway with a local Ethernet interface, separately marketed configuration software, and a manufacturer-designed service essential to one advertised remote configuration function. One community-maintained library is incorporated into the gateway. 
1. What facts affect the likely scope of gateway and software? Does absence of public internet access exclude either?
2. Which remote-service facts matter? Is the library licence by itself an exemption for the commercial gateway?
3. What must a reviewer do before concluding the gateway is an important or critical product?

<details>
<summary>Reveal model reasoning</summary>

Product definition, direct/indirect physical or logical connection, intended/foreseeable use, EU market, exclusions and roles. Local-only is not automatically excluded. Evaluate if remote processing is designed/developed by or under the manufacturer's responsibility and necessary for a product function. Commercial integration still brings due diligence; separate community activity may be excluded depending on facts. Compare actual core functionality with Articles 7–8, Annexes III–IV and current technical descriptions; record rationale and assessment route. Don't guess a class.

</details>

</div>

After the exercise, try the Module 2 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
