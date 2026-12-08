---
course: tls-certificates-basics
module: 5
moduleTitle: "Staying safe and next steps"
lesson: "5.2"
order: 14
title: "Your certificate checklist"
description: "The one-page summary to keep: reading any site, handling warnings, protecting your own site — and where to go next."
duration: "7:49"
videoId: "iWa8tsEfYbY"
exerciseTitle: "TLS & Certificates Basics — Module 5 Exercise"
---

**What you will learn:** the whole course gathered into a one-page checklist — how to read any site, what to do when a warning appears, what to confirm for your own website, and the habits that keep you safe — plus where to go next.

You have reached the last lesson. You now know the handshake, what a certificate proves, how browsers decide trust, what expiry does, and why a padlock is not a character reference. This lesson turns that into one page you can keep, in four parts — designed to be used, not memorized. No single item guarantees safety; together they reduce risk.

**Part A: reading any site.** Start with identity, not the padlock. Read the host right to left and find the registrable domain, as in Lesson 5.1: exactly the address you intended, nothing added? Then check its connection status. A padlock means TLS checks passed for that name and data is encrypted in transit. No padlock on a public website means plain HTTP, readable and alterable on the path — do not sign in, pay, or send personal information there. "Secure" describes TLS checks, not operator honesty.

When it matters — signing in, paying, personal information — open connection details from the icon left of the address bar, then the certificate. Each field answers a different question. Names covered: does it name your intended address? That is the phishing check. Expiry: browsers reject certificates outside their dates. Issuer: which authority vouched for domain control? Phishing DV normally passes the last two, so neither vouches for the operator. Check on first sign-in, unexpected addresses, manager silence, and high-value transactions.

**Part B: when a warning appears.** A warning means your browser could not establish a trusted identity for that name: expired or not yet valid, wrong name, revoked, or an untrusted issuer — including self-signed certificates and incomplete chains. It does not prove malice; misconfiguration is common. But identity is unverified; proceeding trusts whoever holds the key. On public websites, and always at work, stop: enter nothing, do not click through, arrive your own way. The narrow Lesson 3.3 exception is your own local device expecting a self-signed certificate. Proceed only when trust is independently established — expected connection, fingerprint verified independently — applicable policy permits, and the configuration is sound; prefer a trusted certificate. A private network or owning the device is not, by itself, sufficient justification. Never ignore a certificate warning without understanding and verifying its cause.

Two checks explain warnings without bypassing them. First, your clock: browsers compare certificate dates with your device clock, so a wrong date makes a good certificate look expired. Set date and time to automatic and retry — never match the clock to an expired certificate; a remaining warning still stops you. Second, scope: one site, or every site? Scope hints, never proves, because filters, captive portals, and TLS-inspecting tools can fail many sites at once. At work, report address, wording, time, and scope to IT.

**Part C: your own website.** Expiry outages grow from process vulnerabilities: manual renewal, one owner, unmonitored automation. The outage — visitors blocked, staff learning to click through warnings — is the risk. Three controls reduce it; none eliminates it. First, automatic renewal, such as ACME: software proves control and renews automatically. It fails quietly when DNS or firewall changes block the challenge, moves lose the job, or renewals never reach every server. Second, monitoring checks the served certificate from outside, alerting a named owner with a backup in time to act. Third, inventory hostnames, names, and expiries, and delete DNS for decommissioned services — a forgotten record can let an attacker claim your subdomain and obtain a valid certificate for it. Lifetimes are shortening: at most 200 days since 15 March 2026, 100 from March 2027, 47 from March 2029.

Five questions for your host or IT provider, from Module 4. One: Who renews our certificates, and is renewal automatic? Two: How will we know before one expires — who receives the alerts, by name? Three: Which addresses does our certificate cover? Four: What happens if renewal fails — who acts, and how quickly? Five: Can you show me the current expiry date and the renewal history? Each tests one control: ownership, monitoring, inventory, response, evidence. Treat answers as claims: demand the served expiry, history, and a test alert. Managed expiry is demonstrated, not described.

**Part D: staying safe.** Arrive your own way: bookmarks from known addresses, typed addresses, installed apps — not links or numbers in urgent messages. Use a password manager; treat silence as stop-and-verify. Turn on MFA. Any MFA helps against stolen, reused passwords, but typed codes and push approvals can be relayed live, so prefer phishing-resistant MFA where offered (Lesson 5.1). Layered checks — route, address, origin — mean one misreading need not decide the outcome. Residual risk remains: compromised devices or sites, malware, recovery tricks.

Where next? Practise: each exercise is short and browser-only — connection details, certificates, warnings, expiry, look-alike comparison. Slow practice builds reliability; repeat after browser updates. For depth, AkroSecure is developing a PKI course — PKI, public key infrastructure, is the certificate system behind this course. It remains in development; this course is its foundation.

