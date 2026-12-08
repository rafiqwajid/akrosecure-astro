---
course: tls-certificates-basics
module: 3
moduleTitle: "How your browser decides to trust"
lesson: "3.3"
order: 9
title: "What to do when a warning appears"
description: "When to stop, when to check your clock, when to call IT — and why clicking through is almost never right at work."
duration: "8:47"
videoId: "wuotAeFCwgo"
exerciseTitle: "TLS & Certificates Basics — Module 3 Exercise"
---

**What you will learn:** a plain decision flow for the moment a certificate warning appears — when to stop, what to check, when to report it, and the one rare case where proceeding can make sense.

You now know how to read a warning page. This lesson is about what
to do next: stop, read, decide — in that order. Most people do it
backwards, hunting for the button that makes the warning go away.
That button exists, behind "Advanced" — but pressing it is almost
never the right first move.

**Stop.** When a warning appears, enter nothing: no passwords, no
payment details, no personal information. Your browser could not
confirm who is on the other end, so anything you type could be
going to an impostor. The page has not loaded, and that is
deliberate — the connection stopped before anything was sent.
Treat the warning as a locked door, not a speed bump.

**Read.** Open "Advanced" and note three things: the site address
exactly as shown, the headline, and the error code. Those three
facts sort the problem into two piles: your side — your device,
your clock, your network — or the site's side. The next two checks
take under a minute and cover the common innocent causes.

**Check your clock first.** If the code is
NET::ERR_CERT_DATE_INVALID — the date code — look at your
device's date and time before anything else. Your browser
judges certificates against your clock, so a clock set to the
wrong day, month, or year makes good certificates look expired or
not yet valid. Chrome even has a version of the warning that says
so: "Your clock is behind", or "Your clock is ahead". If your
clock is wrong, set it to automatic date and time. Reload the
address you typed or bookmarked, or open the official app. Carry
on only once the warning has cleared and the page is the
destination you intended. Then the site was fine all along.

**Check your network second.** If you have just joined café, hotel,
or airport Wi-Fi, the warning may be the network's sign-in page
trying to appear. Such networks intercept your first
requests until you sign in — and an intercepted secure request
cannot present the real site's certificate, so the browser warns
instead of showing the sign-in page. Do not click through. Open a plain page instead — an address
starting with http, such as http://example.com — and the network
can redirect it cleanly to its sign-in page. Sign in there, then
return to your original site by the address you typed, your
bookmark, or the official app. Carry on only once it loads with
no warning and it is the destination you intended. Then the
network was the whole story.

**If neither check explains it, the problem is likely the site's.**
The most common case is the simplest: the site's certificate
expired and the owner has not renewed it. Nothing on your device
can fix that — the owner must renew, and until they do, the
warning is correct and should be obeyed. To confirm, try the site
on a different network, or ask a colleague whether it loads for
them. If it fails everywhere, it is the site, not you.

**At work, report it — do not click through.** If the warning
appears on a work device or a site you need for work, hand IT a
good report instead of making the warning disappear. Send three
things: the site address, the warning headline and error code, and
a screenshot of the warning page. That is everything IT needs to tell a
site's expired certificate from network interception — including
malicious interception. Clicking through destroys that evidence
and takes a risk that is not yours to take. Legitimate public
sites will not ask you to add an exception for their certificate;
if a site seems to need one, that itself is a reason to report it.

**The rare exception — and why it is rare.** One situation can
make proceeding reasonable, and it helps to understand why. A
self-signed certificate is not automatically insecure. The
encryption can be perfectly strong. What the browser cannot do is
verify who it is talking to, because the certificate is not
chained to any trust anchor the browser is configured to trust.
Strong encryption does not prove who is on the other end. The
warning is about identity, not about weak encryption.

That is why local devices are the legitimate case. A home
router, a printer, or a development server you run yourself may
use a self-signed certificate, and the untrusted-issuer warning
is expected. But expected is not the same as verified, and
neither a private network nor ownership of the device is, by
itself, sufficient justification for bypassing a warning.
Proceed only when trust is independently established, policy
permits, and the configuration is sound. In practice that
means three things hold. First, you reached the device by an
address you typed or configured yourself, so the connection is
the one you intended. Second, you have verified the certificate
through an independent, trusted route — for example, comparing
the certificate fingerprint shown in the warning with the one
printed on the device, shown in its setup documentation, or
displayed on its own local console. The match must be exact:
every group identical. One mismatching group means a different
certificate. Stop. Do not proceed. Third, your organization's
policy, where one applies, permits it. Being on your home
network is not, by
itself, proof of safety: another compromised device on that
network, or a misdirected address, can still put an impostor in
the path. The independent verification is what makes proceeding
defensible — not the network you happen to be on, and not the
fact that the device is yours.

