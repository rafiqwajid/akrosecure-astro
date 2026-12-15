---
course: applied-cybersecurity-fundamentals
module: 6
moduleTitle: "Security as a Business Decision"
lesson: "23"
order: 23
title: "Mitigate, Accept, Avoid or Transfer"
description: "Choose and document a risk treatment for Alderpeak, including authorized acceptance and the limits of transfer."
duration: "5:37"
videoId: "fvkx0rjP-Cg"
---

**What you will learn:** Choose and document a risk treatment for Alderpeak, including authorized acceptance and the limits of transfer.

<span id="hook-the-exception-nobody-signed"></span>

## Hook: The exception nobody signed

Alderpeak has an older internal system that supports a useful process but cannot use the same strong authentication as newer services. Replacing it this year would delay a customer commitment. Restricting it further would slow the team that depends on it. Leaving it as it is would keep a known weakness in place. The dangerous option is not any one of those choices. It is drifting into one of them without an owner, a reason, or a date to revisit.

Risk treatment turns that drift into a decision. The main options are to mitigate, accept, avoid, share, or transfer risk, often in combination. Each changes a different part of the problem, and each leaves something behind.

<span id="mitigate-reduce-likelihood-reach-or-consequence"></span>

## Mitigate: Reduce likelihood, reach, or consequence

Mitigation applies controls that make the harmful event less likely, less reachable, or less damaging. For the older system, Alderpeak might restrict which network paths can reach it, limit accounts and permissions, increase logging and alert ownership, protect its data copies, and prepare a tested fallback. Those steps reduce exposure; they do not make the weak authentication strong, and the residual risk must still be stated.

Mitigation should be judged by evidence, not intention. A boundary that still allows broad supplier access, or logging nobody reviews, changes the diagram more than the risk. Compensating controls need the same owner, testing, and expiry discipline as any other control, especially when they justify delaying a permanent fix.

<span id="avoid-change-or-stop-the-activity"></span>

## Avoid: Change or stop the activity

Avoidance removes the risk by not doing, or no longer doing, the activity that creates it. Alderpeak could retire the older system, move the process to a supported service, stop collecting a data type, or refuse a supplier integration that requires excessive access. Avoidance can be the strongest treatment, but it has business cost and may create new risk during migration, data conversion, or workarounds.

Avoidance is especially important when residual consequence exceeds tolerance or duties leave no room for acceptance. The decision should compare the risk avoided with the operational, safety, customer, and transition consequences of stopping. “We avoided the cyber risk by creating an unsafe manual process” is not a victory.

<span id="share-and-transfer-move-part-of-the-consequence"></span>

## Share and transfer: Move part of the consequence

Sharing and transferring allocate part of the risk or its financial consequence to another party, through contracts, supplier responsibilities, or insurance. A supplier may operate a service and accept defined duties, but Alderpeak still owns its decision to trust that supplier, the access it grants, and the customer relationship affected by failure. Contract language does not operate controls by itself; evidence, monitoring, exit planning, and enforcement still matter.

Cyber insurance can transfer some defined financial costs, subject to policy terms, exclusions, limits, conditions, and claim decisions. It does not prevent an incident, restore operations by itself, repair customer trust, or transfer accountability to the insurer. Coverage may depend on controls Alderpeak claimed to operate, so inaccurate applications or neglected conditions can weaken the very transfer leadership relied on. Insurance is therefore a financial backstop beside mitigation and recovery, never a substitute for them. This lesson is not insurance advice; real coverage requires qualified review of the actual policy.

<span id="accept-bear-the-residual-risk-deliberately"></span>

## Accept: Bear the residual risk deliberately

Acceptance means an authorized owner decides that the remaining risk, after mitigation, sharing, or transfer, is within tolerance for a defined period. Valid acceptance names the scenario, affected service and data, controls relied on, consequence still possible, business reason, owner with authority to bear that consequence, review date, and triggers that reopen the decision early. Triggers might include new exploitation, broader reach, a supplier change, an incident, or the permanent fix slipping.

Acceptance is not a signature that makes risk disappear, and it is not valid merely because a deadline passed. A junior team cannot accept enterprise consequence it has no authority to bear. Acceptance also expires. Renewal requires fresh evidence, not copying last year's form while the system, threat, and business have changed.

<span id="alderpeak-document-one-accepted-risk"></span>

## Alderpeak: Document one accepted risk

Alderpeak mitigates the older system with restricted reach, narrower accounts, owned alerts, and protected copies. It transfers only defined financial exposure where coverage is confirmed, while keeping accountability. An executive owner accepts the residual risk until the replacement milestone, with monthly evidence checks in the scenario and immediate review if reach expands or exploitation is observed. The record states what would cause Alderpeak to avoid the activity by retiring the system early.

That document does not make the decision comfortable. It makes it governable. Anyone reviewing later can see what was known, what was chosen, who had authority, what evidence was expected, and when the decision had to be made again.

## Key takeaway

Every risk gets a deliberate treatment, an accountable owner, and a review point; silence is not acceptance.

## Key terms

- **Mitigate:** reduce likelihood or impact with controls.
- **Accept:** knowingly keep a risk, with an authorized owner, expiry, and triggers for review.
- **Avoid:** stop or change the activity that creates the risk.
- **Transfer:** shift defined financial consequences, for example through insurance. Transfer does not transfer accountability or prevent the event.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- National Institute of Standards and Technology, *The NIST Cybersecurity Framework (CSF) 2.0*, NIST CSWP 29, 2024 — Govern function, risk appetite and tolerance statements, leadership accountability, oversight, and supply-chain risk at outcome level.
- National Institute of Standards and Technology, *Managing Information Security Risk*, NIST SP 800-39, 2011 — framing, assessing, responding, and monitoring risk; tolerance, investment, accept/avoid/mitigate/share/transfer responses. Older guidance; used for decision structure, not current control detail.
- National Institute of Standards and Technology, *Guide for Conducting Risk Assessments*, NIST SP 800-30 Rev. 1, 2012 — threat, vulnerability, likelihood, impact, uncertainty, and risk determination at principle level.
- National Institute of Standards and Technology, *Measurement Guide for Information Security*, NIST SP 800-55 Volumes 1–2, December 2024 — identifying and selecting measures and developing a measurement programme; implementation, effectiveness, efficiency, and impact measure types.
- National Institute of Standards and Technology, *Security and Privacy Controls for Information Systems and Organizations*, NIST SP 800-53 Rev. 5, 2020, including updates — control purpose and evidence context only; no control-catalogue mapping is taught.
- Cybersecurity and Infrastructure Security Agency, Cybersecurity Performance Goals and incident-response guidance — prioritized practices and recovery readiness at principle level. No insurance coverage conclusion is drawn from CISA guidance.

No reference is used to invent Alderpeak statistics, costs, savings, scores, legal deadlines, insurance coverage, or guaranteed outcomes. Frameworks are mapped at decision level only and do not imply that every duty applies to every organization.
