---
course: tls-certificates-basics
module: 4
moduleTitle: "Certificates in real life"
lesson: "4.3"
order: 12
title: "The website owner's checklist"
description: "Five questions to ask your host or IT provider about your certificates — and how to check your own expiry date."
duration: "5:44"
videoId: "u8Qb64FOx0c"
exerciseTitle: "TLS & Certificates Basics — Module 4 Exercise"
---

**What you will learn:** five questions to ask your host or IT provider about your certificates, how to check your own site's expiry date, and the simple record worth keeping.

You do not need to run a server to protect your website from an
expiry outage. You need good answers to five questions. We go
through them one at a time: what to ask, why it matters, and what
a reassuring answer sounds like. Then we check an expiry date
ourselves, two ways.

**Question 1: Who renews our certificates, and is renewal
automatic?** This is the Teams question. Listen for a named owner
— host, IT provider, specific team — and the word "automatic".
Clarify its scope: issuance only, or deployment everywhere
visitors connect, including a load balancer or content-delivery
service if used? If manual, ask who holds the reminder and what
happens in their absence. Reassuring: "Renewal and deployment are
automatic, and we are responsible." Worrying: "Someone usually
remembers."

**Question 2: How will we know before one expires — who receives
the alerts, by name?** Good setups
periodically check the certificate actually being served and alert
early enough to fix a failed renewal. Ask who receives alerts,
whether they go to a shared team address with escalation, and
whether delivery has been tested. Remember Lesson 4.2: an alert
for someone who left, or monitoring a file while visitors get an
older certificate, protects no one. A reassuring answer names the
live check, lead time, and recipients — a primary owner and a
backup, so one absence does not silence the alert.

**Question 3: Which addresses does our certificate cover?** Its
names — Subject Alternative Names, or SANs — list the hostnames it
is valid for: with www and without, plus subdomains like shop dot
yoursite dot com. A wildcard, star dot yoursite dot com, covers
exactly one subdomain level — not the bare address or deeper
addresses. Every hostname visitors use must match a name on the
certificate, or it shows a Module 3 name-mismatch warning. Ask for
the list and check it against addresses you advertise.

**Question 4: What happens if renewal fails — who acts, and how
quickly?** Automation fails
sometimes: a DNS change breaks the control check, a credential
expires, or a certificate is issued but not deployed. Ask who is
alerted, how quickly they should respond for a site of your
importance, and the fallback to obtain, deploy, and verify a
certificate if automation breaks. Ask the harder version too:
if a private key were compromised tonight, who revokes the
certificate, and how fast can a replacement on a new key be
served? Reassuring: a named team, a proportionate response expectation, and a fallback considered in
advance — including deployment access, not only requesting.

**Question 5: Can you show me the current expiry date and the
renewal history?** This turns promises into evidence. The live
date should leave comfortable time for the certificate's lifetime,
and history should show renewals cycle after cycle. History alone
is not proof: the certificate visitors receive today counts. If a
provider can show both quickly, that is healthy. If nobody can
find the live date, you have learned something important.

You can also check yourself. Open your site, click the icon at the
left end of the address bar, and follow the connection details to
the certificate — the Module 2 path. Find "Valid until" or
"Expires". That is the hard deadline; renewal and deployment
should finish well before it, on Lesson 4.2's schedule. Check both
www and non-www: separate hostnames, even if one certificate
covers both.

For a second opinion, a free online checker examines your site
from outside. It does not copy one browser exactly; it makes its
own test connections, including simulated clients, and reports a
snapshot from assessment time: expiry date, issuer, chain, and
configuration findings, summarized in a letter grade. Read the
findings, not just the grade: the grade is a shorthand whose
thresholds change as guidance evolves, while each finding tells
you something specific to fix or confirm. In the exercise you will run one yourself. It does not
change your configuration, though you must give it the hostname
and results may be cached or public unless you choose otherwise.

