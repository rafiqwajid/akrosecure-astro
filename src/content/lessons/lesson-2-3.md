---
course: tls-certificates-basics
module: 2
moduleTitle: "What a certificate is"
lesson: "2.3"
order: 6
title: "Expiry"
description: "Why certificates have end dates, why short lifetimes are a safety feature, and what happens when one runs out."
duration: "7:08"
videoId: "GpCTPYcZcJ8"
exerciseTitle: "TLS & Certificates Basics — Module 2 Exercise"
---

**What you will learn:** why certificates have end dates, how long they last today, and what happens when one expires — including how shorter lifetimes reduce exposure rather than merely adding inconvenience.

Every ID card expires, and a certificate is no different.
Ours is valid from 12 January 2026 to 28 July 2026, and
after that date your browser will refuse it. Why build in
an end date? A permanent certificate would be more
convenient — and would leave risks in place longer. This
lesson explains why expiry exists, how long certificates
last, and what you see when one runs out.

**Reason one: expiry limits the exposure window.** Suppose
the private key from Lesson 2.1 leaks — copied by an
attacker, or left on a retired server. The holder still
needs a way to divert your connection to use it, but with
that position they can impersonate the site while the
certificate remains valid and unrevoked. Revocation lets a
CA withdraw a certificate early, yet status checking can
be delayed or missed, so expiry is the backstop: after the
end date, browsers refuse the certificate regardless. One
related protection deserves precision. Modern TLS can
derive each connection's keys from a fresh, temporary key
exchange — ephemeral key exchange — so a stolen long-term
key cannot by itself decrypt recorded past sessions. That
property is called forward secrecy, and it belongs to the
ephemeral modes: the normal TLS 1.3 handshake uses them,
but not every TLS 1.3 mode guarantees it. A resumed
connection that relies on a pre-shared key alone, without
a fresh exchange, and the optional 0-RTT "early data" sent
before the handshake completes, do not carry the same
guarantee — early data can even be replayed, which is why
it is restricted to requests that are safe to repeat. So
the main risk from a leaked key is future impersonation,
with those two bounded exceptions. Shorter validity
shrinks that window, and the window for a mis-issued
certificate.

**Reason two: expiry forces fresh checks.** Control of an
address is not permanent. Domains are sold, companies
close, hosting moves. Domain validation proved control at
one moment, and the rules limit how long that evidence may
be reused: for domain validation, at most 200 days for
certificates issued from 15 March 2026, falling to 10 days
in 2029. Renewal therefore increasingly means proving
control again, rather than coasting on an old check. A
certificate issued to a previous owner cannot quietly live
on, vouching for an address that has changed hands.

**Reason three: expiry retires old practice.** Security
practice improves — stronger methods replace weaker ones,
and rules tighten. End dates ensure certificates issued
under older rules age out instead of lingering, and each
renewal must meet current requirements. It does not
guarantee an operator is secure; it bounds how long a
stale statement remains acceptable. An end date is not
bureaucracy; it stops yesterday's proof being trusted
forever.

So what happens at expiry? After the end date, the
certificate is outside its validity period, and browsers
refuse it: visitors get a full-page warning instead of the
website. The encryption has not suddenly weakened, and
expiry alone is not evidence of a hack. Usually someone
missed a renewal, or a renewed certificate was never
deployed; occasionally the visitor's own device clock is
wrong. From the browser's side, the identity statement is
no longer current, so it cannot accept it. Module 3
decodes these warnings; Module 4 tells the story of an
expiry that took a major service down.

How long do publicly trusted certificates last today?
From September 2020, the maximum was 398 days. For
certificates issued since 15 March 2026, it is 200 days,
stepping down to 100 days from 15 March 2027 and 47 days
from 15 March 2029 — the rules as of December 2026.
Shorter validity does not strengthen encryption. It
reduces the exposure window if a key is compromised, a
certificate is mis-issued, or its information goes stale,
and it makes manual renewal impractical, pushing operators
toward automated renewal with monitoring. Internal
certificates from a private CA follow the organization's
own policy, so an intranet certificate may differ.

Within that maximum, issuers choose their own lifetimes.
As of December 2026, Let's Encrypt's default is 90 days,
with renewal recommended at 60 days, leaving a margin to
fix problems. It has announced a 64-day default from
10 February 2027 and 45 days from 16 February 2028.
Automation lowers the risk of a missed renewal, but it is
not magic: DNS changes, account problems, or a server that
never reloads the new certificate can still break it. The
practical habit is automated renewal plus an alert well
before expiry. How that automation works is Module 4.

