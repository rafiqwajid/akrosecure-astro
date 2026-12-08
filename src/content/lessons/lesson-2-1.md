---
course: tls-certificates-basics
module: 2
moduleTitle: "What a certificate is"
lesson: "2.1"
order: 4
title: "What a Digital Certificate Actually Proves"
description: "The names, issuer, dates and signature on a certificate — what they prove, and what they do not."
duration: "6:01"
videoId: "_6553Gk-Xig"
---

**What you will learn:** what a certificate actually says — the names it covers, who issued it, its dates, and its key — and how your browser checks the name on it against the address you typed.

In Lesson 1.2, the server presented a certificate — the
digital ID card in our analogy — and your browser checked
that its names matched the address you typed. We left the
card closed; in this lesson we open it. By the end, you will
be able to read four statements on it and explain the name
check. Keep one limit in view: the card binds names to a
key; it does not prove a site is honest.

So what is a certificate, exactly? It is a small signed
statement the server presents during the handshake. In plain
words, it binds the site's names to its public key, in a
standard format every browser can read. Real certificates
carry extra technical fields, but we will read four
statements, one at a time.

**First, the names it covers.** A certificate lists the
domain names it is valid for. Ours covers two:
maple-books.example and www.maple-books.example. Those are
separate entries, even though they feel like one website. Visit an address that does not match the list, and
the certificate does not cover you.
Some certificates use a star name, such as star dot
maple-books.example, matching exactly one level — www or
shop — but not the bare name, and not deeper names such as
a.b.maple-books.example. The address you typed must match
the list, exactly or through that one-level star.

**Second, who issued it.** Every certificate names its
issuer: the organization that carried out the checks required
for that kind of certificate and signed the result. Ours was
issued by a fictional issuer we will call Example Trust CA.
What the issuer vouches for is narrower than the whole
website. For the standard certificate in the next lesson, it
is that the applicant showed control of the names at the
time of the check — not that the site is honest.
The issuer adds a digital signature, which your browser can
verify with the issuer's public key. Assuming the issuer's
private signing key stays secret, only its holder could have
produced that signature for these exact contents. Change
even one letter afterwards, and verification fails. The
signature proves the card was not altered after
signing; it does not turn the check into a character
reference. Who these issuers are is the next lesson.

**Third, its dates.** A certificate is valid only inside
its validity period: a start date and an end date. Ours runs
from 12 January 2026 to 28 July 2026. Before the start date
it is not yet valid; after the end date it has expired, and
your browser will refuse it. Expired means outside the
period the browser may accept. It does not mean the
encryption suddenly became weak, and by itself it is not
evidence the site was hacked. Lesson 2.3 explains why end
dates exist.

**Fourth, the site's public key.** A key, from Lesson 1.2,
is the secret setting that controls scrambling. Websites use
a matched pair. One half, the private key, must be kept
secret under the control of whoever operates the server —
a protected file, protected hardware, or a hosting platform
acting for the operator. It is not sent to visitors. The
other half, the public key, can be shared openly, and the
certificate is how the site shares it. In modern TLS,
during the handshake the server signs it with its private
key, and your browser verifies that signature
with the certificate's public key, showing the server holds
the matching secret half at that moment. The visit's fresh
keys come from a separate temporary key exchange, which
that signature protects. Just remember: the certificate
carries the shareable half, and the secret half must stay secret.

Now the check your browser runs on every visit. It compares
the address you typed with the names on the certificate. If
the address matches, the handshake continues. If it does
not — a look-alike address, or a certificate meant for a
different name — the browser cannot treat the connection as
authenticated for that name, and shows a warning page. The
warning tells you a check failed; by itself it does not
tell you why. The cause could be an attack, the wrong
certificate installed, or a simple address mistake. Module
3 decodes those warning pages one by one.

You can read all of this yourself. From the icon at the
left end of the address bar, every browser offers a
certificate viewer. It shows the names covered, the
issuer, and the validity dates; the public key sits in the detailed view.
Clicks differ slightly between Chrome, Edge, and Firefox;
the Module 2 exercise walks you through yours.

So a certificate binds names to a key, with four statements
we can read: these are the names I cover, this organization
issued me and signed me so alteration can be detected, I am
valid between these dates, and here is the site's public
key. Your browser checks the name against your address on
every visit. The card does not grade honesty. Next, who may
issue these cards — and why your browser trusts them?

## Try it now (2 minutes)

Open example.com in your browser and click the icon at the left end
of the address bar. Follow the connection panel through to the
certificate viewer — in Chrome, "Connection is secure", then
"Certificate is valid"; in Edge, "Connection is secure", then the
certificate icon; in Firefox, "Connection secure", then "More
information", then "View Certificate".

Find three things: the name the certificate was issued to, who
issued it, and the dates it is valid between. You do not need to
understand every field — just confirm the four statements from this
lesson are really there. The full Module 2 exercise, after Lesson
2.3, has you do this for three sites and record what you find.

*Exact icons and wording vary by browser and version, but the route
always starts at the left end of the address bar. Current labels
were verified in December 2026; the exercise gives the per-browser
steps.*

## Check your understanding

**1. A certificate covers maple-books.example but not
www.maple-books.example. You visit the www address. What happens,
and why?**
<details>
<summary>Answer</summary>

your browser shows a warning and stops. The address
you typed must match the certificate's list of covered names,
and the bare name and the www name are separate entries. A
certificate validly signed for a different name does not pass
the check for this one.

</details>

**2. Someone alters a certificate to change its end date to a later
year. Why does the alteration fail?**
<details>
<summary>Answer</summary>

the issuer's signature covers the certificate's exact
contents. Changing any part makes signature verification fail,
so the browser refuses the altered certificate. Only a new
signature from a trusted issuer over the changed contents
would pass — which is a new certificate, not an alteration.

</details>

**3. The certificate carries the site's public key. Where is the
matching private key, and why does that matter?**
<details>
<summary>Answer</summary>

the private key must be kept secret under the server
operator's control, and it is not sent to visitors. The public
key in the certificate lets your browser verify the server's
handshake signature, showing the server holds the matching
secret half at that moment. The visit's fresh keys come from
a separate temporary exchange.

---

</details>
