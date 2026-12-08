---
course: tls-certificates-basics
module: 2
moduleTitle: "What a certificate is"
lesson: "2.2"
order: 5
title: "Who issues certificates"
description: "Certificate authorities, the domain-control check behind every certificate, and why your browser trusts some issuers."
duration: "6:23"
videoId: "JOSpSM8YVAA"
---

**What you will learn:** what a certificate authority is, what it checks before issuing, and why your browser trusts some issuers — including why a valid certificate does not prove honesty.

Last lesson, the certificate named its issuer — the
organization that carried out the required checks and
signed the card. Who gets to do that? Anyone could print
an ID card. What makes one issuer's signature worth
believing, and another's worthless? That is this lesson.

The issuers are called certificate authorities, or CAs for
short. A CA validates applicants under the rules for the
kind of certificate requested, then issues the certificate.
Publicly trusted CAs — the ones your browser accepts — must
follow the CA/Browser Forum Baseline Requirements, the shared
rulebook CAs and browser makers maintain together, plus the
root-program rules of the browser and operating-system
vendors that include them. The rules cover validation, signing-key protection, and
regular audits. A root program can restrict or remove a
CA's trust for breaking them — sometimes for new
certificates after a cutoff date.

So what does a CA actually check? For the standard
certificate in this course, the check is called domain
validation. The CA makes the applicant
demonstrate control of each domain name at the time of the
check. It might ask the applicant to place a CA-supplied
random value where someone able to change the domain's DNS
records or website could put it: in DNS, or in a file on the
website. That ability is evidence of control at that moment
— normally by the owner, or a host acting for them. It is
not proof of legal ownership, and control can later change.
CAs also corroborate from multiple network viewpoints, so
a local network trick is harder to pass off as control.
Notice the limit: control of the address. Not the owner's
identity in any deep sense, and certainly not their honesty.
A scammer who controls a look-alike address can pass this
check for their own address, quite legitimately.

Now, why does your browser believe the signature? Your
browser or operating system carries a trust store — often
called the root store — of trust anchors maintained by its
root program. The browser builds a chain from the site's
certificate, through any intermediate CAs, to a trust
anchor in that store, and checks signatures, names, dates,
and permitted uses. If those pass, the connection is shown as secure. If
the chain does not lead to a configured anchor, the
browser cannot verify who it is talking to, so it warns.
The encryption could still be sound; the warning is about
unverified identity. The anchor itself is trusted by
configuration, not by passing the same checks as the
certificates in the chain — Module 3 explains that
distinction, and how root programs add, replace, and remove
anchors over time.

Here is a consequence that surprises people. In general,
any CA trusted for website certificates in that store can
issue a certificate for any domain. Your bank and a small
blog might use different issuers, and either could switch
tomorrow; the browser expects no particular issuer for a
particular site. The system's strength therefore depends
on every trusted CA's practices — validation, key
protection, and incident response. That weakest-link
property is real, and two mitigations matter. First, CAA
records: an owner can publish a DNS record listing which
CAs may issue, for example: maple-books.example CAA 0
issue "letsencrypt.org". Public CAs must check CAA before
issuing, with narrow rulebook exceptions, so a compliant
CA not listed must refuse. CAA
reduces mis-issuance risk; it cannot stop a compromised CA
that ignores the rules. Second, Certificate Transparency:
new publicly trusted certificates are recorded in public,
append-only logs anyone can audit. IT teams monitor those
logs for unexpected certificates, so mis-issuance can be
detected and challenged. CT detects; it does not prevent
issuance.

One more practical point: price and validation type do
not set encryption strength. Browser and server negotiate
the TLS protection, and the same modern encryption is
available free or paid. Paid offers may bundle support or
management tools. Let's Encrypt, a nonprofit CA, issues
domain-validated certificates at no charge. In hosting
panels you may also see OV and EV. OV, Organization
Validation, means the CA verified the organization exists
— legal name and address — as well as domain control. EV,
Extended Validation, adds stricter checks of legal,
physical, and operational existence, and of the requester's
authority. Neither proves a site is honest, well run, or
secure. Browsers removed EV's special address-bar display
in 2018–2019, so the address-bar indicator looks the
same; organization
details remain inside the certificate. What you see is
about the connection, not a league table of websites.

So keep three ideas. First, the check: a CA verifies
control of the address at check time before signing.
Second, the store: in general any trusted CA can issue
for any site — which is why owners narrow issuance with
CAA and watch Certificate Transparency logs. Third, the
limit: control is not character, and neither OV nor EV
grades honesty, so a valid certificate and a secure
indicator can sit on a dishonest site. Next, why certificates expire.

## Notice this (1 minute)

In the certificate viewer from Lesson 2.1, look at the "Issued by"
line and say the issuer's name to yourself. Then open a second,
unrelated site and look again. The issuers will often differ —
different trusted authorities, same secure indicator. That is the system
from this lesson, working exactly as designed. The full Module 2
exercise comes after Lesson 2.3.

## Check your understanding

**1. What does domain validation prove — and what does it not
prove?**
<details>
<summary>Answer</summary>

it proves the applicant could demonstrate control
of the domain name at the time of the check, for example by
placing a random value in DNS or on the website. It does
not prove legal ownership, who the owner really is in any
deep sense, or honesty — which is why a scammer's own
look-alike site can hold a valid certificate.

</details>

**2. A website switches from one trusted CA to another. Will
visitors' browsers still accept its certificate? Why?**
<details>
<summary>Answer</summary>

usually yes. Browsers trust CAs in their trust
store to meet the same minimum rules; trust does not bind
one issuer to one site. The exception is the owner's own
CAA record: if it lists only the old CA, the new CA must
refuse until the record is updated.

</details>

**3. A site presents a certificate from an issuer your browser has
never heard of. What happens?**
<details>
<summary>Answer</summary>

the browser shows a warning instead of loading the
site normally. The certificate's chain does not lead to a
trust anchor in the browser or system store, so the browser
cannot verify the issuer — even if the certificate is well
formed and the encryption could be sound. Module 3 decodes
that warning.

---

</details>