And where a trusted certificate is practical — a publicly
trusted certificate for a named service, or your organization's
internal certificate authority for internal systems — configure
it. A device that presents a verifiable certificate removes the
warning entirely, which is better than training anyone to click
through one. Routine bypassing is how warnings lose their
meaning. One neighbouring case is not a warning case at all:
developers run test services at `http://localhost` on their own
machine. No certificate is involved, because the traffic never
leaves the device, and browsers treat loopback as potentially
trustworthy. That is a local development convenience — it
excuses nothing on a public website, and the moment a test
service is exposed beyond the machine, it needs the same
verified-certificate discipline as anything else.

**And check the site another way.** If you need the service behind
the warning — your bank, your email, a supplier — do not arrive
through the link that warned you. Type the address yourself, use
your bookmark, or open the official app. If the warning appears again on the path you typed
yourself, stop and report it, with the screenshot. That
combination — a warning on an address you typed, on a network you
trust, with a correct clock — is exactly the case IT wants to hear
about.

So here is the whole flow. Stop: enter nothing. Read: address,
headline, code. Check: your clock, then your network's sign-in.
Then decide. Fixed by your clock or your sign-in? Reload the
destination you intended. Carry on only once the warning has
cleared. A local device you intended to reach, with its
certificate fingerprint matched exactly, independently, and
policy permitting? Proceeding can be defensible. Anything else
— above all an unexpected warning on
a public website, and anything at work — report it with a
screenshot, and reach the site another way. The rule underneath
all of it: **never ignore a certificate warning without
understanding and verifying its cause.** In Module 4, we look
at the other side of the desk: what happens when expiry takes a
real service down, and how owners prevent it.

## Notice this (1 minute)

Find the date and time settings on your device and confirm that
automatic date and time is switched on. That one setting quietly
prevents the most confusing version of the expired-certificate
warning — the one where the site is fine and only your clock is
wrong. The full Module 3 exercise, using the badssl.com test
pages, follows this lesson.

## Check your understanding

**1. A warning appears on your bank's site, reached from a link in
a message. What do you do first, and what do you never do?**
<details>
<summary>Answer</summary>

stop and enter nothing — no password, no payment details —
because the browser could not confirm who is on the other end.
Read the code under "Advanced", then reach the bank another way:
type the address yourself, use your bookmark, or open the official
app. If the warning appears again on the path you typed, report it
with a screenshot.

</details>

**2. Every secure site suddenly warns on hotel Wi-Fi. What is the
likely cause, and what is the safe fix?**
<details>
<summary>Answer</summary>

the network's sign-in page — a captive portal — is
intercepting requests until you sign in, and intercepted secure
requests trigger warnings. Open a plain http page, such as
http://example.com, so the network can redirect you to its sign-in
page cleanly. Sign in there, then retry the original site. Do not
click through the warning.

</details>

**3. At work, a supplier's site shows an expired-certificate
warning, and a colleague says to just proceed. What do you do
instead?**
<details>
<summary>Answer</summary>

report it to IT with the site address, the warning
headline and error code, and a screenshot. The site's owner likely
let the certificate expire and must renew it; clicking through
destroys evidence and takes a risk that is not yours to take.
Legitimate public sites do not require certificate exceptions.

</details>

**4. Your home router's admin page shows an untrusted-issuer
warning. A friend says self-signed means insecure, so the router
must be broken. What is actually happening, and when is
proceeding defensible?**
<details>
<summary>Answer</summary>

the router is probably fine. A self-signed certificate
can encrypt strongly, but strong encryption does not prove who
is on the other end; the browser simply cannot verify the
router's identity, because the certificate chains to no trust
anchor the browser trusts. Proceeding is defensible when trust
is independently established: you reached the router at the
address you intended, you verified that the certificate
fingerprint matches exactly — every group identical — through
an independent route (the device label, its documentation, or
its local console), and applicable policy permits. One
mismatching group means a different certificate: stop and do
not proceed. Neither being on your home network nor owning the
router proves anything by itself — the independent verification
is what justifies proceeding. Better still, configure a trusted
certificate where practical so the warning disappears.

