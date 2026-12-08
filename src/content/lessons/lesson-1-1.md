---
course: tls-certificates-basics
module: 1
moduleTitle: "Why HTTPS matters"
lesson: "1.1"
order: 1
title: "What happens when you visit a website"
description: "The five steps your browser takes between you typing an address and the page appearing — and where HTTPS fits in."
duration: "5:54"
videoId: "Kkz_FsVMDGc"
---

**What you will learn:** the five steps your browser takes between you typing an address and the page appearing — and where HTTPS fits in.

You type a website address, press Enter, and the page appears —
usually in under a second. It feels like one step. It is actually
five, and the fourth — the handshake — is why this course exists.

**Step 1: the address.** The text you type — something like
`www.example.com` — is a hostname: a human-friendly name for a
website. Computers route traffic by numbers, called IP addresses, so
your browser first translates the name into a number.

**Step 2: the lookup.** That translation is done by DNS, the Domain
Name System — the internet's phone book: give it a name, it returns
the number. Your computer remembers recent answers for a while, which
is why repeat visits feel instant. With the number in hand, your
browser knows where to go. Notice what DNS has not done: it says
where to connect, not whom to trust. A wrong or manipulated answer
could point your browser at the wrong computer. Catching that is the
handshake's job in step 4.

**Step 3: the connection.** The number reaches a server or service
front door — many sites can share one number, so the number alone
does not identify the site. Your browser opens a connection using
rules called TCP: like dialling and hearing the other end pick up.
Nothing has been said yet, but the line is open.

**Step 4: the handshake.** Before any page content travels, your
browser and the server hold a short opening conversation called the
TLS handshake. TLS — Transport Layer Security — is the technology
behind the "S" in HTTPS: Secure as in a secure channel, not a secure
website. The handshake does two linked jobs. First, the two sides
establish keys so the conversation, in transit, is visible only to
the endpoints — your browser and the endpoint it connected to, which
may be the site's server or a service acting for it, such as a
content delivery network — and tampering in transit is detected.
Second, that endpoint proves it holds the private key matching a
certificate your browser accepts for the exact address you asked for.
A certificate alone proves little, because certificates are public;
the proof is the matching private key. Module 2 explains certificates
and how your browser decides to believe one. For now: check identity
before trusting privacy. The handshake protects the journey between
endpoints, not data on a compromised device or server — Lesson 1.2
draws that boundary.

Plain HTTP — loading pages without TLS — is like a postcard: anyone
with access to the path can read it and change it undetected. Whether
anyone does depends on who can observe that path: the weakness is
constant, the risk varies. HTTPS is like a sealed, tamper-evident
envelope. But the envelope has limits. The network still sees the
destination it must deliver to, plus clues such as timing and amount
of data, and often the site name from the lookup or setup unless
those are separately encrypted. And the site itself opens the
envelope: encryption hides what you send from observers, not from
the recipient. This protected path is now the norm: Google's
Transparency Report puts about 95% of pages loaded in Chrome on
Windows over HTTPS (week of 8 November 2026).

**Step 5: the page.** With the handshake complete, your browser asks
for the page itself. (On repeat visits, browsers can overlap a
little of this with the handshake using early data; the five steps
describe a first, full connection.)
It sends a request — "please send me this page" — and the server sends
the page back: the text, the images, and the instructions for laying
them out. Your browser assembles all of it on your screen. A modern
page is rarely one file or one address: your browser may fetch dozens
of pieces — images, scripts, fonts — from the site and from services
such as content delivery networks. Each HTTPS connection runs its own
handshake; no single handshake covers the whole page. If an HTTPS
page tries to load a piece over plain HTTP, the browser upgrades it
to HTTPS or blocks it rather than fetching it readable. So the
handshake protects data on each protected connection — not the safety
of the content delivered. Those requests and responses use rules
called HTTP; HTTP inside a TLS connection is HTTPS.

So here is the whole journey in one breath. Your browser turns a name
into a number, opens a connection, holds a handshake that checks the
endpoint's identity for that address and sets up protected
communication, and only then loads the page. A secure-connection
indicator means step 4 succeeded for that connection — a report about
the channel, not a verdict that the site is honest or its content
safe. Next, what that protection covers, and what it does not.

## Try it now (2 minutes)

Open example.com. At the left end of the address bar is a small icon —
a padlock in Edge and Firefox, sliders in Chrome. Click it.

You should see a small panel telling you about the connection — wording
like "Connection is secure". Read that line as shorthand for "the
channel to this address is protected", not as "this site is safe".
That one line is the visible result of the handshake from step 4. Notice the panel also leads to the site's certificate. Just note it is
there; Module 2 opens it properly.

*Icons and wording vary by browser and version; the control is always
at the left end of the address bar. Chrome: sliders icon → "Connection
is secure". Edge: padlock/site-information icon → "Connection is
secure". Firefox: padlock → "Connection secure".*

## Check your understanding

**1. Put these in the order they happen: the page loads; you type the
address; the TLS handshake; the browser looks up the IP address; the
connection opens.**
<details>
<summary>Answer</summary>

you type the address, the browser looks up the IP address
(DNS), the connection opens, the TLS handshake runs, and only then does
the page load.

</details>

**2. What two jobs does the TLS handshake do?**
<details>
<summary>Answer</summary>

it establishes keys so the conversation is protected in
transit — visible only to the endpoints, with tampering detected —
and the endpoint proves it holds the private key matching a
certificate your browser accepts for that exact address. The
certificate alone is not the proof; the matching private key is.

</details>

**3. Your browser says "Connection is secure." What does that tell you —
and what does it not tell you?**
<details>
<summary>Answer</summary>

it tells you the handshake succeeded for that connection —
the channel is protected in transit and the endpoint proved it holds
the private key for a certificate your browser accepted for that
address. It does not tell you the website itself is honest, its
content is safe, or that data is safe on a compromised device or
server. That distinction is the subject of Lesson 1.3.

---

</details>
