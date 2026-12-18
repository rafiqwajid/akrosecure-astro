---
course: cyber-resilience-act-for-product-teams
module: 1
moduleTitle: "Foundations of the Cyber Resilience Act"
lesson: "1.1"
order: 1
title: "Why the Cyber Resilience Act exists"
description: "Explain why post-release product security requires manufacturer action."
duration: "4:28"
videoId: "--xbw_wZbfo"
---

**What you will learn:** Explain why post-release product security requires manufacturer action.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

This is educational material, not legal advice. Confirm how the Cyber Resilience Act applies to a specific product with qualified counsel.

<span id="a-product-that-works"></span>

## A product that works

Welcome to AkroSecure. Imagine a factory buys an industrial gateway. It connects factory equipment to a monitoring system, and for six months everything works as expected. Then a researcher discovers a vulnerability in a software component inside the gateway. The product still performs its intended function, but its security situation has changed. Who can determine whether the weakness affects the product, develop a reliable fix, and tell the customer what to do?

<span id="meet-alderpeak"></span>

## Meet Alderpeak

Our fictional manufacturer is Alderpeak Industrial Systems. Its Edge Controller contains hardware, firmware, an operating system and software libraries obtained from other developers. Some components support communication; others protect data or control access. The manufacturer needs to understand how they interact. A library may appear in several released versions, not only the latest one. A weakness in a component can therefore create a security question long after the gateway leaves the factory.

<span id="shipping-is-not-the-end"></span>

## Shipping is not the end

Imagine the newly discovered weakness affects a communication library. A vulnerable component does not automatically mean the whole product can be attacked successfully. Engineers must determine whether the affected version is present, whether the relevant function is used, and whether an attacker could reach it. Surrounding architecture and security controls matter. Potential consequences include unauthorized access, exposure of information or disruption of essential services. The impact depends on the product and its environment.

<span id="different-responsibilities"></span>

## Different responsibilities

Customers can restrict access, monitor their devices and install updates. But a customer may not have the source code or the knowledge needed to safely change a manufacturer's firmware. Alderpeak is uniquely positioned to understand its product, test a repair and distribute it. That is why good operational security by the customer cannot replace secure product engineering and ongoing vulnerability handling by the manufacturer.

<span id="why-regulation"></span>

## Why regulation

The European Union identified problems with vulnerabilities in digital products and inconsistent security updates, alongside limited access to useful security information. Customers need to compare products and know how to operate them securely. The Cyber Resilience Act, or CRA, establishes binding cybersecurity requirements for products within its scope. Security is no longer merely a desirable feature. Product engineering, vulnerability handling and evidence are linked across the lifecycle. We will examine the legal scope and dates in the next lessons.

<span id="the-customer-cannot-see-inside"></span>

## The customer cannot see inside

Consider a factory operator with ten gateways, all looking identical. Some run an earlier firmware release and others were upgraded during a maintenance window. The customer's network team can see which devices communicate, but cannot know from appearance alone which component version is inside. Alderpeak needs a reliable record of what it shipped and a way to associate that record with each released version. If the company finds an issue, the update must be usable in the actual operating environment. A customer advisory that merely says "update your software" is insufficient if it does not identify affected versions or the applicable update path. This example explains the relationship between engineering knowledge and meaningful customer information.

<span id="takeaway"></span>

## Takeaway

This does not remove all risk, and it does not remove customer responsibilities. Exact legal duties depend on the product, its market and the regulation. The central idea is simple: releasing a product is not the end of its security lifecycle. In the next lesson, we will see how the Act establishes a common framework for product cybersecurity.

## Key takeaway

The central idea is simple: releasing a product is not the end of its security lifecycle.

## Key terms

- **Vulnerability:** a weakness in a product or component that could be exploited; its presence alone does not prove the whole product can be attacked successfully.
- **Component:** a software or hardware part inside a product, often obtained from another developer.
- **Lifecycle:** the period from design and release through support to retirement; security duties continue after shipping.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Articles 1, 6, 13; Annex I.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.
