---
course: applied-cybersecurity-fundamentals
module: 7
moduleTitle: "Engineering Security into Products"
lesson: "25"
order: 25
title: "Security by Design and by Default"
description: "Review Alderpeak's connected-device defaults and separate security features from a secure system."
duration: "5:48"
videoId: "g1NraNT9ZA4"
---

**What you will learn:** Review Alderpeak's connected-device defaults and separate security features from a secure system.

<span id="hook-the-feature-list-looked-impressive"></span>

## Hook: The feature list looked impressive

Alderpeak's connected device arrives with a reassuring feature list: encrypted connection, user accounts, remote support, automatic updates, and activity logs. Then the review asks a harder question. When a customer installs it and changes nothing, who can reach it, what account exists, what data leaves the site, who can recover access, and what happens when the update service is unavailable?

That question separates a security feature from a secure system. A feature is a capability. A secure system is the combined behaviour of architecture, defaults, identity, data handling, operations, recovery, and customer communication under realistic misuse and failure. Encryption on one path does not compensate for a shared administrator account. Logging does not help if nobody owns the alerts. Automatic updates do not protect a device that cannot verify what it installs.

<span id="security-by-design-starts-before-code"></span>

## Security by design starts before code

Security by design means security needs shape the product from the first decisions: what the product must do, what it must never do, which data it truly needs, who may act, where trust boundaries sit, and how failure should behave. It is cheaper in attention, not magically free, to remove an unnecessary remote-access path during design than to defend it forever in operations.

Design also decides the burden placed on customers. If safe use requires a long hardening guide, unusual expertise, or paid add-ons for basic protection, the maker has transferred work and risk to every buyer. Some customer choices remain legitimate, especially where operations differ. The design question is which choices are informed and necessary, and which are traps created by weak defaults.

Security by design does not guarantee a secure product. Requirements can be wrong, components can contain flaws, suppliers can fail, and attackers can use allowed functions in unexpected ways. Its value is that important risks are considered while the architecture can still change, and remaining risk can be named rather than discovered by customers.

<span id="security-by-default-is-what-ships"></span>

## Security by default is what ships

Security by default is narrower and testable: the product, as delivered and first configured, starts in a protective state. Unique credentials or guided account creation replace shared default passwords. Remote access is off or narrowly scoped until an authorized owner enables it. Least-privilege roles are the starting roles. Encryption is enabled for defined connections and stored data, with keys protected and recoverable through a governed process.

Defaults also cover data and evidence. Telemetry collects only what has a stated purpose, retention is bounded, and support access is temporary, approved, and recorded. Security logging is on, understandable, and owned. Updates are authenticated, integrity-checked, and recoverable if installation fails. Recovery does not become a social-engineering shortcut: proving ownership must resist impersonation while still helping a legitimate customer who lost access.

A default can still be wrong for a particular site. A hospital, factory, or small office may need different retention, network reach, or maintenance windows. Secure by default does not mean identical everywhere. It means weakening protection is deliberate, visible, authorized, and reversible where practical, with the consequence explained before the change.

<span id="encryption-defaults-need-key-decisions"></span>

## Encryption defaults need key decisions

Encryption is a design decision, not a badge. Alderpeak must state which connection or stored copy is protected, against whom, where keys are generated and stored, who can use or recover them, how they rotate or are revoked, and what happens when a device is sold, repaired, or retired. Protecting traffic between device and cloud does not protect data after an authorized account is misused, and encrypting stored data does not help if every support account can decrypt it without approval or record.

Key recovery creates a deliberate tension. Lose the only key and data or devices may become unusable. Make recovery too easy and recovery becomes the attack path. The secure design names that trade-off, limits who can approve recovery, records it, and tests it before customers depend on it.

<span id="alderpeak-review-the-defaults"></span>

## Alderpeak: Review the defaults

Alderpeak changes five defaults before release. Setup creates a unique owner account and requires strong authentication for administration. Remote support is off until the customer approves a time-limited session. Telemetry is minimized, retention is stated, and support cannot browse customer data by default. Updates verify origin and integrity, keep a recovery path, and report failure visibly. Logs record security-relevant actions without collecting unnecessary content.

Each default gets an owner, a test, a customer explanation, and a stated limit. The release question is no longer, “Does it have security features?” It is, “What protection does an ordinary customer receive before becoming an expert, and what risk remains?”

## Key takeaway

Customers should inherit protection from the design and the shipped settings, not have to discover safety after installation.

## Key terms

- **Security by design:** security considered while a product is being designed, not added after release.
- **Secure by default:** the shipped settings are the safer ones, so customers are protected without expert configuration.
- **Feature versus system:** a security feature in a product does not by itself make the whole system secure; defaults, updates, and operations matter too.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- Cybersecurity and Infrastructure Security Agency and partners, *Shifting the Balance of Cybersecurity Risk: Principles and Approaches for Security-by-Design and -Default*, joint guidance — manufacturer ownership of customer security outcomes, secure defaults, transparency, and leadership responsibility at principle level.
- National Institute of Standards and Technology, *Secure Software Development Framework (SSDF) Version 1.1*, NIST SP 800-218, 2022 — prepare organization, protect software, produce well-secured software, and respond to vulnerabilities. A Version 1.2 / SP 800-218 Rev. 1 initial public draft was noted during verification; this package cites final Version 1.1 and does not treat the draft as final.
- National Institute of Standards and Technology, *Security and Privacy Controls for Information Systems and Organizations*, NIST SP 800-53 Rev. 5, 2020, including updates — design, configuration, audit, incident-response, and maintenance control context only; no catalogue mapping is taught.
- National Institute of Standards and Technology, *The NIST Cybersecurity Framework (CSF) 2.0*, NIST CSWP 29, 2024 — Govern, Identify, Protect, Detect, Respond, and Recover outcomes for product and supply-chain decisions at map level.
- National Institute of Standards and Technology, *Recommendations for Federal Vulnerability Disclosure Guidelines*, NIST SP 800-216, 2023 — disclosure programme structure and coordination concepts; federal context is not presented as a universal legal duty.
- ISO/IEC 29147:2018, *Vulnerability disclosure*, and ISO/IEC 30111:2019, *Vulnerability handling processes* — current published editions noted during verification, with revisions under development; cited for intake/disclosure versus internal handling distinction, not clause-level conformance.
- NIST SP 800-154, *Guide to Data-Centric System Threat Modeling*, remains an initial public draft in NIST listings checked for this package; it is not cited as a final standard, and threat modelling is taught from architecture, boundary, abuse-case, and assumption principles.

No reference is used to invent Alderpeak statistics, costs, savings, scores, legal deadlines, support periods, or guaranteed outcomes. Frameworks and standards are mapped at principle level and do not imply that every duty applies to every product or organization. Dated regulatory applicability belongs to Module 8 and must be re-verified from primary sources before publication.
