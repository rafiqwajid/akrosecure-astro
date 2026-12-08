---
course: tls-certificates-basics
module: 3
moduleTitle: "How your browser decides to trust"
lesson: "3.2"
order: 8
title: "The warning pages, decoded"
description: "Expired, name mismatch, untrusted issuer — what each browser warning actually says and means."
duration: "7:49"
videoId: "VmtQPuep61Y"
---

**What you will learn:** the three common certificate warnings — expired, wrong name, and untrusted issuer — what each one actually says, how to read the detail behind the "Advanced" button, and how to recognize a fourth, less common warning: a revoked certificate.

In the last lesson, your browser checked the chain of trust
and the server's live proof of its key. When a check fails,
the page does not load; your browser shows a full-page
warning instead. It can look alarming, but it is a report:
it names which family of check failed, if you know how to
read it. Three are most likely; a fourth is worth
recognizing. Throughout, keep one principle in view: these
warnings concern verifying identity — not weak encryption.

The page's shape: a headline, a short explanation, and an
"Advanced" button. The headline is the same across these
problems, so it alone does not tell you which one you have.
Behind "Advanced" sits the error code — reading it is the
whole skill of this lesson.

Chrome's headline: "Your connection is not private". Edge's:
"Your connection isn't private". Firefox's: "Warning:
Potential Security Risk Ahead". Different words, same meaning:
a check failed, and the browser stopped before loading the
page. Chrome and Edge codes begin with NET::ERR_CERT; Firefox
codes look different, but name the same problems.

**Warning one: expired.** The dates check failed: a validity
period has ended, or, more rarely, has not started yet —
usually the site's own certificate, sometimes an intermediate
(Firefox: SEC_ERROR_EXPIRED_ISSUER_CERTIFICATE).
Chrome shows NET::ERR_CERT_DATE_INVALID; Firefox,
SEC_ERROR_EXPIRED_CERTIFICATE. By your device's clock, this
ID card is out of date. Expiry limits how long an identity
claim and a key are relied on without fresh checks: renewal
re-validates control of the names and usually rotates the
key. Expiry itself is a validity boundary, not broken
encryption — but treat the situation around it precisely.
Letting a certificate lapse is insecure lifecycle management,
and its costs are real: loss of availability when visitors are
blocked, and pressure to click through, which is unsafe
exception handling that can mask a genuine substitution.
Most often the cause is a missed renewal. Since dates are
judged by your clock, your clock may be the culprit; Lesson
3.3 shows how to tell.

**Warning two: name mismatch.** The name check failed. The
certificate may be entirely genuine — but issued for a
different address than the one you typed. A certificate
authenticates the names listed in it, and only those. Chrome
shows NET::ERR_CERT_COMMON_NAME_INVALID, its Advanced text
naming the address actually covered; Firefox shows
SSL_ERROR_BAD_CERT_DOMAIN. A common cause is the "www"
difference: example.com covered, www.example.com not, or the
reverse. Even a wildcard has limits: *.example.com covers
www.example.com, but not example.com, nor
login.secure.example.com — one label only. This ID card
belongs to a different name than the one in your address
bar. The encryption could be sound; you would be encrypting
to whoever holds a certificate for some other name —
misconfiguration, misdirection, or impostor. Identity again.

**Warning three: untrusted issuer.** The path check failed:
no path could be built to a root the browser is configured to
trust. Chrome shows
NET::ERR_CERT_AUTHORITY_INVALID. Firefox shows
SEC_ERROR_UNKNOWN_ISSUER, or, when the site's certificate
signed itself, ERROR_SELF_SIGNED_CERT. One code family,
several causes. The certificate may be self-signed: the site
issued it to itself.
It may chain to a private or internal CA whose root this
device was never configured to trust; on a managed work
laptop with that root installed, the same site loads cleanly.
Or the server forgot to send its intermediate, so the path
cannot be completed though the certificate is fine — a fault
that can look intermittent, since some browsers may already
hold that intermediate. A self-signed certificate is not
automatically insecure: the encryption can be perfectly sound.
What the browser cannot do is verify who it is talking to,
because the certificate chains to no trust anchor it is
configured to trust. Even trusted roots are self-signed —
trusted because they arrived through a trusted route. Lesson
3.3 covers responses.

