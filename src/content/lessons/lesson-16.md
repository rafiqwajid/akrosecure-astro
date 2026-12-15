---
course: applied-cybersecurity-fundamentals
module: 4
moduleTitle: "Fundamental Security Principles"
lesson: "16"
order: 16
title: "Defence in Depth, Boundaries and Privacy"
description: "Map Alderpeak trust boundaries and layered controls, state each layer's limits, and distinguish security from privacy."
duration: "7:02"
videoId: "t9moIBLBbFE"
exerciseTitle: "Module 4 exercise: Choose controls for three systems"
---

**What you will learn:** Map Alderpeak trust boundaries and layered controls, state each layer's limits, and distinguish security from privacy.

<span id="hook-the-padlock-protected-the-wrong-conversation"></span>

## Hook: The padlock protected the wrong conversation

A customer follows a fake Alderpeak sign-in alert. The connection is encrypted and page polished, but the password goes privately to an attacker. Encryption did its narrow job; the operator was wrong.

Controls can work yet fail the larger question. Defence in depth prevents one failure becoming total; boundaries show where trust changes; privacy asks whether collection, use, retention, or sharing is justified at all. Keeping those questions separate prevents a familiar mistake: treating every additional control as progress, even when it depends on the same weakness, watches people more closely, or protects a path attackers are unlikely to need.

<span id="defence-in-depth-independent-layers-honest-limits"></span>

## Defence in depth: Independent layers, honest limits

Defence in depth requires overcoming multiple obstacles and supports detection, containment, and recovery. Portal layers might include phishing-resistant privileged authentication, authorization, least-privilege identities, segmentation, secure configuration, patching, logging, backups, and response—each at a different path point. No single layer carries the whole outcome. Authentication may fail through recovery, authorization may be too broad, patching may lag, and backups may be unreachable, so the design assumes individual imperfections and plans how the remaining controls respond.

Independence matters: controls sharing a compromised administrator, unpatched component, or mistaken assumption can fail together. Vary mechanism, owner, evidence, or failure mode. Prevention, detection, and recovery ask: stop it, notice it, restore safely?

More is not automatically better: layers add cost, complexity, delay, false alarms, and misconfiguration. Unowned, untested controls create false confidence. Target named paths, state limits, monitor effectiveness, and remove burden without benefit.

<span id="trust-boundaries-where-assumptions-change"></span>

## Trust boundaries: Where assumptions change

A trust boundary separates areas with different assumptions, owners, or requirements: internet to portal, portal to internal services, supplier access, employee devices, cloud, customer equipment, updates, and backups.

For each crossing specify who or what, direction, purpose, authentication, authorization, allowed data, logging, and abnormal-crossing response. One “internal” box hides decisions; attackers, mistakes, and failures travel along crossings. Boundaries also clarify responsibility. When a supplier, cloud provider, or customer device participates, Alderpeak should know which protections it operates itself, which it depends on others to operate, and what evidence would show those dependencies are working.

Segmentation divides zones and controls communication: the public portal should not freely reach finance, backup administration, or all internal services. It limits movement and aids monitoring, but zones are not inherently safe—excess privilege, stolen credentials, or malicious permitted requests use required openings. It controls reachability; identity, authorization, logic, patching, and monitoring govern reachable actions. Allowed paths therefore deserve particular attention. They are necessary for business, visible to attackers, and often trusted by downstream systems, so their identities, data, and actions should be narrower and better observed than general internal traffic.

<span id="encryption-at-the-boundary"></span>

## Encryption at the boundary

Encryption protects traffic or stored copies from readers without keys; authenticated design with correct identity verification can detect alteration and confirm the intended endpoint. It does not prove operator honesty, endpoint safety, authorization, or safe content.

The fake site proves the point: privacy from eavesdroppers can coexist with a false business claim. Encrypted storage helps little if a compromised application account decrypts everything. Keys, endpoints, identities, recovery, and authorization complete the control. That is why a padlock or encrypted-storage claim should start questions rather than end them. Ask who can decrypt, under what approval, from which devices, and how misuse would be detected or revoked.

<span id="security-and-privacy-are-related-not-identical"></span>

## Security and privacy are related, not identical

Security protects against unauthorized access, change, disruption, or misuse. Privacy governs personal information's collection, use, sharing, retention, correction, and deletion against rights, expectations, and duties. Secure systems can still collect excessively, retain indefinitely, or use data undisclosed; collecting less never excuses exposure. Purpose is the connecting idea. Information collected for support should not drift silently into unrelated monitoring or marketing simply because the same database makes that technically easy; new purposes need fresh justification and governance.

They often align: minimisation reduces consequence, access limits serve both, deletion reduces copies. Yet excessive monitoring harms privacy. Ask what is necessary, who uses it why, how it is protected and retained, and how use can be understood or challenged.

