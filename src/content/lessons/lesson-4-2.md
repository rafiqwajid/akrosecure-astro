---
course: tls-certificates-basics
module: 4
moduleTitle: "Certificates in real life"
lesson: "4.2"
order: 11
title: "Renewal without drama"
description: "Why manual renewal fails and how automatic renewal (ACME and Let's Encrypt) prevents expiry outages."
duration: "8:04"
videoId: "ihRLAFc4EoU"
---

**What you will learn:** why manual certificate renewal fails, how automatic renewal works in plain words — including ACME and Let's Encrypt — and what "set and forget" still requires from a human.

Last lesson ended with a promise: renewal must be a managed
process, not a memory. This lesson explains the process designed
for today's shorter lifetimes — automatic renewal — in plain
words. We will see why renewing by hand fails, meet the protocol
that automates issuance, and finish with the catch: automation
still needs an owner, an inventory, and independent monitoring.

Start with the manual way, because many sites still use it. A
person requests a certificate, installs it, and sets a reminder
for the next cycle. The certificate authority — the CA, the
organization that issues certificates — or the host may send
notices, but notices vary by provider and are not by themselves a
reliable control. When all goes well, someone renews and deploys
the replacement in time. Many ordinary events break that chain.

Manual renewal fails in boring ways. The reminder pops up in a
busy week and is dismissed. The person who set it up changes jobs
and nobody inherits the task. A notice goes to an unread address.
None of these need carelessness — only time. Shorter lifetimes
raise the stakes: for publicly trusted TLS certificates, the
CA/Browser Forum maximum is 200 days for certificates issued on or
after 15 March 2026, then 100 days from 15 March 2027 and 47 days
from 15 March 2029. Certificates issued before each step keep
their issued validity. A memory-based process must now succeed far
more often. Teams showed the same class of risk: a depended-on
certificate reached its deadline without a replacement in place.

The fix is to remove memory from the routine loop. The standard
way is a protocol called ACME: an agreed set of steps two
computers follow to talk to each other. ACME stands for Automatic
Certificate Management Environment. It lets software handle the
conversation with a CA — ordering, proving control, receiving the
certificate, and repeating before expiry. People still set it up
and handle exceptions, but nobody must remember each date.

Here is the cycle. First, software acting for your website —
often an ACME client run by your host — orders a certificate for
your domain. Second, it proves effective domain control: the CA
sets a challenge, and the client answers it in a way only
someone controlling the name could. Two challenges cover most
cases. In HTTP-01, the client serves a CA-supplied token from
the website itself, and the CA fetches it over plain HTTP. In
DNS-01, the client publishes a CA-supplied value in a DNS TXT
record, and the CA looks it up — the route that also works for
wildcard names and servers not reachable from the web. A third,
TLS-ALPN-01, proves control during a TLS handshake using a
special-purpose certificate. Whichever is used, the proof shows
control of the name at validation time, not legal identity.
Third, the CA issues the certificate and the client downloads it. Deployment —
installing it where connections terminate and reloading — is a
separate step that must be verified. Fourth, the software repeats
before expiry. A recent validation may be reused briefly, so not
every renewal repeats every proof.

The best-known example is Let's Encrypt, a nonprofit CA that does
not charge for its certificates. Its defaults are valid for 90
days, and it recommends renewing about every 60 days, leaving
roughly a month to fix a failed renewal. The short lifetime is
deliberate: it limits how long a mis-issued certificate, or one
whose private key was compromised, remains valid, and it makes
automation the practical norm. Shorter does not mean stronger
encryption. It shrinks the window in which stale or wrong
information can still be trusted, while automation makes frequent
replacement reliable. Without working automation, short lifetimes
would mean more frequent outages.