Renewal is simple to picture. Before the end date, the
site obtains a fresh certificate — the names it still
needs, new dates, control proved within the reuse limits
— and deploys it. Visitors notice nothing. One caution:
renewing with the same compromised key fixes nothing; a
suspected compromise needs a new key, revocation, and
investigation. The common failure is simpler: nobody
renews, the date passes, and the warning appears. So the
owner's checklist in Module 4 starts with: when does our
certificate expire, what renews it, and who is alerted if
renewal fails?

So expiry does three jobs: it limits the exposure window
if a key leaks or a certificate is mis-issued, it forces
control to be proved again, and it retires certificates
issued under old practice. Publicly trusted certificates
last months, not years — at most 200 days under today's
rules, 90 days by Let's Encrypt's current default — and
the schedule keeps shortening. That completes the card:
names, issuer, dates, and key. In Module 3 we follow the
browser's side: how it traces a certificate to a trusted
issuer, and what its warnings actually say.

## Notice this (1 minute)

Open the certificate viewer for a site you use often, using the
route from Lesson 2.1, and find the end date — the "Expires On" or
"Valid until" line. Work out roughly how many days remain. Then
ask the Module 4 question in advance: is this the kind of date
someone should be tracking by hand, or should a system be
renewing it automatically? The full Module 2 exercise comes next.

## Check your understanding

**1. A site's private key leaks, but its certificate expires in
three weeks. Why is the short remaining lifetime good news?**
<details>
<summary>Answer</summary>

impersonation also needs a position to divert
connections, and revocation may end it sooner — but expiry
is the firm backstop. After three weeks, browsers refuse
the certificate, so the leaked key loses its usefulness
for impersonation even if the compromise was never
noticed. Recorded past sessions are a separate question:
connections that used ephemeral key exchange stay
protected by forward secrecy; PSK-only resumption and
0-RTT early data do not carry that same guarantee.

</details>

**2. A domain is sold to a new owner. Why does expiry protect
visitors better than a permanent certificate would?**
<details>
<summary>Answer</summary>

the old certificate proved the previous owner's
control at one moment, and reuse of that evidence is
time-limited. When it expires, a fresh certificate
requires control to be proved again within the current
limits, so yesterday's proof cannot keep vouching for an
address that has changed hands.

</details>

**3. You open a familiar site and get a full-page warning saying
its certificate has expired. Has the site been hacked?**
<details>
<summary>Answer</summary>

not necessarily. Expiry means the certificate is
outside its validity period; it does not show the
encryption weakened or the site was hacked. The usual
causes are a missed renewal or a deployment failure, and
a wrong device clock can produce a similar warning.
Browsers still refuse the out-of-date statement. Module 3
explains what to do next.

---

</details>

<div class="exercise-box">

## TLS & Certificates Basics — Module 2 Exercise

Module 2: What a certificate is · Exercise: Read three real certificates

**Time needed:** about 5–10 minutes. **You need:** only your web
browser — Chrome, Edge, or Firefox. Nothing to install, no accounts,
no passwords.

In Lessons 2.1 to 2.3 you learned that a certificate binds
the names it covers to a public key, names its issuer, and
is valid between two dates. In this exercise you will open
the certificate viewer for three real websites and record
the issuer, expiry date, and covered names for each. You
are reading what the certificate states — not grading how
honest or secure a site is.

---

## Before you start — safety notes

- This exercise only *looks* at certificates. Viewing a certificate
  changes nothing on the website or your computer.
- Use ordinary, well-known websites you would visit anyway. Do not
  go looking for suspicious sites for this exercise.
- If a site shows a full-page security warning instead of
  loading, stop: do not click through it for this exercise.
  A warning means a check failed; it does not by itself say
  whether the cause is an attack, a site misconfiguration,
  or your device clock. Note the site name, close the tab,
  and choose a different site. Module 3 teaches how to
  judge warnings properly.
- You will not be asked to sign in anywhere. If a site asks for a
  password, you do not need to enter it — the certificate viewer
  works from any page of the site, signed in or not.

## Choose your three sites

1. **example.com** — the practice site from Lesson 1.1.
2. **A large, familiar site** — for example your bank's public home
   page, a news site, or your employer's website. (Public home page
   only; no need to sign in.)
3. **A site you use every week** — work, school, shopping, or a
   local service.

## What to do for each site

Visit the site, then open its certificate viewer using the steps for
your browser below. For each site, record:

- the **site address** you visited;
- the **issuer** — who issued the certificate ("Issued by" in Chrome
  and Edge; "Issuer" in Firefox);
