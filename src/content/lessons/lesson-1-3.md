---
course: tls-certificates-basics
module: 1
moduleTitle: "Why HTTPS matters"
lesson: "1.3"
order: 3
title: "The padlock, honestly"
description: "What the padlock in your browser actually certifies, and the two things it does not mean."
duration: "8:17"
videoId: "BRZfE-TqYig"
exerciseTitle: "TLS & Certificates Basics — Module 1 Exercise"
---

**What you will learn:** what the padlock — or the connection icon in its place — actually certifies, the two things it does not mean, and how to read the connection panel in your browser.

Every browser puts a small icon at the left end of the address bar.
In Firefox and Edge it is usually a padlock; in Chrome, a sliders
icon — Chrome retired the padlock because people read too much into
it. Different picture, same job: the icon reports on your
connection. This lesson reads that report honestly.

So what does the icon actually certify? A narrow set of facts about
the channel, and nothing beyond it. First, your connection to this
exact address is protected in transit: scrambled so path observers
cannot read it, with tampering detected. Second, the endpoint proved
it holds the private key matching a certificate your browser
accepted for that address. A certificate, from Lesson 1.2, is the
digital ID card; the proof is not holding the card — certificates
are public — but holding the matching private key, with the card
chaining to a trust anchor your browser trusts, covering this
hostname, and in date. "Endpoint" is precise: it may be the site's
server, a content delivery network acting for it, or, on a managed
work device, an inspection service your organization configured
your device to trust.

Put together, the icon means the handshake succeeded: identity
checked before privacy is trusted. Notice how narrow that promise
is — this connection, to this address, to this endpoint, right now.
It says nothing about whether the site deserves your trust, whether
its content is safe, or whether data stays safe after arrival. That
is not a flaw; it is all the indicator was built to say.

You can read the report yourself. Click the icon at the left end of
the address bar. In Chrome and Edge, choose "Connection is secure";
in Firefox, "Connection secure". The panel says what you send or
receive is private between you and the site. Read that vendor
shorthand precisely: protected in transit to the endpoint your
browser connected to. The site still receives what you send, the
network still sees destination and timing metadata, and on a managed
device that endpoint may be an inspection service. Accurate about
the channel; silent about everything else.

Behind that line sits the certificate itself: its name, issuer, and
expiry — Module 2 opens it. For now: icon first, panel second,
certificate behind the panel. Labels vary slightly; the order holds.

Now the first thing the padlock does not mean: it does not mean
the site is honest, safe to buy from, or free of malware. A
scammer's site can hold a valid certificate, because most
certificates — domain-validated ones — prove only that the applicant
controlled the domain when the certificate was issued. Some
certificates also name a checked organization, and intranet
certificates may come from your organization's own issuer; none of
that makes the icon a character reference. HTTPS prevents neither phishing nor malware: it can deliver
a fake login page or a harmful download privately, and a genuine
site compromised by an attacker can serve harmful content over a
perfectly valid connection. Whether a shop deserves your card
number is a judgement the padlock cannot make for you.

Second, it does not mean you reached the site you intended, or
that the page is safe or true. The padlock authenticates the
address actually reached. A look-alike can hold its own valid
certificate; both connections are genuinely protected, and only one
is your bank. So read the address as an address, not as a familiar
word. Find the registrable domain: read the host from the right —
in `login.harbourbank.example`, the site is `harbourbank.example`,
and `login` is a subdomain its owner chose. A familiar name in the
wrong place proves nothing: `harbourbank.example.secure-login.example`
belongs to `secure-login.example`, and a bank's name after the first
slash is just part of a page path. Eyes have a limit here, too:
look-alike letters from other alphabets can render almost
identically, and browsers may show such names in encoded `xn--`
form. An unexpected `xn--` in a familiar brand's address is a stop
sign. For sensitive visits, arrive by a typed address, bookmark, or
official app — and let a password manager help: it offers
credentials only when the domain matches the saved one.

Encryption protects the journey, not what the sender chose to
send — and a modern page is many journeys. Scripts and other pieces
often arrive from third-party addresses, each with its own protected
connection; a script then runs with the page's privileges. The
padlock on the main address does not vouch for every supplier behind
the page. Treat the padlock as a statement about the road, never as
a review of the destination or its suppliers.