**A fourth warning, less common: revoked.** Revocation is a
CA cancelling a certificate before expiry — its private key
was exposed, say, or it was issued in error. In date,
correctly named, properly chained — yet rejected, because its
issuer withdrew it. Chrome shows
NET::ERR_CERT_REVOKED; Firefox,
SEC_ERROR_REVOKED_CERTIFICATE. Browsers generally do not ask
the CA live whether each certificate is still good; they
consult lists downloaded in the background — Chrome's CRLSets,
Firefox's CRLite — which do not cover every revocation, or
cover it instantly. Some servers instead staple a CA-signed
status proof into the handshake (OCSP stapling), and where no
status can be obtained, browsers generally soft-fail —
proceed — rather than hard-fail and block the site; a
certificate can opt into hard-fail with a must-staple
requirement. If this warning appears, it is a strong
signal, with no way through; its absence is not proof a
certificate is unrevoked. Module 4 covers the owner's side:
revoking promptly when a key is compromised.

What does "Advanced" give you? Three things: the error code;
a sentence or two of detail — an expiry date, or the name the
certificate covers; and, on some warnings, a proceed-anyway
link ("Proceed to the site (unsafe)" in Chrome, similar in
Edge and Firefox), for rare cases the next lesson discusses.
It makes you read first. Some warnings offer no way through
— revoked is one — and that, too, is information.

You need not wait for a real warning to practise. The test
site badssl.com exists so people can see each warning safely:
one page expired, one genuine but for the wrong host name,
one self-signed, one chaining to an untrusted root. Its
revoked page may or may not warn, depending on whether that
revocation reached your browser's list — this lesson's
coverage limit, in practice. The Module 3 exercise walks you
through them.

So the warning page is a report, not a riddle. The headline
says "stop"; the code says why: out of date, wrong name, no
path to a trusted authority, or withdrawn by its issuer. All
mean the same thing: the browser could not verify who is on
the other end — not that the encryption is weak. Next lesson:
turning that reading skill into action.

## Try it now (2 minutes)

Visit expired.badssl.com in your browser. You should meet the
expired-certificate warning from this lesson. Read the headline,
then open "Advanced" and find the error code. Do not proceed past
the warning — just read it, then go back. That is the whole
exercise in miniature; the full Module 3 exercise covers all four
test pages.

*badssl.com is a purpose-built test site for exactly this. Never
type real passwords or payment details on any warning page,
including test pages.*

## Check your understanding

**1. The headline says "Your connection is not private". Which
check failed?**
<details>
<summary>Answer</summary>

the headline alone does not say — it is the same across
these problems. Open "Advanced" and read the code: a date code
means a validity period is out of date, a name code means the
certificate covers a different address, an authority or issuer
code means no path to a trusted root could be built, and a
revoked code means the issuer has withdrawn the certificate.

</details>

**2. A site's certificate covers example.com, but you typed
www.example.com, and a warning appears. Which warning is this, and
what code would Chrome show?**
<details>
<summary>Answer</summary>

the name-mismatch warning — the certificate was issued for
a different address than the one you typed. Chrome shows
NET::ERR_CERT_COMMON_NAME_INVALID; Firefox shows
SSL_ERROR_BAD_CERT_DOMAIN.

</details>

**3. What is a self-signed certificate, and why does it trigger a
warning even though it can encrypt?**
<details>
<summary>Answer</summary>

a certificate a site issued to itself, so it chains to no
trust anchor the browser is configured to trust. It is not
automatically insecure — the encryption can be perfectly sound.
The warning is about identity: the browser cannot verify who it
is talking to. Note that trusted roots are also self-signed;
they are trusted because they arrived through a trusted route
and sit in the browser's store.

</details>

**4. A site loads with no warning. Does that prove its
certificate has not been revoked?**
<details>
<summary>Answer</summary>

no. Browsers generally consult revocation lists
downloaded in the background — Chrome's CRLSets, Firefox's
CRLite — rather than asking the CA live on every connection,
and those lists do not cover every revocation instantly. A
revoked warning, when it appears, is a strong signal; its
absence is not proof.

---

</details>
