---
course: applied-cybersecurity-fundamentals
module: 2
moduleTitle: "Threats, Vulnerabilities and Risk"
lesson: "8"
order: 8
title: "Same Vulnerability, Different Risk"
description: "Explain why identical vulnerabilities can require different urgency."
duration: "5:56"
videoId: "oz7MjnQgmts"
exerciseTitle: "Module 2 exercise: Compare two vulnerabilities, justify the priority"
---

**What you will learn:** Explain why identical vulnerabilities can require different urgency.

<span id="opening-the-same-flaw-twice"></span>

## Opening: the same flaw, twice

Imagine two systems with exactly the same software flaw. One needs urgent action today. The other can wait for its normal maintenance window. How can both decisions be correct?

The answer is the difference between a vulnerability and a risk. A vulnerability is a weakness that could be exploited. Risk is what that weakness could mean in a particular situation, for a particular organization, at a particular time. The flaw may be identical. The situation around it is not.

<span id="meet-the-two-systems"></span>

## Meet the two systems

Consider Alderpeak Industrial Systems, the fictional company we follow in this course. Alderpeak has just learned that a software component it uses contains a serious flaw. If exploited, the flaw could let an attacker run unauthorized commands on the affected system. That is the vulnerability. Now look at where that component is running.

The first copy supports Alderpeak's customer dashboard sign-in service. Customers reach it over the internet. It handles customer account information, and it runs with broad permission to reach other internal services. There is no extra gate in front of it, and the team has not yet confirmed whether its activity logs would show an attack quickly.

The second copy runs in an internal training environment. It is not reachable from the internet. Only a small group of staff can reach it, it contains invented training data, and it runs with limited permission. Its activity is logged and reviewed, and a patch, meaning a vendor update that fixes the flaw, is already scheduled for the next maintenance window.

Same flaw. Very different risk.

<span id="four-questions-that-change-urgency"></span>

## Four questions that change urgency

When you prioritize a vulnerability, ask four questions.

First, exposure: who can reach the weakness, and how easily? Exposure means how accessible the vulnerable system is to a possible attacker. An internet-facing sign-in service can be probed by strangers at any hour. An isolated training system first requires an attacker to get inside the network and then reach that specific environment. That does not make the training system safe. It makes the path longer and the opportunity smaller.

Second, consequence: what happens if exploitation succeeds? On the dashboard service, an attacker might reach customer information, disrupt customer access, and use the service's broad permission as a stepping stone to other systems. In the training environment, the immediate loss is smaller: invented data, a rebuildable system, and a contained disruption. Consequence is about business harm, not only technical damage.

Third, compensating controls: what other safeguards already reduce the risk while the flaw remains? A compensating control is a safeguard that reduces risk when the main fix is not yet in place. Examples include restricting who can reach the system, reducing its permissions, adding an approval step, or watching its logs closely. These controls can buy time, but they do not remove the vulnerability. If the control fails, is bypassed, or was never tested, the original weakness is still there.

Fourth, evidence: what do we actually know? Is exploitation merely possible, or is there credible evidence that attackers are using this flaw now? Are our logs complete enough to tell whether someone already tried? Evidence can raise urgency quickly. Missing evidence is not the same as safety, especially when logging is weak.

<span id="severity-scores-are-an-input-not-the-decision"></span>

## Severity scores are an input, not the decision

You may see a severity score attached to a vulnerability. Used properly, a score helps teams compare technical characteristics, such as how the flaw is reached and what it could affect. But a score cannot know your exposure, your customers, your permissions, or your compensating controls. Treat the score as one input to the decision, not as the decision itself. Two systems can carry the same score and still deserve different deadlines.

This also means a lower-scored flaw on an exposed, critical service can sometimes deserve attention before a higher-scored flaw on an isolated test system. That is not ignoring severity. It is placing severity in context.

<span id="the-decision-and-what-happens-next"></span>