Finally, keep a simple record: domain, issuer, expiry date, and
owner — with a backup owner, the alert route, and evidence that
each renewed certificate is actually being served. Four lines suit a small site; many services need a fuller
inventory — names covered, renewal method, serving location.
Update it at each renewal and after any provider change; twice
yearly could miss a whole short cycle. Checked live, it turns
"someone usually remembers" into "we can show it is handled". In
Module 5, we look at what the padlock still cannot tell you.

## Try it now (3 minutes)

Open your website — or any site you help run. Click the icon at
the left end of the address bar, open the connection details, and
find the expiry date. Write it down with the issuer's name: your
record's first two lines. The exercise after this lesson adds the
checker and renewal date.

*Exact labels vary by browser: Chrome and Edge show the certificate
through the site-information panel; Firefox through the padlock
panel and "More information", then "View Certificate". The expiry
field is labelled "Valid until" or similar.*

## Check your understanding

**1. Your host says, "Renewal is automatic." Which two follow-up
questions from this lesson still matter most, and why?**
<details>
<summary>Answer</summary>

Question 2 — how will we know, and who receives alerts —
because automation can fail quietly and monitoring must check the
live certificate. And Question 4 — what if renewal fails —
because you need an accountable person, a proportionate response,
and a fallback that deploys and verifies the replacement.

</details>

**2. Your certificate covers www.shop.example but not
shop.example. What do visitors to shop.example see?**
<details>
<summary>Answer</summary>

a name-mismatch warning — the certificate's names do not
include that hostname (Module 3). A one-level wildcard would not
cover the bare address either. Coverage must match every hostname
visitors use (Question 3).

</details>

**3. What belongs in your own certificate record?**
<details>
<summary>Answer</summary>

domain, issuer, expiry date, and owner — with a backup
owner, the alert route, and evidence that each renewed
certificate is actually being served. Update it at each
renewal and after provider changes, check it against the live
certificate, and keep a fuller inventory if you run many services.

---

</details>

<div class="exercise-box">

## TLS & Certificates Basics — Module 4 Exercise

Module 4: Certificates in real life · Exercise: Check a certificate's expiry with an online checker

**Time needed:** about 5–10 minutes.
**You need:** a web browser. Nothing to install, no account.

**What you will do:** use the Qualys SSL Labs SSL Server Test to
examine a website's HTTPS setup from outside, find its expiry
date, and record the renewal deadline. This is Question 5 from
Lesson 4.3, done with your own hands.

---

## Before you start: safety and courtesy

Read this first — it takes twenty seconds and it matters.

- **Test only sites you own, or well-known public sites** (for
  example, example.com). Do not enter a small organization's site,
  an employer's internal address, or an address given in
  confidence.
- **The test does not change the site, but it does contact it.**
  You send the hostname to Qualys to run the test. The checker
  connects repeatedly, including test handshakes with simulated
  clients; it does not copy one browser visit exactly. It does not
  log in or modify configuration, though its connections may
  appear in the site's logs.
- **Results may be visible and cached.** Recent results appear on
  public boards unless you tick "Do not show the results on the
  boards", and a report may come from a cached assessment (note
  its "Assessed on" date; "Clear cache" runs a fresh test). Tick
  the box for your own site.
- Only **public internet** sites can be tested. Intranet addresses
  will not work, as expected.

## Steps

1. Go to **https://www.ssllabs.com/ssltest/** — a free service
   that performs a deep analysis of any SSL web server on the
   public Internet. (SSL is the older name for what is now TLS;
   the checker keeps the historic name.)

2. In **Hostname**, type the address only — for example
   `example.com` — without `https://` or a page path. Tick **"Do
   not show the results on the boards"** for your own site, then
   submit.

3. Wait a minute or two for the assessment. If a report appears
   instantly with an earlier "Assessed on" date, it is cached:
   note the date or use "Clear cache". Treat each report as a
   snapshot from its assessment time.