---

</details>

<div class="exercise-box">

## TLS & Certificates Basics — Module 3 Exercise

Module 3: How your browser decides to trust · Exercise: Read the warnings on purpose

**Time needed:** about 10 minutes.
**You need:** a web browser — Chrome, Edge, or Firefox. Nothing to
install.

---

## Safety note — read this first

This exercise uses **badssl.com**, a purpose-built test site that
exists so people can see certificate warnings safely, on demand.
Its test pages deliberately present certificates that fail
different checks. Some are not "broken" at all — one is a genuine
certificate for a different name, and one chains to a root your
browser was never configured to trust. The warnings you will see
are real browser warnings, triggered on purpose, with nothing at
stake.

Even so, keep the habit from Lesson 3.3: **never type real
passwords or payment details on any warning page** — including
these test pages. In this exercise you only read the warnings and
go back. You do not need to proceed past any of them.

---

## What you will do

You will visit four test pages. Each one triggers a different
warning from Lesson 3.2. For each page, read the warning, open
"Advanced", and answer the observation questions. Write your
answers down as you go — a notebook or a notes app is fine.

For every page, record:

1. The headline your browser shows.
2. The error code under "Advanced".
3. Which of Lesson 3.2's three warnings this is: expired, wrong
   name, or untrusted issuer.
4. One detail from the "Advanced" text (for example, a date, or
   the name the certificate covers).
5. In your own words: what could your browser not verify on this
   page? (Keep Lesson 3.2's principle in mind — these warnings
   are about verifying identity, not about weak encryption.)

## The four test pages

### 1. Expired certificate

Visit **https://expired.badssl.com**.

This page presents a certificate whose validity period has ended.

**Observe:** the headline; the code under "Advanced"; the expiry
detail the browser shows. In Chrome or Edge, expect a date code
(NET::ERR_CERT_DATE_INVALID). In Firefox, expect
SEC_ERROR_EXPIRED_CERTIFICATE. Notice whether the Advanced text
says how long ago the certificate expired, and whether it shows
your device's current date for comparison.

### 2. Wrong host name

Visit **https://wrong.host.badssl.com**.

This page presents a genuine certificate — but one issued for a
different host name than the address you typed. Nothing is wrong
with the certificate itself; it simply does not authenticate the
name in your address bar.

**Observe:** the headline; the code; and, in the Advanced text,
the name the certificate actually covers. In Chrome or Edge,
expect NET::ERR_CERT_COMMON_NAME_INVALID. In Firefox, expect
SSL_ERROR_BAD_CERT_DOMAIN. Compare the name in the Advanced text
with the address in your address bar. That difference is the whole
warning.

### 3. Self-signed certificate

Visit **https://self-signed.badssl.com**.

This page presents a certificate the site issued to itself, so
it chains to no trust anchor your browser is configured to
trust.

**Observe:** the headline; the code; and what the Advanced text
says about trust. In Chrome or Edge, expect
NET::ERR_CERT_AUTHORITY_INVALID. In Firefox, expect
ERROR_SELF_SIGNED_CERT. If your browser lets you view the
certificate from the warning page, notice that the issuer and
the subject are the same — the site signed its own card.
Connect this to Lesson 3.1: no path can be built from this
certificate to a root your browser trusts. The encryption could
still be sound; what your browser cannot do is verify who it is
talking to.

### 4. Untrusted root

Visit **https://untrusted-root.badssl.com**.

This page presents a certificate that chains up to a root
authority your browser is not configured to trust. That is the
same situation as a company intranet certificate on a personal
phone: the chain may be perfectly well formed, but its root is
not in this device's trust store.

**Observe:** the headline; the code; and how this warning compares
with the self-signed page. In Chrome or Edge, expect
NET::ERR_CERT_AUTHORITY_INVALID again — the same code as the
self-signed page, because both fail the same check: no path to a
trusted root can be built. In Firefox, expect
SEC_ERROR_UNKNOWN_ISSUER. Two different causes, one failed check,
one code family. That is why the code names the check, not the
cause. In the real world this same code also appears when a
server forgets to send its intermediate certificate — a fault
badssl.com does not need to simulate for you to recognize the
pattern: same code, several possible causes, and the details
decide which.

### Optional: revoked certificate

