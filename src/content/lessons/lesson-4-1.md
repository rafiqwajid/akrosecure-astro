---
course: tls-certificates-basics
module: 4
moduleTitle: "Certificates in real life"
lesson: "4.1"
order: 10
title: "When expiry takes a service down"
description: "The Microsoft Teams outage of February 2020: one expired certificate, told simply — and the lesson for every website owner."
duration: "6:46"
videoId: "fN1Lnp3AIFM"
---

**What you will learn:** what happened when an expired authentication certificate disrupted Microsoft Teams on February 3, 2020 — and why expiry is a real operational risk, not a theoretical one.

In Module 2, expiry sounded tidy: a certificate has an end date, and
someone renews it before that date. In this lesson we see what
happens when renewal does not happen in time. Our example is a real
outage: Microsoft Teams, on Monday, February 3, 2020. An expired
authentication certificate prevented many people who needed to sign
in again from accessing the service. We will follow what happened,
how Microsoft recovered, and what it teaches every website owner.

First, a quick recap — with one precision. A certificate carries a
validity period. Software relying on it checks, among other things,
that the current time is inside that period, the name matches, and
the chain leads to a trusted anchor. After the end time, the
validity check fails. Expiration itself is simply that boundary
arriving; it does not by itself mean encryption broke or the
service was compromised. What turns a boundary into an incident
is insecure lifecycle management — a depended-on certificate not
replaced before its deadline — and the immediate cost is loss of
availability: the software can no longer verify the certificate
is currently valid for that identity, so it warns or refuses.
Expiry is a predictable deadline; managing it badly is the
failure.

Now the story. Microsoft Teams is a workplace service for chat,
meetings, and calls. On Monday, February 3, 2020, many people
opened Teams and could not get in; problems began around 13:00 UTC.
Microsoft later confirmed the cause: an authentication certificate
had expired. Authentication means proving who you are — signing
in. This was a certificate used in the sign-in process, not the
public TLS certificate a browser checks for a website, although
the validity principle is the same. When it expired, fresh sign-in
checks could no longer succeed.

Notice what Microsoft's reports do and do not say. They identify
expiry — not an attack — as the cause. That distinction matters,
and it is worth stating precisely. Expiration is a validity
boundary, not evidence of compromise, and not broken encryption.
The security failure here was lifecycle management: a
depended-on certificate reached its deadline without a
replacement deployed. The visible cost was loss of availability.
Two further costs are worth naming, because they are why expiry
handling is a security discipline and not just housekeeping.
First, outage pressure invites unsafe exception handling —
users and even staff clicking past warnings to get work done,
which can mask a genuine substitution. Second, every day a
stale certificate remains relied on is a day its identity claim
goes unchecked: if a key had been compromised, expiry is the
backstop that ends the exposure, and bypassing it extends the
window an attacker could exploit. Impact also
varied: people could not connect if their authentication token —
their existing sign-in proof — had expired and they needed to sign
in again. People with still-valid sessions were not all affected
in the same way.

Microsoft's timeline, published after the incident, shows how the
day unfolded. Times are in UTC, the shared clock for global
incidents. At 13:44 UTC, alerts notified engineers something was
wrong. Twelve minutes later, at 13:56 UTC, they had diagnosed the
expired authentication certificate. Diagnosis was fast. Recovery
took longer: a replacement had to be deployed across the service,
and components had to pick it up before fresh sign-ins succeeded.

At 15:40 UTC, Microsoft deployed the new certificate. By around
16:20 UTC, most users were believed restored, though a surge of
reconnections had to be managed. Components were selectively
restarted to pick up the new certificate, and remaining traffic
was moved to other infrastructure. Microsoft reported the service
largely restored at 20:06 UTC and closed the incident at 20:30
UTC. The main impact lasted a few hours, with residual effects
for some users later that day.

What did users lose? Microsoft said the issue could affect anyone
attempting to access Teams, including chats, team and channel
access, calendar access, and calls, with related effects on chat
history visibility. Residual impact was reported in North America
and North Europe. An expired certificate sat on a shared sign-in
path; when it lapsed, fresh access failed, with exact impact
depending on session state and region.

Now bring this home — carefully, because the failure surface
differs. Your website's public TLS certificate is a different
dependency, but the validity principle is the same. If it expires,
clients that validate it warn or refuse. A browser user may see
the Module 3 warning; an app or automated client often simply
fails. Never ignore a certificate warning without understanding
and verifying its cause — and never tell visitors to click
through one because the site is yours: ownership is not
verification. One missed deadline can close your front
door to new visitors and automated connections at once.

So what is the lesson? First, expiry is a known deadline, not a
surprise — and it disrupted a major workplace service. Second,
scale makes lifecycle control harder: more services mean more
certificates, owners, and dependencies to inventory, including
authentication certificates and intermediates. Third, Microsoft's
response pointed at the fix: automated rotation where possible,
scheduled renewals where not. Pair that with monitoring of
certificates actually in use. Renewal must be a managed process,
not a memory. Next, we look at how that automation works.

## Notice this (1 minute)

Think of one service you rely on — email, a booking system, your
website. If a certificate it depends on expired tonight, who would
notice first, and how: a user, a warning, or a monitoring alert
sent well before the deadline? Lessons 4.2 and 4.3 turn that into
a checklist. The Module 4 exercise comes after Lesson 4.3.

## Check your understanding

**1. What caused the Microsoft Teams outage on February 3, 2020?**
<details>
<summary>Answer</summary>

an authentication certificate used in sign-in had expired,
so fresh sign-in checks could not succeed. People whose sign-in
proof had expired and who needed to sign in again could not access
the service until Microsoft deployed a replacement. The expiry was
an operational failure, not evidence of attack or compromise.

</details>

**2. Microsoft diagnosed the cause in twelve minutes, yet the
incident ran for hours. Why?**
<details>
<summary>Answer</summary>

knowing the cause is not the fix. A replacement had to be
deployed across the service, components restarted to pick it up,
and reconnections managed. Most users were restored by around
16:20 UTC; the service was largely restored at 20:06 UTC and the
incident closed at 20:30 UTC.

</details>

**3. Your website's certificate expires overnight. What happens,
and how does it differ from Teams?**
<details>
<summary>Answer</summary>

validating clients warn or refuse because the validity
check fails — a browser warning for people, outright failure for
many apps and automated clients. Teams differed: an expired
authentication certificate broke fresh sign-ins rather than
producing a browser warning. The principle is the same: software
could no longer verify a currently valid certificate.

---

</details>