Close where we began, each phrase honest. Encrypted
communication: observers on the path cannot read your data,
though destination metadata stays visible. Protected integrity:
tampering in transit is detected — not a promise that server
content is honest. Authenticated endpoints: the endpoint proved
its key for the domain you reached, when checks pass. And the
limit that keeps all three honest: none of this guarantees the
endpoint itself is secure, or that its operator is trustworthy —
a compromised server or a dishonest operator sits beyond the
channel's promise. Read the address, heed warnings, keep renewal automatic and monitored, arrive your own way — then the padlock is understood, not blindly trusted. Thank you for completing TLS and Certificates Basics. Keep your checklist close, and try the final questions.

## Keep this page

Print or save `TLS_Basics_Checklist.md` — the one-page version of the checklist built in this lesson. Keep a copy with your website records if you manage a site, so the expiry date, the alert owner, and the five provider questions live in one place.

## Check your understanding — final questions

**1. A site shows a padlock, but the address reads `harbour-bank-secure.example` while your bank's address is `harbourbank.example`. The certificate is valid. Should you sign in? Why or why not?**
<details>
<summary>Answer</summary>

no. The certificate authenticates `harbour-bank-secure.example`, a different registrable domain; its trusted issuer and future expiry do not change that. The padlock proves an encrypted connection to that look-alike name, not that the site is your bank. Leave, and arrive at `harbourbank.example` by your own route.

</details>

**2. Your browser shows a certificate warning for a work site, and a colleague says to click through because the deadline is near. What does the checklist say to do?**
<details>
<summary>Answer</summary>

stop. At work, do not enter credentials or proceed past the warning; the own-device exception does not apply to a work service you cannot independently verify. Set your clock to automatic, note the address, exact wording, and time, reach the service by your own route if you can, and report it to IT. A deadline does not verify an identity.

</details>

**3. Your organization's website certificate expires in 20 days. Using Part C of the checklist, what three things should already be true, and what should you confirm today?**
<details>
<summary>Answer</summary>

automatic renewal on, served-certificate monitoring alerting a named owner with a backup, and expiry date plus covered names recorded. Today confirm with evidence, not assurances: renewal scheduled, renewed certificate served on every hostname, failure owner and response time, and how you will verify the new served expiry — the five provider questions at work.

---

</details>

<div class="exercise-box">

## TLS & Certificates Basics — Module 5 Exercise

Module 5: Staying safe and next steps · Guided spot-the-difference

**Time:** about 10 minutes · **You need:** only this page. No websites to visit.

**Safety notes — read first**

- Never practise on a real phishing link. Do not search for one, and do not click links in suspicious messages "to see what happens".
- Every address in this exercise is fictional and ends in `.example`. These names cannot take you to a real bank. The panels below describe drawn teaching examples, the same panels shown in the Lesson 5.1 and 5.2 videos.
- If you ever receive a real message like the one described in Lesson 5.1, use the checklist instead of investigating the link: arrive by your own route, and report it at work.

---

## The scenario

Harbour Bank is a fictional bank. Its real web address — the one printed on its statements and saved in your bookmark — is:

**`harbourbank.example`**

One morning you receive a message: "Harbour Bank: unusual sign-in detected. Verify now to keep your account open." The message contains a sign-in button. Below are two panels. Panel A shows what you see when you arrive by your own bookmark. Panel B shows what the message button leads to. Both panels show a padlock. Your job is to decide which panel is the real bank, and why — using evidence, not the padlock.

## Panel A — arrived by bookmark

| What you see | Panel A |
|---|---|
| Address bar | 🔒 `https://harbourbank.example/signin` |
| Page heading | Harbour Bank — Sign in |
| Connection details | "Connection is secure" |
| Certificate — names covered | `harbourbank.example`, `www.harbourbank.example` |
| Certificate — issued by | Example Trust CA (fictional issuer) |
| Certificate — valid until | 14 March 2027 (fictional date) |
| Certificate type | Domain-validated (DV) |
| Password manager | Offers your saved Harbour Bank login |

## Panel B — arrived by the message button

| What you see | Panel B |
|---|---|
| Address bar | 🔒 `https://harbour-bank-secure.example/signin` |
| Page heading | Harbour Bank — Sign in |
| Connection details | "Connection is secure" |
| Certificate — names covered | `harbour-bank-secure.example` |
| Certificate — issued by | Example Trust CA (fictional issuer) |
| Certificate — valid until | 2 June 2027 (fictional date) |
| Certificate type | Domain-validated (DV) |
| Password manager | Offers nothing |

Notice what is the same: both pages look alike, both show a padlock, both certificates are valid and unexpired, and both were issued by the same fictional authority. In both, "Connection is secure" means only that TLS checks passed for the name shown. Notice what differs: the address, the names on the certificate, and the password manager's behaviour.

## Your tasks

Answer in your own words. Then check the answer key.

**Task 1 — Which is the real bank address, and why?**
Name the panel and the address. Give two pieces of evidence, say which is decisive for these panels, and note one thing that could still go wrong even on the real panel.