Everyday guidance, then, is three checks together. Before entering
a password or payment details, confirm the connection is secure,
the registrable domain is exactly the one you intended, and the
request makes sense in context: how you arrived, and what you are
being asked to do. Browser help pages give the same core advice —
even on a secure connection, check the site name before sharing
anything sensitive. Secure channel plus correct domain plus a
sensible request: you need all three, and together they still do
not guarantee the operator is honest — they rule out specific
failures, which is what good checks do.

And if the browser says "Not secure"? On a public website that
means no TLS channel: someone positioned on the network may view or
change what you send and receive, and may inject content. Do not
enter passwords or payment details there — and treat even reading
with care, because modified pages can mislead or track; prefer the
HTTPS version. Two bounded exceptions keep the rule honest.
Developers use `http://localhost` on their own machine, where
traffic stays on the device and browsers treat loopback as
potentially trustworthy; that is not a public website, and it
excuses nothing on one. And a café or hotel sign-in may require
opening a plain page to reach the network's portal. Both stay
brief here: Module 3 explains the portal flow and the local-device
cases in full, without entering sensitive data into warnings.
Separately, an HTTPS page loading insecure pieces may show as not
fully secure while the browser upgrades or blocks them, and a
certificate problem raises a full-page warning (Module 3). In
Chrome, no padlock is normal — read the sliders panel.

So here is the honest summary. The padlock certifies the channel:
protected in transit, tampering detected, to an endpoint that proved
the private key for a certificate your browser accepted for this
exact address. You judge the rest: the domain you meant, the
operator and content behind it, and whether this request deserves
your password or card. The Module 1 exercise asks you to find the
connection details for three websites, until the panel feels
routine. In Module 2, we open the certificate behind that panel.

## Try it now (2 minutes)

Open example.com, click the icon at the left end of the address
bar, and read the connection line in the panel. Then find the
certificate entry behind it, without opening it yet. The full
Module 1 exercise, with three websites, follows this lesson.

*Exact icons and wording vary by browser and version, but the
control is always at the left end of the address bar. Current
paths: Chrome — click the sliders icon ("View site information"),
then "Connection is secure", then the certificate entry
("Certificate is valid"). Edge — click the padlock or
site-information icon, then "Connection is secure", then the
certificate icon. Firefox — click the padlock icon, then
"Connection secure", then "More information" (newer versions:
"More site information"), then "View Certificate".*

## Check your understanding

**1. A website shows a secure connection. State what that
certifies.**
<details>
<summary>Answer</summary>

the channel to that exact address is protected in transit
with tampering detected, and the endpoint proved it holds the
private key matching a certificate your browser accepted for that
address — the handshake succeeded. It certifies nothing about the
site's honesty, its contents, or safety after arrival.

</details>

**2. Two sites both show a secure connection: your bank's real
address, and a look-alike address spelled almost the same. Has
the padlock failed on the look-alike?**
<details>
<summary>Answer</summary>

no. The padlock authenticates the address actually
reached, and the look-alike holds a valid certificate for its own
registrable domain. Both channels are protected; only one is your
bank. Reading the registrable domain — and arriving by a typed
address, bookmark, or official app for sensitive visits — is your
part of the check.

</details>

**3. Your browser says "Not secure" on a page asking for your
password. What does that mean, and what should you do?**
<details>
<summary>Answer</summary>

on a public website there is no TLS channel, so someone
positioned on the network may view or change what you send and
receive. Do not enter the password there. Leave, and reach the real
site by an address you type or have saved yourself. (A developer's
`localhost` page on their own machine is a different case; it does
not excuse a public site.)

---

</details>

<div class="exercise-box">

## TLS & Certificates Basics — Module 1 Exercise

Module 1: Why HTTPS matters · Exercise: Find the connection details

**Time:** about 5–10 minutes. **You need:** a web browser — Chrome,
Edge, or Firefox. Nothing to install, and no account anywhere.

---

## Goal

In Lesson 1.1 you opened one website and found its connection
panel. In this exercise you will do the same for three websites,
and read what the panel actually says each time. By the end, the
padlock — or the sliders icon in Chrome — should feel like a
report you can read, not a symbol you have to guess at.

## Before you start: safety notes

- Use public websites you already use — for example, your bank's
  public homepage, a news site, or a government page. Do not go
  looking for suspicious sites to test, and skip work intranet or
  `localhost` developer pages: they follow different trust rules
  (Modules 2–3) and would muddy this exercise.
