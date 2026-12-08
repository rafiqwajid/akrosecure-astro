---
course: tls-certificates-basics
module: 5
moduleTitle: "Staying safe and next steps"
lesson: "5.1"
order: 13
title: "The padlock is not a character reference"
description: "Phishing sites hold valid certificates too. The checks that actually tell you a site is the real one."
duration: "7:11"
videoId: "IjZoSi41lZM"
---

**What you will learn:** why a phishing site can show a padlock, how look-alike addresses work, the checks that actually tell you a site is the real one, and what to do if you entered your password on a suspect site.

Look at these two windows. Both show a padlock, and each connection would be called secure. Only one is the real bank. If the padlock cannot tell them apart, what can? The address, read as the browser reads it, and how you arrived. Here, "secure" means only that TLS checks passed for the name shown. It never means the operator is honest.

Reminder from Module 2: a certificate binds a public key to domain names. These are domain-validated, or DV: the authority checked that the applicant demonstrated control of each name, usually by an automated challenge. DV says nothing about the organization or the operator's intent, and control was checked at issuance — a name can later be sold or compromised. Phishing impersonates a trusted party to trick you into revealing credentials, approving a sign-in, paying, or running malware. A phisher controls their look-alike name, so they pass the DV check and routinely obtain a valid certificate. The padlock then authenticates an encrypted connection to that domain; it says nothing about honesty. In late 2019, the Anti-Phishing Working Group (APWG) found that 74% of tracked phishing sites used HTTPS — free certificates on created sites, and encryption already on hacked sites.

Compare `harbourbank.example` with `harbour-bank-secure.example`. The bank's name is visible, so a glance reassures. But the registrable domain — the name actually registered — is `harbour-bank-secure.example`, controlled by its registrant. Words like "secure" or "login" prove nothing; the registrant chose them.

Smaller tricks swap or drop letters, or change the ending. "r n" can read as "m"; "1" can pass for "l". A homograph is a character from another alphabet that can look identical to a familiar letter while differing to the computer; browsers often show suspicious international names as punycode beginning `xn--`, a stop signal. Placement misleads too: in `harbourbank.example.secure-login.example`, the trusted name is a subdomain. Read from the right — the registrable domain is `secure-login.example`, whose owner can create any subdomain. Words after the first slash are likewise owner-chosen.

Read the host — between `://` and the first slash — right to left, label by label. Find the registrable domain: the public suffix (`.example`, or a two-label suffix like `co.uk`) plus one label. Check that name letter by letter, and that anything before it is an expected subdomain such as `www`. This catches added words and swapped letters, but cannot distinguish a true homograph, so it is one layer, not the whole defence. Unsure of the real address? Stop. Do not guess from the page, which may be the fake.

Second, check how you arrived. If a message urged action, ignore its link, button, and phone numbers. Go yourself: a bookmark created from a known address, an address you type, or the installed app — not a search result or sponsored link an attacker can buy or imitate. Check for the alleged problem inside your account; if still unsure, call the number on your card. Your own route removes the message's trust from the chain.

A password manager adds an automated check: it offers a login only when the address matches the saved address — in many products by registrable domain, so subdomains may also match, depending on settings. A look-alike domain does not match, so it stays silent. Treat silence as stop-and-verify: close the tab, arrive your own way. Silence does not prove a fake, nor an offer prove safety — the saved address must have been right, and a real site can be compromised. Copying by hand bypasses the check. Passkeys go further. Each passkey credential is scoped to a relying party identifier — the domain it belongs to, which may be the registrable domain itself, covering that domain and its subdomains. Before the authenticator will sign, the browser validates the page's origin against that identifier, and the service checks the origin again on its side. A look-alike domain carries a different identifier, so it cannot elicit a valid authentication — though recovery tricks and payment fraud remain separate risks.

Still unsure? Open connection details from the icon left of the address bar and read the names the certificate covers. Ask not "is it valid?" but "does the covered name match the address I intended, letter for letter?" A look-alike's certificate is usually valid for the look-alike name, with trusted issuer and future expiry — so issuer and expiry cannot vouch for the operator. The name match is the phishing check.

Already typed your password on a suspect site? Assume it is exposed, even if the page showed an error. On a device you trust, reach the real service your own way and set a new, unique password. Sign out other sessions where offered — a password change does not always end open sessions — and check for added sign-in methods or recovery addresses. Change reused passwords everywhere, starting with email, which resets other accounts. Turn on MFA, preferring a phishing-resistant option: some phishing relays the real sign-in live, and typed codes or push approvals can be relayed with it. Reuse is the vulnerability; takeover is the risk. Shared bank or card details? Call the number on your card. At work, tell IT what you entered and when.

Remember the padlock honestly. When TLS checks pass, it authenticates an encrypted connection to the named domain and protects data in transit to that domain's server — which still receives what you send, so endpoint trust remains your judgement. Your checks: your own route, the registrable domain read right to left, and automated origin checks. Never treat a padlock as proof of who runs a site without verifying the address and how you arrived. Next, the one-page checklist.

## Try it now (3 minutes)

Do not search for a real phishing site. Instead, practise the reading habit safely. Write down — on paper or in a note — the exact web addresses of two services you use often, copying them from a bank card, a statement, or a bookmark you already trust. Then compare each address with the Module 5 exercise panels. Notice how your eye wants to skip the ending and any extra words. That slow, right-to-left read is the skill. The guided exercise for this module gives you two full panels to compare.

## Check your understanding

**1. A phishing site shows a padlock and a valid certificate. Has the certificate system failed?**
<details>
<summary>Answer</summary>

no. A domain-validated certificate shows the applicant demonstrated control of that domain name at issuance, and the browser confirmed the server holds the matching private key for that name. The scammer controls the look-alike name, so its certificate is valid. The certificate authenticates the domain, not the operator's honesty or identity.

</details>

**2. You receive a message saying your bank account needs urgent verification, with a button to sign in. What is the safe way to check?**
<details>
<summary>Answer</summary>

do not use the button, link, or phone numbers in the message. Close it and reach the bank by your own route — a bookmark created from a known address, the address you type, or the bank's app. Check for the problem inside your account, read the registrable domain right to left before signing in, and call the number on your card if still unsure.

</details>

**3. On a familiar-looking sign-in page, your password manager does not offer your saved login. What should you do, and why?**
<details>
<summary>Answer</summary>

stop and treat the silence as a stop-and-verify signal. Managers offer a login only when the address matches the saved address, often by registrable domain, so a look-alike gets nothing. Silence alone does not prove a fake, and an offer alone would not prove safety. Close the tab, arrive by your own route, and do not copy the password in by hand.

---

</details>
