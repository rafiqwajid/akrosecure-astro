---
title: "Product Security Brief #1: Reporting clocks, standards and the management plane"
date: 2026-12-19
description: "CRA Article 14 reporting already applies. What product teams must rehearse, prove and trace, plus EN 40000, SonicWall SMA 1000 and exploited edge flaws."
tag: "Product Security Brief"
---

Most CRA content stops at dates. Dates do not ship secure products. This brief goes one level deeper: what your engineers, product managers and support teams must be able to prove, decide and rehearse.

## 1. CRA reporting already applies. Can you actually report in 24 hours?

Article 14 reporting duties have applied since 11 September 2026. Main obligations apply from 11 December 2027. That split traps teams. They plan for 2027 design duties and forget the reporting clock is already running, including for products already placed on the market.

The hard part is not sending a form. The hard part is deciding, under pressure, whether an event is reportable.

Your team needs written answers before an incident:

- What counts as an actively exploited vulnerability in our product, and who makes that call?
- What counts as a severe incident affecting security of the product, and what evidence separates severe from routine?
- Which products, versions and customers are affected, and how fast can we prove that from our SBOM and release records?
- Who can approve the 24 hour early warning at 2 a.m. on a weekend, and who is the backup?
- What do we say when facts are incomplete, without guessing and without staying silent?

Rehearse with a realistic case. A researcher reports an authentication bypass in your management API on Friday evening. Exploitation is suspected, not confirmed. Walk the clock: triage, severity, affected versions, workaround, customer guidance, early warning within 24 hours of becoming aware, fuller notification within 72 hours, final report on the Article 14 timeline for the trigger. Time every handoff. The gaps you find in rehearsal are free. The gaps you find in a real incident are not.

Evidence to prepare now: reporting owner and deputy, decision criteria, templates, product and version inventory, SBOM access, customer contact route, and a log that records when you became aware and why you decided as you did.

[CRA Tracker](/trackers/cyber-resilience-act/)

## 2. Harmonised standards: published is not cited, and cited is not automatic

EN 40000-1-1 on vocabulary and EN 40000-1-2 on principles, product risk management and lifecycle were published in November 2026. As of December 2026 reporting, no CRA harmonised standard is cited in the Official Journal yet, so presumption of conformity is not available from these parts today. EN 40000-1-3 on vulnerability handling is in formal vote.

Three different states matter, and teams mix them up:

1. Published: the standard exists and can guide your engineering.
2. Cited in the Official Journal: following it can give presumption of conformity for the requirements it covers.
3. Applied correctly to your product: you still need product specific risk assessment, design choices and test evidence.

Until citation happens, keep your own traceability. For each Annex I requirement, record the threat or risk, the design control, where it is implemented, how it was tested, what evidence is retained, and what residual risk remains. That matrix is your conformity story. A standard on a shelf is not evidence. A requirement traced to a tested control is.

Use EN 40000 now to structure vocabulary, risk management and lifecycle decisions. Do not claim presumption of conformity until citation, and do not wait for citation to start the engineering.

[CRA course](/training/cyber-resilience-act-for-product-teams/)

## 3. Vulnerability of the week: the management plane is the product

SonicWall SMA 1000 management API authentication bypass, CVE-2026-152654, CVSS 9.8, advisory published 17 December 2026. Suspected exploitation attempts were reported. Customer compromise was unconfirmed in the advisory.

The lesson is bigger than one vendor. Attackers love management paths because one bypass can give control of the device that protects everything else. Web console, management API, SSH, cloud portal and mobile app are not admin conveniences. They are security boundaries.

Ask these questions for every connected product you ship or operate:

- Can the management interface be reached from the internet, directly or through a cloud relay?
- Is management authentication as strong as user authentication, including rate limiting, session handling and recovery flows?
- Are management APIs tested for broken access control, not only for correct login?
- Can management access be restricted by network, identity and device, with logs that survive reboot?
- How fast can you force an upgrade or disable a management path across the installed base?

Immediate action: inventory edge appliances, upgrade affected firmware, keep management interfaces off the internet, review logs for unexpected admin activity, and rotate credentials where exposure is suspected.

[Vulnerability of the Week #1](/insights/vulnerability-of-the-week-management-interface/)

## 4. Exploited flaws are moving fast. Triage by exploitation, not only by score

On 16 December 2026, CISA added 22 vulnerabilities to its Known Exploited Vulnerabilities catalog in one day, based on evidence of active exploitation, including Cisco Secure Firewall ASA and FTD, Fortinet FortiWeb, SAP NetWeaver and Zyxel firewalls.

CVSS tells you severity in theory. Known exploitation tells you attackers already care. For edge products, that difference should change your service level.

A practical triage rule:

- Known exploited plus internet reachable management or VPN path: treat as emergency, patch or mitigate first, explain later.
- Known exploited plus internal only: urgent, with a dated plan and compensating controls.
- High CVSS, no exploitation evidence, not reachable: schedule by risk, but record why waiting is safe.

Check your edge estate against the catalog weekly. Firewalls and VPN gateways are product security scope, not background IT. If your product embeds third party components, this check belongs in vulnerability handling, with VEX statements where a component is present but not exploitable in your product.

## 5. One habit for this week: map every management path

Pick one connected product you ship or operate. Write down every management path into it: web console, API, SSH, cloud portal, mobile app, local service port, update mechanism.

For each path, record five things: who can reach it, how authentication works, what privilege it grants, what logs it creates, and how it is patched or disabled. Any path you cannot explain is a finding. Any path with no owner is a bigger finding.

Bring that one page map to your next product security review. It will start better conversations than another slide about dates.

## Learn free

Cyber Resilience Act for Product Teams, Applied Cybersecurity Fundamentals and TLS and Certificates Basics are open now, free and self paced, with completion certificates: /training/

Educational material only. Not legal advice. Sources checked 18 December 2026: SonicWall PSIRT SNWLID-2026-0024, CISA KEV alert 16 December 2026, CRA standards reporting December 2026, Regulation (EU) 2024/2847 dates.