- the **expiry date** — when the certificate stops being valid
  ("Expires On" under Validity Period in Chrome and Edge; the end of
  the validity period in Firefox);
- the **names covered** — the list of addresses the
  certificate is valid for. In Chrome and Edge this list is
  in the Details view (look for "Subject Alternative
  Name"); in Firefox it is shown as the Subject Alt Name
  list. Note whether the address you typed matches the
  list — exactly, or through a star name covering one
  level (Lesson 2.1).

A simple table is enough:

| Site | Issuer | Expiry date | Address I typed matches the list? |
|---|---|---|---|
| example.com | | | |
| | | | |
| | | | |

### Chrome

1. Click the icon at the left end of the address bar (labelled "View
   site information" — a sliders-style icon on secure sites).
2. Click **Connection is secure**.
3. Click **Certificate is valid**. The Certificate Viewer opens.
4. Read **Issued To**, **Issued By**, and the **Validity Period**
   (Issued On and Expires On).
5. For the full list of covered names, open the **Details** view and
   find **Subject Alternative Name**.

### Edge

1. Click the padlock or site-information icon at the left end of the
   address bar.
2. Click **Connection is secure**.
3. Click the certificate icon at the top of the panel. The
   Certificate Viewer opens.
4. Read **Issued To**, **Issued By**, and the **Validity Period**
   (Issued On and Expires On).
5. For the full list of covered names, open the **Details** view and
   find **Subject Alternative Name**.

### Firefox

1. Click the padlock icon at the left end of the address bar.
2. Click **Connection secure**.
3. Click **More information**.
4. In the Page Info window, click **View Certificate**. The
   certificate opens in a new tab (about:certificate).
5. Read the **Issuer**, the **Validity** period, and the **Subject
   Alt Name** list of covered addresses. (The first tab is the
   site's own certificate; the other tabs are the chain Module 3
   explains.)

*Icons and wording vary slightly by browser version, but the route
always starts at the left end of the address bar. Steps verified
December 2026.*

## What you should observe

- **Every site has an issuer and an expiry date.** These
  publicly trusted certificates expire months ahead at
  most: at most 200 days for certificates issued since
  15 March 2026, and 90 days for Let's Encrypt's current
  default. A certificate issued before that date could
  total up to 398 days, so judge by the expiry date
  itself. Private-CA intranet certificates can differ,
  but they are outside this exercise.
- **Issuers differ between sites.** Large sites, small
  sites, and example.com commonly show different issuing
  authorities. That is normal: in general any trusted
  authority can issue for any site, unless the owner's CAA
  record restricts issuance (Lesson 2.2). The issuer's
  name is not a safety rating. If the viewer shows an
  organization name, that reflects OV or EV organization
  checks; it still does not prove the site is honest or
  secure. The exact issuer varies by site and can change
  at renewal.
- **The address you typed matches the covered-names
  list.** That is the name check from Lesson 2.1, passing.
  Many certificates list both the bare name and the www
  name. Some list a star name, which matches exactly one
  level — www.example.com, for instance — but not the bare
  name and not deeper names such as a.b.example.com. So
  "matches" can mean an exact entry or a one-level star
  match.
- **Dates differ per site.** They reflect when each site
  last renewed, so the rows will rarely match. A near
  expiry date is not necessarily trouble, and expiry
  alone says nothing about hacking or encryption
  strength. It shows why owners automate renewal with
  alerts (Lesson 2.3), and why IT teams watch Certificate
  Transparency logs for unexpected certificates
  (Lesson 2.2).

## Check your work

1. For each site, can you point to the issuer and expiry date
   without reopening the viewer? If not, reopen it and find them
   again — that fluency is the point of the exercise.
2. Did any site's covered-names list surprise you — for example,
   more names than you expected, or a star name? Note what you
   found; Module 3 explains the warning you would get if your
   address did not match the list.
3. Which of your three certificates expires soonest, and
   roughly how many days remain? If that site were yours,
   what would you want to know — what renews it, when you
   would be alerted if renewal failed, and whether the
   owner restricts issuers with CAA? (Module 4 turns this
   into a checklist.)

## If something does not match these steps

- **No padlock or icon?** Make sure the address starts with
  https:// and the page has finished loading. The icon sits at the
  left end of the address bar, before the address text.
- **Different wording?** Browsers update their panels from time to
  time. Look for the connection or security entry first, then the
  certificate entry inside it — the order stays the same even when
  labels shift.
- **A warning page appeared?** Do not proceed through it
  for this exercise. Note the site, check that your device
  date and time are correct, close the tab, and pick
  another site; Module 3 covers warnings properly.

---

</div>