4. Read the **Summary** — findings first, grade second. The report
   lists individual findings: certificate dates, names, and chain
   state; protocol and key-exchange observations; and warnings.
   Each finding tells you something specific to fix or confirm,
   and the findings are what you will record in the next steps.
   The **Overall Rating** (A+ to F) summarizes them, but its
   thresholds and caps change as grading guidance evolves — for
   example, current rules cap the grade for missing TLS 1.3 or
   HSTS, or for an incomplete chain — so read the report's stated
   reasons rather than memorizing cut-offs. **T** (not trusted)
   and **M** (name mismatch) are special trust outcomes, not
   scores. The grade describes configuration at assessment time —
   not whether an operator is trustworthy. Certificate details
   are the goal here.

5. In **Certificate** ("Server Key and Certificate"), record:
   - **Valid until** — the hard deadline. Renewal, deployment,
     and verification must finish well before it.
   - **Issuer** — the CA that issued it.
   - **Names covered** — the alternative names (SANs) browsers
     match your hostname against. A wildcard covers one subdomain
     level only, not the bare address or deeper names.
   - **Chain** entries (#2, #3, …) with their own dates, plus any
     "Chain issues" warning.

6. Compare in your browser (address-bar icon → connection details
   → certificate). For the same hostname, endpoint, and moment,
   dates should match. If they differ, check the assessed date,
   caching, and whether a content-delivery service or different
   endpoint answered each view. The difference is a finding.

7. For your own site, test the other address form (with or
   without `www`). The hostnames may share a certificate, use
   different ones, or only one may be covered (Lesson 4.3,
   Question 3).

## What to observe

- **Remaining time against the renewal schedule.** On a 90-day
  certificate renewed around day 60, "30 days left" is the normal
  renewal point, not a margin; "6 days left" is already late and
  urgent, though recovery may be possible. Ask when renewal
  should have happened, what alert should have fired, and who
  owns the fix.
- **Issuer and names.** The issuer shows whose process your
  provider uses; the SAN list shows actual coverage. Check bare
  and www forms against what you advertise.
- **Findings before the grade.** Read the warnings and capping
  reasons: a B for an incomplete chain differs from an F for a
  serious weakness, and T/M points to trust or naming. The
  findings explain; the grade only summarizes, and its
  thresholds change over time. You need not fix these.
- **Chain responsibility.** The CA issues intermediates, but the
  operator, through host or automation, must serve the correct
  complete chain. A valid site certificate with a missing or
  expired intermediate can still fail for some clients.

## Expected observations

- A well-configured site shows few or no warnings and a complete
  chain; its letter grade follows from those findings under
  whatever thresholds apply at assessment time. Read the
  report's warnings and reasons, since configurations and
  grading rules change — the findings, not the grade, are the
  durable lesson.
- A Let's Encrypt default site shows "Valid until" within about
  90 days and a Let's Encrypt issuer. Lifetimes will shorten, so
  judge remaining time against the renewal schedule, not a fixed
  90-day rule.
- example.com typically shows a trusted certificate and complete
  chain when tested — an observation for that moment, not a
  guarantee.
- Browser and checker dates agree for the same hostname and
  endpoint at the same time; disagreement prompts date, cache,
  and endpoint checks.

## Finish: start your record

| Domain | Issuer | Expiry date (Valid until) | Primary owner | Backup owner |
|---|---|---|---|---|
| *(address tested)* | *(from report)* | *(from report)* | *(who renews it — "unknown, to ask" is honest)* | *(who acts if the owner is away)* |

If either owner is "unknown" for your site, you have your first host
question. Keep the report link and its assessed date with your
record, so later checks can be compared like for like. Note two
dates: the "Valid until" deadline and the earlier renewal target
(around day 60 for a 90-day Let's Encrypt certificate) by which
deployment and live verification should be done. Beyond a small site, extend the record into an inventory:
names, renewal method, serving location, alert recipient, and
the evidence that each renewal was actually served.

## If something does not work

- **"Unable to resolve domain name":** check spelling; internal
  addresses cannot be tested publicly.
- **Old "Assessed on" date:** use "Clear cache" and compare dates
  before concluding views disagree.
- **T or M:** T = not trusted (expired, self-signed, or untrusted
  issuer); M = names do not match the hostname tested. Report
  either to the owner with the report link and assessed date.

---

</div>
