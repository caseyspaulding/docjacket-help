---
sidebar_label: E-Signatures
sidebar_position: 10
description: Whether you need DocuSign with DocJacket (you don't — e-signature is built in), plus how to review e-signature requests and track signer completion across every document on a transaction.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/esignatures -->
<!-- Source: docs/documents/esignatures.md -->

# E-Signatures

The **E-Signatures** page gives you one place to review signature requests and signing progress. However you spell it — e-signature, esignature, e-sign, or electronic signature — this is where DocJacket tracks documents you've sent to be signed.

## Do I need DocuSign?

However you spell it — DocuSign, Docu-Sign, or docu sign — the answer is the same.

No. E-signature is built into DocJacket — there is no separate service to buy, connect, or
sign into, and no per-envelope fee from a third party. You send a document for signature
from a transaction or as a form packet built from your office's approved templates, and
signers complete it in their browser without creating an account.

See it end to end:

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxhq395p05m9m5212ajnrgpb?embed_v=2"
    title="Send a document for e-signature, step by step"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

If your brokerage still sends some paperwork through another service, a mixed setup keeps
working. Completed documents emailed in from **DocuSign**, **Dotloop**, **SkySlope**,
**zipForms (Lone Wolf)**, or **CTM eContracts** are recognised as coming from that service
and can be filed to the right deal from the transaction's
[Email tab](../messages/inbox.mdx).

Signature requests can come from a transaction document or from a form packet built from office-approved templates. The E-Signatures page tracks requests across statuses such as pending, partially completed, completed, cancelled, declined, or expired.

## What you see

The list includes:

- Document name
- Related transaction address
- Signature status
- Number of signers
- Completion progress
- Created date

Rows show whether a request has expired. Pending and partially completed requests can be cancelled from this page.

## Cancelling a request

Pending or partially completed requests can be cancelled from the E-Signatures page. Completed requests remain as signed records.

## Document requests vs form packets

Use a document-level Signature Request when you already have the exact PDF in the transaction Documents tab and only need to send that document for signing.

Use an approved form packet when you want DocJacket to assemble one or more reusable office forms, autofill transaction data, collect any remaining agent-entered fields, and send the packet for signing.

The setup is different:

- Uploaded document requests are started from a document row action.
- Office-approved form packets are started from the transaction **Documents > Forms & signatures** subtab.
- Form packets need an office for the deal and at least one published template for that office. If you have only one active office, DocJacket uses it when the deal has none. Without a designated broker on the office's **Branding** tab, the PDFs have no broker footer.

## Related docs

- [Signature Requests](./signature-requests.mdx) explains how to send a document for signature from a transaction.
- [Approved Form Templates](./approved-form-templates.md) explains how to build reusable office forms.
- [Form Packets](./esignature-form-packets.md) explains how to send approved forms for signature.
- [Offices](../settings/offices.md) explains where office-approved forms and the broker of record are managed.
