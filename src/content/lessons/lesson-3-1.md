---
course: tls-certificates-basics
module: 3
moduleTitle: "How your browser decides to trust"
lesson: "3.1"
order: 7
title: "Chains of trust in plain words"
description: "Leaf, intermediate and root: how your browser follows signatures back to an issuer it already trusts."
duration: "7:34"
videoId: "voCwq0gDNbo"
---

**What you will learn:** how your browser decides whether to believe a website's certificate — by following a short chain of signatures up to an authority it already trusts.

In Module 2, a certificate was an ID card for a website: it names
the site, carries dates, and is signed by a certificate authority
— a CA. Why should your browser believe that signature? Anyone
can print an ID card. What makes one card good evidence of
identity, and another not evidence at all? The answer is a
chain — a short chain of trust — and in this lesson we follow
it, link by link.

Start with the certificate the website presents: the leaf
certificate — leaf, like the end of a branch, because it sits
at the end of the chain. It is Module 2's ID card: names,
validity dates, and a signature. But notice whose signature.
The leaf is usually signed not by the famous authority at the
top, but by a middle authority, an intermediate CA.

An intermediate CA works under a higher authority. It holds its
own certificate, signed by the authority above it. So the chain
has two links: the leaf, signed by the intermediate; the
intermediate, signed by someone higher — the root CA, whose
certificate is the root certificate. Real chains sometimes have
two intermediates; the idea is the same, with one more link.

Here is the whole chain in one picture. The leaf is signed by
the intermediate; the intermediate, by the root. And the root?
The root signs itself. That sounds odd, but it is the key to
the system. A root is not trusted because somebody vouched for
it, but because your browser or device already carries it on a
built-in list of trusted roots — a root store, or trust store —
installed before you ever visited the site.

That gives the root a different job from the other two
certificates, and the distinction matters. The leaf and the
intermediates are certificates in the validated path: your
browser checks each one — its signature, its dates, what it is
allowed to do. The root in the store is a trust anchor: the
starting point validation is configured to trust. The browser
does not verify the anchor the way it verifies the path
certificates; it trusts it because a root program put it there
under published rules. Trust in the chain flows from that
configured starting point, link by checked link.

Think of it as a letter of introduction. A stranger's letter
saying "please trust this person" proves nothing alone. Signed
by someone you already trust, it carries weight — but only
about one narrow claim: that the signer made that introduction,
after the signer's required checks. It says nothing about
whether the stranger is honest. The chain's claim is just as
narrow: a valid chain proves a CA under a trusted root issued
this certificate for these names and this public key, after
the checks required at issuance. It does not prove the site is
honest, well run, or uncompromised today. Your browser does
not know the website; it knows the roots on its list. So it
checks each signature up the chain, and whether that root is
listed. If every answer is yes, the letter holds — for the
narrow claim it actually makes.

Why the middle link at all? Why doesn't the root sign every
certificate directly? Two reasons. Safety: the root's key is
the most valuable secret a CA owns, so it stays offline —
disconnected, heavily guarded — used only rarely, to sign
intermediates. Delegation: intermediates do the day-to-day
issuing. If one is compromised or retired, that link can be
withdrawn — revoked and distrusted by browsers — without
replacing the root. A serious incident response, not a routine
switch, and it protects people only once their browsers learn
of it. Still, it beats replacing a root.

So what does your browser check? Four checks on the
certificates, plus one live proof. Signatures: each link must
really have been signed by the link above it. Dates: the leaf
and each intermediate must be in their validity periods, by
your device's clock. The anchor is handled differently: root
certificates carry end dates too, but root programs replace
aging roots well before expiry, so anchor expiry is managed by
the program — it is not a check you ever perform. The name: the leaf must cover the exact
address you typed. The destination: the browser must build a
path to a root on its trusted list — the server usually sends
the leaf and intermediates; the root comes from the browser's
own list. The live proof matters because a certificate is
public: anyone can copy one. So the server must prove it holds
the private key matching the leaf, by signing part of that
specific connection. A copied certificate without the key
fails. The browser also consults the revocation records it
holds, though coverage has real limits, as the next lesson
explains. Pass, and the connection proceeds; fail, and you get
a warning. Passing verifies an identity claim and a key — not
that the site's content is truthful or its operator honest.

One honest detail about that list: there is no single list for
the whole internet. Chrome, Firefox, Microsoft, and Apple each
keep their own; they largely agree, and root programs require
CAs to meet industry requirements and pass audits to stay
included. Inclusion is a policy decision by the program, and
programs manage the whole lifecycle: they add new roots,
replace aging ones before their end dates arrive, and remove
or distrust roots and CAs that break the rules — sometimes
trusting certificates issued before a cutoff date while
refusing newer ones. None of that is your job as a visitor;
it is why the list can be trusted as a starting point without
being a promise about every certificate beneath it. But inclusion means accepting a CA as a trust anchor
— not a promise that every site holding its certificate is
beyond question. Organizations can also add an internal root
to devices they manage: that is how intranet sites load
cleanly on work laptops, while the same certificate warns,
correctly, on your personal phone, never configured to trust
that root. Trust here means "configured to trust". The
beginner-accurate version is enough: your browser or device
comes with a built-in list, and the path must end at one of
its roots — or at an internal root your organization added.

The takeaway: your browser believes a certificate because the
chain ends at an anchor it was configured to trust — and it
checks every certificate on the way there. And when a check fails, your browser stops and shows a warning
page. Those warnings are not random: each names the family of
check that failed, though one code can have several causes
behind it. In the next lesson, we decode them.

## Notice this (1 minute)

Open any website's certificate viewer, as you did in the Module 2
exercise, and look for the chain. Browsers usually show it as a
short list or tree: the site's certificate at one end, one or more
intermediates in the middle, and a root at the top. You do not need
to understand every field. Just notice that the chain is there,
exactly as drawn in this lesson — and that the root at the top is
the one your browser already held, not one the site sent you.

## Check your understanding

**1. In the chain, who signs the website's leaf certificate, and who
signs that signer's certificate?**
<details>
<summary>Answer</summary>

an intermediate CA signs the leaf, and the root CA signs
the intermediate's certificate. The root signs itself. In your
browser's store it acts as a trust anchor — trusted because a
root program configured it there, not because it passed the same
checks as the leaf and intermediate, which are the certificates
in the validated path.

</details>

**2. Why do intermediate CAs exist?**
<details>
<summary>Answer</summary>

so the root's key can stay offline and heavily guarded,
used only rarely, while intermediates do the day-to-day issuing. If
an intermediate is compromised or retired, it can be withdrawn —
revoked and distrusted — without replacing the root every browser
carries, though withdrawal protects people only once their
browsers learn of it.

</details>

**3. Name the checks your browser runs, and say what passing them
does not prove.**
<details>
<summary>Answer</summary>

the signatures verify link by link; the leaf and each
intermediate are inside their validity dates by your device's
clock; the leaf covers the exact address you typed; the browser
can build a path to a root it is configured to trust; and the
server proves it holds the private key matching the leaf.
Passing proves an identity claim and a key — a CA under a trusted
root issued this certificate for these names. It does not prove
the site is honest, well run, or uncompromised.

---

</details>