Visit **https://revoked.badssl.com**.

This page presents a certificate its issuer has withdrawn
before expiry. Two outcomes are both correct observations. Your
browser may warn — expect NET::ERR_CERT_REVOKED in Chrome or
Edge, SEC_ERROR_REVOKED_CERTIFICATE in Firefox, with no way
through. Or the page may simply load. That is not a mistake in
the exercise, and the reason is worth understanding: browsers do
not all learn about revocations the same way. Chrome and Edge
rely mainly on CRLSets, a list of revocations pushed to browsers
in the background — a subset, chosen for the most serious cases,
not every revocation. Firefox uses CRLite, background data
designed to cover far more. Some servers also staple a signed
status proof into the connection itself, so the browser need not
look anything up. And when status cannot be obtained at all,
browsers usually soft-fail — load the page rather than break
the web over a lookup outage — unless the certificate demands
hard-fail through must-staple. Different mechanisms, different
coverage, different moments of arrival: that is why your result
may differ from a classmate's, and why Lesson 3.2 says a
revoked warning is a strong signal but its absence is not
proof. Record which outcome your browser gave.

## What you will see, by browser

- **Chrome:** headline "Your connection is not private". Codes
  appear under "Advanced" in the form NET::ERR_CERT_…, followed by
  a sentence naming the problem. A "Back to safety" button returns
  you; that is the button to use here.
- **Edge:** headline "Your connection isn't private". Codes match
  Chrome's NET::ERR_CERT_… forms, under "Advanced". Use the back
  navigation to leave each test page.
- **Firefox:** headline "Warning: Potential Security Risk Ahead",
  with "Be careful. Something doesn't look right." The code
  appears under "Advanced…" as "Error code: …". A "Go Back
  (Recommended)" button returns you; use it here.

Exact wording varies a little by browser version. If your headline
or button labels differ slightly from the lists above, note what
yours says — that difference is normal, and the codes are the part
that matters.

## Expected observations (check yourself)

1. **expired.badssl.com** — the dates check failed. Code family:
   date (NET::ERR_CERT_DATE_INVALID or
   SEC_ERROR_EXPIRED_CERTIFICATE). The Advanced text gives expiry
   detail. This is Lesson 3.2's warning one.
2. **wrong.host.badssl.com** — the name check failed. Code family:
   name (NET::ERR_CERT_COMMON_NAME_INVALID or
   SSL_ERROR_BAD_CERT_DOMAIN). The Advanced text names a different
   host than the address bar. Warning two.
3. **self-signed.badssl.com** — the path check failed: the
   certificate chains to no trust anchor your browser trusts.
   Code family: authority or issuer
   (NET::ERR_CERT_AUTHORITY_INVALID or ERROR_SELF_SIGNED_CERT).
   Warning three. The certificate's encryption is not the issue;
   identity verification is.
4. **untrusted-root.badssl.com** — the path check failed again,
   for a different reason: the chain ends at a root your browser
   is not configured to trust. Same authority code in Chrome and
   Edge; SEC_ERROR_UNKNOWN_ISSUER in Firefox. Also warning three.
5. **revoked.badssl.com** (optional) — either a revoked warning
   (NET::ERR_CERT_REVOKED or SEC_ERROR_REVOKED_CERTIFICATE, no
   way through) or a clean load. Both outcomes match Lesson 3.2.
   Why results differ: Chrome/Edge mainly use CRLSets (a pushed
   subset of revocations), Firefox uses CRLite background data,
   some servers staple a signed status proof, and browsers
   soft-fail when status is unavailable unless the certificate
   carries must-staple. Different mechanisms and coverage mean
   the same revoked certificate can warn in one browser and
   load in another — absence of a warning is not proof of
   validity.

If one of your pages shows no warning, check the address for a
typing error and confirm it starts with https. If it still loads
without a warning, note that down and move on — browser versions
and test pages both change over time, and a missing warning is
itself an observation worth recording.

## Reflection (2 minutes)

Answer in a sentence or two each:

1. The headline was the same on all four pages. What made the four
   warnings different from each other — and what were all four
   really reporting: weak encryption, or unverified identity?
2. Two pages produced the same Chrome code. Which two, and why?
   What third real-world cause can produce that same code?
3. Suppose the expired warning appeared on your employer's payroll
   site instead of a test page. Using Lesson 3.3's flow, what
   would you do — and what would you send IT?

---

</div>