Put the two side by side, honestly. Manual renewal depends on a
person noticing, acting, and deploying correctly every cycle; its
characteristic failure is a missed deadline. Automatic renewal
removes memory from the routine cycle but adds different failures:
a DNS change breaks the challenge, credentials expire, or a
certificate is issued but never deployed to an endpoint visitors
use. Automation does not eliminate risk; it changes it from
"someone must remember" to "a system must be owned, monitored,
and verified". Hence Microsoft's automated rotation where
possible, with scheduled renewals where not.

Now the catch. "Set and forget" does not mean "set and ignore".
First, ownership and inventory: a named owner for each
certificate, and a record of names covered, issuer, expiry, where
it is served, renewal method, and owner. You cannot monitor a
certificate nobody knows about. Second, independent monitoring:
something other than the renewal job periodically reads the
certificate visitors actually receive and alerts the owning team
early enough to act. Timing must fit the schedule — on a 90-day
certificate renewed around day 60, a first alert days before
expiry is already late. Third, verification: confirm the live
expiry date moved forward and the site loads cleanly. A successful
job on one server does not prove every endpoint serves the new
certificate.

Think of it this way: automation is the routine replacement;
monitoring is the independent check that replacement happened
where it matters. You want both, with the alert early enough to
fix a broken challenge, credential, or deployment.

One more operational duty belongs here: revocation. Module 3
introduced it from the visitor's side — a CA cancelling a
certificate before expiry. From the owner's side, revocation is
your emergency brake. If a private key is compromised, or a
certificate was mis-issued, the response is: ask the CA to
revoke it, obtain a replacement built on a new key — reusing a
compromised key fixes nothing — deploy it everywhere the old
certificate served, and verify the new one is live. Know your
CA's revocation route before you need it; an incident is the
wrong time to discover it. And keep the limit in view: browser
revocation checking is best-effort — background lists, stapled
proofs, soft-fail defaults — so some clients may accept a
revoked certificate for a while. That is why revocation and
short lifetimes work as a pair: revocation withdraws trust as
fast as the ecosystem allows, and expiry bounds whatever
checking misses. Automation that can replace a certificate in
minutes, not days, is what makes the brake usable. Next, we turn
this into five questions for your host or IT provider.

## Notice this (1 minute)

If you have a website, find out how its certificate renews today:
by hand, or automatically? Then ask: if renewal silently failed,
what would tell you, and how much time would remain? If you do
not know, Lesson 4.3 closes that gap. The exercise after it shows
you how to check the live expiry date yourself.

## Check your understanding

**1. Name two ordinary ways manual renewal fails.**
<details>
<summary>Answer</summary>

any two of — a reminder is dismissed; the responsible
person leaves and nobody inherits the task; a notice goes to an
unread address. The thread is dependence on memory and handoffs
every cycle, which shorter lifetimes make harder to sustain.

</details>

**2. In plain words, what does ACME do — and what does it not do?**
<details>
<summary>Answer</summary>

ACME (Automatic Certificate Management Environment,
RFC 8555) lets software order a certificate, prove effective
control of the name through a CA challenge — HTTP-01 (a token
served by the website), DNS-01 (a value in a DNS TXT record),
or TLS-ALPN-01 (proof inside a TLS handshake) — and download
the certificate, repeating before expiry. It does not prove legal
identity for a domain-validated certificate, and downloading is
not deploying: the certificate must be installed where
connections terminate and verified live.

</details>

**3. Your host says renewal is automatic. What three things should
still be true?**
<details>
<summary>Answer</summary>

someone owns the automation and an inventory records what
exists; independent monitoring checks the live served expiry date
and alerts the owning team early enough to act; and renewal is
verified — the live date moved forward on every endpoint visitors
use, not only in a job log.

</details>

**4. A server's private key is suspected compromised. Renewing the
certificate with the same key — enough?**
<details>
<summary>Answer</summary>

no. Revoke the certificate through the CA, obtain a
replacement built on a new key, deploy it everywhere the old
certificate served, and verify it live. Browser revocation
checking is best-effort, so act fast and treat short lifetimes
as the backstop — not as a reason to wait.

---

</details>
