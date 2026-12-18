---
course: cyber-resilience-act-for-product-teams
module: 3
moduleTitle: "Risk-informed product security engineering"
lesson: "3.4"
order: 12
title: "Authentication, authorization and cryptography"
description: "Distinguish identity, permissions and cryptographic protection and their limits."
duration: "4:05"
videoId: "000OruR2pHA"
exerciseTitle: "Module 3 exercise: Risk-informed design"
---

**What you will learn:** Distinguish identity, permissions and cryptographic protection and their limits.

Alderpeak Industrial Systems, the manufacturer followed in this course, is fictional. It represents no real employer or client, and no classification or conformity conclusion is asserted for its products.

<span id="three-different-concepts"></span>

## Three different concepts

When an engineer manages the gateway, authentication establishes a claimed identity through appropriate proof. Authorization answers which operations that identity may perform. Cryptography can protect information, authenticate peers or verify integrity, depending on how it is used. They are related but different. A protected network connection does not mean the person at the other end has administrative permission. A successful sign-in does not authorize every action.

<span id="identity-and-privileges"></span>

## Identity and privileges

Alderpeak decides that administrators can update gateway configuration, while monitoring users can only read relevant information. The product must enforce permissions at the trusted service, not just hide a button in the user interface. For machine identities and integrations, use appropriate unique credentials and manage their lifecycle, including provisioning, renewal and revocation. Choose mechanisms based on risk and deployment. A single shared privileged password across a fleet can make one compromised credential a larger exposure.

<span id="protect-communication-and-data"></span>

## Protect communication and data

TLS can protect data in transit against eavesdropping and alteration and can authenticate endpoints when properly configured. That does not protect data after it arrives at a compromised endpoint. At rest, encryption and key protection may be relevant for sensitive data depending on product risks. Crypto depends on correct implementation, algorithms, key handling and verification. Never treat an encryption icon or a certificate as proof of complete product security.

<span id="verify-update-integrity"></span>

## Verify update integrity

A manufacturer may digitally sign firmware and arrange verification on the device. A digital signature protects authenticity and integrity under appropriate key trust; it does not necessarily encrypt the file or prove that the code is free of bugs. Protect signing keys, plan replacement if needed, and test rejection of invalid or unauthorized updates. The decision to use these controls comes from requirements and threat analysis rather than from indiscriminately applying every technique.

<span id="one-mechanism-does-not-replace-another"></span>

## One mechanism does not replace another

Imagine an administrator and a viewer connect through properly validated TLS sessions. Those sessions protect traffic in transit and authenticate the endpoint according to the configuration. The viewer's secure connection does not make a configuration change legitimate. The application must still check authorization for that specific operation. Conversely, if the administrator's credential is stolen, a valid encrypted connection does not prevent misuse by someone presenting it. Different controls address different threats. Document the assumptions behind peer authentication, access control and secret management, and test failure modes separately. This is why a design with strong encryption can still have an authorization weakness. Strong engineering asks which risk each mechanism addresses.

<span id="evidence-and-close"></span>

## Evidence and close

Verify the controls with positive and negative tests, including expired or misconfigured credentials, denied role actions, invalid certificates where relevant and invalid signatures. Record version and results. The Act specifies cybersecurity outcomes; it does not prescribe a single authentication scheme or one cipher for every product. The takeaway is to connect each security mechanism to the risk it reduces and the evidence that it works. Next, look inside the software supply chain.

## Key takeaway

The takeaway is to connect each security mechanism to the risk it reduces and the evidence that it works.

## Key terms

- **Authentication:** proving an identity claim; it does not by itself decide what that identity may do.
- **Authorization:** deciding what an authenticated identity is permitted to do.
- **Cryptography:** mathematical protection of confidentiality, integrity or authenticity; it does not fix flawed design around it.

## References and further reading

Checked 18 December 2026 against the course source register; re-verify dated facts and standards status immediately before publication. Lesson review anchors: Annex I Part I (2)(d)–(g); Article 13.

- Regulation (EU) 2024/2847 (Cyber Resilience Act), EUR-Lex official text: https://eur-lex.europa.eu/eli/reg/2024/2847/oj/eng
- European Commission, Cyber Resilience Act implementation guidance and FAQs — check the latest version before relying on any date or procedure in this lesson.

Educational material only; not legal advice, certification, or an assessment of a real product.

<div class="exercise-box">

## Module 3 exercise: Risk-informed design

Written scenario exercise using only fictional Alderpeak information. Scenario-based engineering exercise and decision practice — no installation, scanning, or live systems required. Do not use or upload information about your real organization or products. Suggested time: 5–10 minutes.

Scenario: A viewing account can change a gateway setting due to an authorization weakness. The management endpoint is restricted to an internal network. The settings affect a factory monitoring function.
1. Identify the vulnerability, exposure and possible consequence.
2. Propose two risk-informed controls and a negative test.
3. Why is internal network restriction insufficient to conclude the vulnerability does not matter?

<details>
<summary>Reveal model reasoning</summary>

Incorrect authorization is the weakness; reachable through the internal management network subject to actual access conditions; unauthorized change, possible monitoring disruption or incorrect configuration. Enforce role authorization at trusted service and constrain exposed/privileged interfaces; verify viewer is denied change while administrator can perform permitted operation. Network restriction reduces exposure but assumptions/other access paths/compromised internal hosts matter. Record residual risk and applicable requirements; risk acceptance does not override legal duties.

</details>

</div>

After the exercise, try the Module 3 practice questions below. Select an answer, then press Check. There is no pass threshold, retries are unlimited, and practice scores do not affect your certificate of completion.