Data protection spans both: safeguard against loss, unauthorized access, and improper change; govern collection to deletion. Assign owners, classify sensitivity, limit copies, protect backups, delete needless data—without replacing legal or ethical judgement or stating jurisdiction-specific duties.

<span id="alderpeak-map-the-boundaries"></span>

## Alderpeak: Map the boundaries

Map Alderpeak's customers, internet, portal, internal services, finance, suppliers, devices, cloud, updates, equipment, and backups separately. Mark crossings with purpose, identity, authorization, data, logging, and failure response; place justified layers with limits beside them.

For personal-data flows, justify collection, users, retention, copies, and verified deletion. Redesign shared-administrator layers, narrow excessive reach, and govern monitoring to its purpose.

Module 4 forms a chain: protect the right property, authenticate, authorize, preserve accountability, limit privilege, divide duties, layer independent controls across boundaries, and respect privacy. None eliminates risk; together they make failure harder, smaller, visible, and recoverable.

## Key takeaway

Layers help when they fail independently and guard explicit boundaries; no layer makes everything inside trustworthy.

## Key terms

- **Defence in depth:** layered controls so one failure does not expose everything; layers help most when they fail independently.
- **Segmentation:** dividing a network or system so compromise in one part cannot freely reach another. It controls reachability, not trustworthiness.
- **Trust boundary:** where control changes between zones or parties; crossings need explicit checks.
- **Security, privacy, data protection:** related but distinct: security protects systems and data, privacy concerns people's information rights, and data protection covers governing personal data through its life.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **FIPS Publication 199, Standards for Security Categorization of Federal Information and Information Systems** (February 2004) — confidentiality, integrity, and availability objectives and potential-impact framing.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator types, phishing resistance, MFA, recovery, and session considerations. This foundation course uses principle-level treatment only and does not teach assurance-level implementation.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — AC-5 Separation of Duties, AC-6 Least Privilege, SC-7 Boundary Protection, and related audit/accountability controls. Control names are reference anchors, not a compliance claim.
- National Institute of Standards and Technology, **SP 800-12 Rev. 1, An Introduction to Information Security** — foundational security principles and control concepts.
- National Institute of Standards and Technology, **NIST Privacy Framework 1.1** — privacy risk, data lifecycle, and governance concepts at principle level.
- Cybersecurity and Infrastructure Security Agency, **More than a Password / phishing-resistant MFA guidance** — plain-language support for stronger authentication and phishing limits.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.

<div class="exercise-box">

## Module 4 exercise: Choose controls for three systems

Written scenario exercise using only fictional Alderpeak information. Do not use or upload information about your real organization.

Use fictional Alderpeak information only. For the customer portal, update service, and finance system, produce a one-page decision table with:

1. CIA priority order and the consequence justifying it.
2. Authentication approach for privileged or remote access.
3. Authorization scope, including actions separated from routine access.
4. Accountability evidence and review owner.
5. Least-privilege limits for people and service/process identities.
6. One action requiring separation of duties.
7. Emergency-access conditions, expiry, alerting, and review.
8. Trust boundaries crossed and segmentation decision.
9. Two independent defensive layers and what each does not protect against.
10. Personal-data purpose, retention, copies, and deletion verification where applicable.
11. One residual risk and the event that triggers redesign.

Do not assign numerical risk scores. Do not propose hands-on configuration steps. Justify choices by consequence, task need, and failure mode.

<details>
<summary>Reveal model reasoning</summary>

- **Portal:** confidentiality and integrity lead; availability follows the customer promise. Individual strong authentication for privileged access, customer-scoped authorization, session/change evidence, narrow dashboard service identity, separation for bulk export and privileged-account creation, segmented reach to internal services, logging plus tested recovery. Encryption protects defined traffic/storage but not a compromised account or endpoint. Personal data is minimized, access-limited, retained for a stated purpose, and deleted from live systems and backups according to a verified process.
- **Update service:** integrity leads; availability matters because delay or inconsistent rollout creates risk. Release preparation and deployment authorization are separated; signing/verification, staged rollout, revocation/rollback planning, and release evidence are layered. Encryption or signing does not prove the update is correct or safe; testing and authorization remain necessary. Customer-specific packages receive confidentiality protection.
- **Finance:** integrity leads, confidentiality close behind, availability rises at deadlines. Payment request and approval are separated; bank-detail changes require independent verification; privileged access is temporary and reviewed; finance zone is segmented; backups and payment records are protected and restoration is tested. Emergency access cannot silently approve payments or alter logs.
- Strong answers name common-mode failure, collusion/rubber-stamp limits, help-desk recovery risk, privacy tension from monitoring, and a review trigger. Weak answers list products, claim encryption or segmentation makes a system safe, give everyone MFA but leave broad authorization, or treat logs as proof without individual identity and review.

</details>

</div>

After the exercise, try the Module 4 practice questions below. Select an answer, then press Check. There is no pass threshold, and practice scores do not affect your certificate of completion.