- You will not sign in anywhere, and you will not enter any
  password, payment detail, or personal information. This exercise
  only looks at connection panels.
- If a site shows a full-page warning, stop there for this
  exercise: close the tab and choose a different site. That is an
  exercise rule, not the whole story — Module 3 teaches how to
  understand a warning's cause, and at work the right response is
  to report it to IT with a screenshot, not just to leave quietly.
- Exact icons and labels vary a little by browser and version.
  The control is always at the left end of the address bar, just
  before the web address.

## The exercise

Pick three public websites you know. For each one, follow the steps for
your browser, then answer the three observation questions.

### Steps — Chrome

1. Open the website.
2. Click the sliders icon at the left end of the address bar
   ("View site information"). Chrome does not show a padlock
   there; the sliders icon is the same control.
3. Choose "Connection is secure".
4. Read the line that follows. Notice the certificate entry
   beneath it ("Certificate is valid") — you do not need to open
   it in this exercise; Module 2 does that.

### Steps — Edge

1. Open the website.
2. Click the padlock — or, on some versions, the site-information
   icon — at the left end of the address bar.
3. Choose "Connection is secure".
4. Read the panel. Notice the certificate icon (or "View site
   information") that leads to the certificate details — again,
   just notice where it sits for now.

### Steps — Firefox

1. Open the website.
2. Click the padlock icon at the left end of the address bar.
3. Choose "Connection secure".
4. Read the panel. Notice "More information" (newer versions say
   "More site information"), which leads onward to "View
   Certificate" — Module 2 opens it; here, just note the path.

### What to observe (for each of the three sites)

1. **The icon.** What does the icon at the left of the address bar
   look like in your browser — a padlock, or sliders? Is it the
   same on all three sites?
2. **The connection line.** What exact words does the panel use?
   Does it say information is private between you and the site?
   Note what that line does not claim: it says nothing about the
   site's honesty, its content, or who can see destination and
   timing metadata.
3. **The address.** Find the registrable domain: read the host
   from the right (in `login.example.com`, the site is
   `example.com`). Is it exactly the domain you intended — no
   familiar name parked in a subdomain or path, no `xn--` where
   you expect plain letters?

Write your three answers down for each site — a few words each is
enough. Paper is fine.

## What you should find

- On all three sites, the panel should report a secure
  connection: each channel is protected in transit with tampering
  detected, and each endpoint proved it holds the private key for
  a certificate your browser accepted for that address — the
  handshake from Lesson 1.1, three times over.
- The wording will be nearly identical on all three sites, even
  though the sites differ greatly. That is Lesson 1.3's point: the
  panel certifies the channel, not the site's character, content,
  or suppliers — the page's third-party pieces have their own
  connections, which this panel does not summarize.
- The certificate entry should be present behind the connection
  line each time. In Module 2 you will open it and read the
  site's ID card: who issued it, and when it expires.

## If something looks different

- **"Not secure" instead of secure:** on a public site there is
  no TLS channel, so someone on the network may view or change
  what you send and receive. Do not sign in or enter anything
  sensitive. Note it down — that observation counts — and use a
  different site for your three. (An HTTPS page loading insecure
  pieces may instead show as not fully secure while the browser
  upgrades or blocks them.)
- **A full-page warning:** close the tab and pick another site
  for this exercise; do not click through. At work, report it to
  IT instead (Module 3).
- **A managed work or school device:** the panel may reflect
  your organization's trust settings, including an internal
  issuer or inspection service. Note the issuer when Module 2
  opens certificates; do not click through anything to make the
  exercise match.
- **No padlock visible in Chrome:** that is normal. Chrome uses
  the sliders icon at the left of the address bar; click it and
  read "Connection is secure" in the panel.

## Check yourself

Before you finish, say these three sentences in your own words —
out loud or on paper:

1. "A secure connection means the channel to this exact address
   is protected in transit, tampering is detected, and the
   endpoint proved the private key for an accepted certificate."
2. "It does not mean the site is honest, its content is safe, or
   I reached the site I intended — reading the registrable domain
   and judging the request are my job."
3. "On a public website, 'Not secure' means I do not enter
   passwords or payment details there."

If all three feel obvious now, Module 1 has done its work. Next,
Module 2 opens the certificate itself.

---

</div>