## The decision, and what happens next

For Alderpeak, the dashboard sign-in service comes first. The team should patch it urgently if a fix is available. If patching must wait, they should reduce exposure and permission immediately, watch the service closely, and set a short, owned deadline for the fix. They should also check the logs for signs that the flaw was already used, because fixing the door does not tell you whether anyone came through it.

The training environment still gets patched, on its scheduled window, with its restrictions kept in place until then. Lower urgency is not no urgency. The decision, the reasons, and the review date should be written down, so the choice can be revisited if exposure, evidence, or business use changes.

That is the habit this lesson is building. Do not ask only, “How bad is the flaw?” Ask, “Who can reach it, what could happen, what already protects us, and what evidence do we have?” Same vulnerability. Different risk. Different urgency.

## Key takeaway

A vulnerability describes a weakness; risk depends on exposure, consequence, existing controls, and evidence. Prioritize the situation, not only the flaw.

## Key terms

- **Same flaw, different risk:** identical vulnerabilities can need different urgency because reach, data, permissions, controls, and evidence differ between systems.
- **Compensating restriction:** a temporary limit kept in place — such as restricted access or extra monitoring — while a fix waits for its maintenance window.
- **Review trigger:** a named change or new piece of evidence that would reopen a decision before its scheduled review date.

## References and further reading

Checked 14 December 2026. These sources support the lesson's definitions and bounds; naming a framework does not claim Alderpeak — or any organization — complies with it.

- NIST SP 800-30 Rev. 1, *Guide for Conducting Risk Assessments* — threat source/event, vulnerability, likelihood, impact, and risk as function of impact and likelihood. Authoritative definitions behind Lessons 6–7 plain-language wording.
- FIRST, CVSS v4.0 User Guide — https://www.first.org/cvss/user-guide.html — CVSS Base score measures severity, not risk, and should not be used alone to assess risk; Threat and Environmental metrics supplement Base.

<div class="exercise-box">

## Module 2 exercise: Compare two vulnerabilities, justify the priority

Written scenario exercise using only fictional Alderpeak information. Do not use or upload information about your real organization.

Use only fictional Alderpeak information. Do not use or upload information about your real organization.

Alderpeak can patch one system today; the other waits until the next maintenance window with restrictions kept in place.

- **System A:** Customer dashboard sign-in. Internet-facing, customer account information, broad permission to reach internal services, no extra gate, log review unconfirmed. Same serious component flaw as System B.
- **System B:** Internal training system. Not internet-facing, small staff group, invented data, limited permission, logs reviewed, patch already scheduled. Same flaw.

1. Classify each fact: asset, threat, vulnerability, exposure, event/incident status, evidence gap.
2. Assess likelihood (attempt, then success given controls), impact (people, processes, obligations), and uncertainty separately. Use qualitative words with defined meaning; do not invent scores or percentages.
3. Choose which system is treated first and write a justified priority decision of about 150–200 words.
4. For the system that waits, state restrictions, monitoring, owner, deadline/review date, and two triggers that would change the decision.
5. State what evidence you would gather first about prior probing or use, and what that evidence could and could not prove.

Expected output: classification table, three-part assessment, priority decision, waiting-system plan with triggers. Reasoning is assessed, not a single correct wording.

<details>
<summary>Reveal model reasoning</summary>

Treat System A first: highest exposure, highest consequence (customer data/access, stepping-stone permission), weakest confirmed controls, incomplete evidence. System B waits on scheduled patch with restrictions held; lower urgency is not no urgency. Reject: severity score alone decides; ease of patching decides; quiet/unconfirmed logs prove no attack; training needs no patch; either system called an incident without evidence of adverse event. Strong answers separate attempt from success, name harmed parties, record assumptions, and set owned review triggers.

</details>

</div>

After the exercise, try the Module 2 practice questions below. Select an answer, then press Check. There is no pass threshold, and practice scores do not affect your certificate of completion.
