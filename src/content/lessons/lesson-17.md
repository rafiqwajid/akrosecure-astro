---
course: applied-cybersecurity-fundamentals
module: 5
moduleTitle: "Running Security in a Real Organization"
lesson: "17"
order: 17
title: "Know What You Have"
description: "Build a living Alderpeak inventory of systems, software, identities, suppliers, dependencies, data, and reachable surface, with owners and lifecycle states."
duration: "5:18"
videoId: "yVPTOQ8Y0kU"
---

**What you will learn:** Build a living Alderpeak inventory of systems, software, identities, suppliers, dependencies, data, and reachable surface, with owners and lifecycle states.

<span id="hook-the-server-nobody-owned"></span>

## Hook: The server nobody owned

Imagine Alderpeak discovers an internet-reachable test server during a customer review. It holds copied support records, runs old software, and belongs to a project that ended long ago. Nobody can say who approved it, who patches it, or whether it should still exist.

Nothing about that server is exotic. The failure is earlier and quieter: Alderpeak did not know what it had. Inventory sounds administrative until an unknown system becomes the reachable path, the unpatched weakness, or the forgotten copy of customer data. Knowing what you have is therefore a security control, not paperwork before the real work.

<span id="inventory-is-wider-than-devices"></span>

## Inventory is wider than devices

Start with systems and software: servers, laptops, cloud services, applications, connected equipment, and the versions that determine whether support and fixes still exist. Add reachable surface, meaning every place an outsider, customer, supplier, or less-trusted network can connect, sign in, upload, or send requests.

Then add identities. Employee accounts matter, but so do supplier accounts, service accounts that let software act, privileged accounts, shared mailboxes, and credentials embedded in integrations. An inventory of machines that omits the accounts able to command them misses much of the risk.

Add suppliers and dependencies: who provides cloud hosting, identity, updates, components, support access, and communications, and what stops working if each one fails or is compromised. Finally add data and its copies: what personal, customer, financial, and design information exists, where copies live, why they are kept, and when they are deleted. Encryption can protect a defined copy or path, but only for copies Alderpeak knows about.

<span id="every-item-needs-an-owner-and-a-state"></span>

## Every item needs an owner and a state

A useful record answers practical questions. What is it, what business purpose does it serve, who owns it, who operates it, how reachable is it, what data and identities touch it, what does it depend on, and what depends on it? Is it supported, patched, monitored, backed up, and still needed?

Lifecycle state matters as much as existence. Planned, active, being replaced, unsupported, and retired systems need different decisions. A retired service that still answers connections is not retired in any sense an attacker respects. Ownership must be a named role able to accept risk, approve change, and answer during an incident, not a team name nobody checks.

People, process, and technology meet here. Technology discovers devices, cloud resources, accounts, and connections. Process reconciles what discovery finds against purchasing, projects, identity records, and supplier contracts. People decide whether an unknown item is approved, isolated, investigated, or removed. A discovery tool alone cannot make that judgement.

<span id="an-inventory-cannot-prove-completeness"></span>

## An inventory cannot prove completeness

Be honest about the limit: an inventory cannot prove that nothing is missing. Shadow services, personal accounts used for work, forgotten test systems, supplier-side copies, and undocumented integrations may not appear in any single source. Treat absence from the list as uncertainty, not as proof of absence from reality.

Manage that uncertainty deliberately. Compare independent sources, such as network discovery, cloud accounts, identity records, finance and procurement, support tickets, and supplier lists. Investigate mismatches instead of averaging them away. Give unknown reachable items a temporary owner and a decision deadline, restrict them proportionately while they are understood, and record what evidence would close the question.

The inventory itself also needs protection. A detailed map of systems, owners, versions, and weaknesses is valuable to defenders and attackers alike. Limit who can read or change it, record changes, and avoid collecting sensitive detail that no decision requires. Accuracy, access control, and retention are part of the control.

<span id="alderpeak-find-the-blind-spots"></span>

## Alderpeak: Find the blind spots

Alderpeak's first move is not a new product. It assigns owners to the portal, dashboard, update service, finance system, supplier access paths, service accounts, and data copies, then reconciles discovery against contracts and identity records. Unknown reachable items get an owner, a restriction decision, and a review date.

The output is a living register that feeds every later decision: which identities to remove, which patches matter first, which logs to collect, and what must be restored. Update it when projects start, suppliers change, people leave, and systems retire. A current inventory does not make Alderpeak safe; it makes its risks visible enough to govern.

## Key takeaway

You cannot protect, patch, or retire what you do not know exists, and a list nobody maintains becomes a confident fiction.

## Key terms

- **Inventory:** a living record of systems, software, identities, suppliers, dependencies, and data, each with an owner and lifecycle state.
- **Reachable surface:** everything that can be reached from outside or from less-trusted areas, and therefore needs deliberate protection.
- **Lifecycle state:** where an item stands — planned, active, being retired, retired — so old items do not linger unowned.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, **Cybersecurity Framework (CSF) 2.0** (2024) — Govern, Identify, Protect, Detect, Respond, and Recover outcomes, including asset management, identity management, continuous monitoring, incident management, and recovery planning. Used at outcome level, not as a compliance claim.
- National Institute of Standards and Technology, **SP 800-53 Rev. 5, Security and Privacy Controls for Information Systems and Organizations** — component inventory, account management, least privilege, audit, configuration, contingency, and incident-response control concepts. Control names are reference anchors only.
- National Institute of Standards and Technology, **SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management** (2025) — authenticator, phishing-resistance, recovery, and session considerations at principle level.
- National Institute of Standards and Technology, **SP 800-40 Rev. 4, Guide to Enterprise Patch Management Planning: Preventive Maintenance for Technology** (2022) — patch identification, prioritization, installation, and verification as preventive maintenance.
- National Institute of Standards and Technology, **SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile** (2025) — current incident-response framing aligned to CSF 2.0; supersedes the Rev. 2 four-phase model.
- National Institute of Standards and Technology, **SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems** — contingency planning, backup, testing, and recovery concepts, adapted here for a fictional private organization without federal-duty claims.
- Center for Internet Security, **CIS Critical Security Controls v8.1** — inventory of enterprise and software assets, account and access management, secure configuration, vulnerability management, log management, data recovery, and incident-response safeguards at principle level.
- Cybersecurity and Infrastructure Security Agency, **phishing-resistant MFA and ransomware guidance** — plain-language support for stronger authentication, protected backups, tested restoration, and uncertain payment outcomes.

No reference is used to claim Alderpeak compliance, certification, legal duty, product effectiveness, or a guaranteed outcome.