**Task 2 — What does each padlock actually prove?**
For Panel A and Panel B separately, state what the padlock and valid certificate prove — and what they do not prove.

**Task 3 — What would a password manager do on each panel, and why?**
Explain the difference in behaviour. What should you do when the manager stays silent on a familiar sign-in page?

**Task 4 — The three checks.**
List the three checks from Lesson 5.1 that settle this scenario, in the order you would use them. For each check, write what it shows in Panel B.

**Task 5 — If you had already typed your password in Panel B.**
List, in order, the first four things you would do. Include how you would reach the real bank, and what you would do about any other account that shares that password.

---

## Answer key

**Task 1 — Panel A, `harbourbank.example`, is the real bank address.**
Evidence: (1) its registrable domain matches the known address letter for letter; Panel B's registrable domain, `harbour-bank-secure.example`, is a different name containing reassuring words. (2) Panel A's certificate covers `harbourbank.example`; Panel B's covers only `harbour-bank-secure.example`. (3) The manager offers the login on A, nothing on B. Decisive here is the address against the independently known address from the statement, from which the bookmark was created — every other signal (design, padlock, valid certificate, same issuer, future expiry) appears on the fake. Limits: Panel A's DV certificate alone does not prove the operator is the bank; it authenticates the domain, and confidence comes from the known-address match. A real site can still be compromised, and a bookmark made from a phishing link would prove nothing.

**Task 2 — Both padlocks prove the same kind of thing, about different names.**
Each browser validated a chain to a trusted authority, confirmed the certificate names the shown address and is within its dates, and confirmed the server holds the matching private key. Panel A: data is encrypted and tamper-evident in transit to the key holder for `harbourbank.example`. Panel B: the same, to the key holder for `harbour-bank-secure.example`. Neither proves honesty or that the operator is Harbour Bank. DV shows control of the named domain was demonstrated at issuance; it asserts nothing about identity or intent. Panel B's certificate is genuine — for the wrong name. TLS protects data only in transit, so typing your password in Panel B hands it to the phisher over an encrypted connection.

**Task 3 — The manager offers the login on Panel A and stays silent on Panel B.**
Managers offer a login only when the address matches the saved address — often by registrable (base) domain, with stricter host/exact settings available. Panel A matches, so the login is offered; Panel B's domain differs, so nothing is offered. The manager compares addresses, not page design. Silence means stop-and-verify: close the tab, arrive by your own route, sign in there, and never copy the password in by hand — that bypasses the check. Limits: silence alone does not prove a fake (locked vault, changed sign-in address), and an offer alone does not prove safety (saved address must have been correct; base-domain matching may include subdomains; a compromised real site can receive autofill).

**Task 4 — The three checks, in order.**
1. **Arrive by your own route.** Ignore the message button and its numbers; use your bookmark or type `harbourbank.example`. This removes the attacker's chosen link — Panel B was reached by trusting the message. Still read the address, since a mistyped address can reach a look-alike.
2. **Read the address right to left, then letter by letter.** The registrable domain `harbour-bank-secure.example` is not `harbourbank.example`. Right-to-left reading also defeats subdomain placement (`harbourbank.example.secure-login.example` belongs to `secure-login.example`). It cannot separate true homographs — hence check 3.
3. **Let the manager and certificate confirm the name.** The manager offers nothing; the certificate covers `harbour-bank-secure.example`. Trusted issuer and future expiry pass on the fake, so the name match settles it. A valid certificate for the wrong name confirms the wrong site.

Any order putting "do not use the message link" first is acceptable. All three checks agree, while each padlock authenticates its own domain and cannot choose between them.

**Task 5 — Act quickly, in this order.**
1. Reach the real bank your own way, on a device you trust — bookmark from a known address, typed address, or installed app. Never return via the message link. If you downloaded or ran anything, tell IT or seek trusted help before recovering on that device.
2. Set a new, unique Harbour Bank password; assume the typed one is exposed, even if Panel B showed an error. Sign out other sessions where offered — password changes do not always end open sessions — and check activity, sign-in methods, and recovery details.
3. Change reused passwords everywhere, starting with email (it resets other accounts), and turn on MFA, preferring phishing-resistant options. Reuse is the vulnerability; multi-account takeover is the risk.
4. If card or banking details were shared, call the number on your card or statement. At work, tell IT what you entered and when, keeping the message until advised. In Canada, fraud can be reported to the Canadian Anti-Fraud Centre.

## What to take away

Panel B broke no encryption and forged no certificate. It registered a similar name, obtained a genuine certificate for it, and copied the page. The attack exploited human reading, not cryptography: expecting a padlock to vouch for the operator was the vulnerability; credential theft and takeover were the risk. Defence is layered — your own route denies the attacker your destination, right-to-left reading identifies the registrable domain, and automated address checks stop you where eyes cannot, including identical-looking characters. Keep the Lesson 5.2 checklist beside you, and this scenario becomes a routine check instead of a trap.

---

</div>
