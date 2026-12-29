---
sidebar_label: Signature Requests
sidebar_position: 7
description: Send DocJacket documents for e-signature and track each request's status — sent, viewed, and signed — right from the transaction.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/signature-requests -->
<!-- Source: docs/documents/signature-requests.mdx -->

# Signature Requests

Signature Requests let you send transaction documents for e-signature directly from DocJacket. This is how you send a document for electronic signature (esignature / esign) — request a signature, and the sent request stays tied to the transaction, so your team can track who has signed and which signed PDF came back.

This page covers sending an existing uploaded document. To send reusable office-approved forms, use the transaction **Forms & signatures** subtab and see [Form Packets](./esignature-form-packets.md).

Watch it first, then follow the steps below:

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

## Sending a document for signature

1. Open a transaction
2. Go to the **Documents** tab
3. Find the document that needs signatures
4. On the document's row, click the pen icon (hover text: **Send for Signature**). It only shows on a document that has no signature request yet.
5. The **Send for Signature** drawer opens
6. Add signer name, email, and role
7. Add more signers if needed
8. Turn on ordered signing if signers must sign one at a time
9. Click **Send for Signature**

When a document has transaction contacts available, DocJacket can suggest signers so you do not have to retype every recipient.

## Place signing fields on the document

Before you send, you can place the signature, initials, date, and text boxes where each signer should sign.

1. In the **Send for Signature** drawer, find the document name at the top. Under it, click the **Place fields** link.
2. The **Place signing fields** screen opens with the document's pages.
3. Under **Signer**, pick who the next box is for. On a document in a deal, each signer in the drawer has a button (the signer's number and name). On a contact's file or a File Library file, **Signer 1** is the contact and **Signer 2** countersigns, for example you.
4. Under **Add a field**, pick a tool: **Signature**, **Initials**, **Date signed**, or **Text**.
5. Click the page where the box should go. Drag a box to move it, or drag its corner to resize it. A **Text** box has a **Label** you can fill in, for example "License number". When a box is selected, a **Required** tick box and a **Delete field** button appear.
6. Click **Save**.

Each box belongs to the signer chosen when you placed it, and each signer gets only the boxes placed for their number. **Suggest fields** (when it shows) adds signature, initials, and date boxes where the PDF has blanks. Nothing is saved until you click **Save**.

### Suggest fields with several signers

On a document in a deal, add your signers with their roles (for example **Buyer**, **Seller**, or **Listing Agent**) before you click **Suggest fields**. DocJacket matches the labels printed on the form to those roles, for up to six signers, so each buyer, seller, and agent gets their own boxes. Two signers with the same role are filled in list order: the first **Buyer** in your list gets the first buyer's lines.

- A box for someone who is not in your signer list is left out, and the message says which. Add that signer, then suggest fields again.
- A box whose label names nobody goes to the first signer. A date beside a signature line goes to that line's signer.
- A line that names two people (for example "Seller or Seller's Broker") is left out. Place that box by hand.
- Agent and broker are separate roles, as are escrow agent and title company. When nobody in your list has the role printed on a line, a signer with the similar role gets it, unless they already sign another line.
- If no signer has a role, boxes go by signer number.

Check every box before you send. On a contact's file or a File Library file there are two signers: the signer and a countersigner.

For a document-level request, signer roles are simple labels. They do not need to match approved-form template roles.

## Can I send a signature request for a contact instead of a deal?

Yes. You can send a PDF for signature from a contact's record, with no deal involved. A common use is a transaction coordinator sending an agent's MSA or onboarding agreement.

1. Open the contact
2. Go to the **Files** tab
3. **Upload** the PDF
4. On the file's row, click the pen icon (hover text: **Send for Signature**)
5. The drawer opens with the contact's name and email already filled in as a signer
6. Click **Add Signer** to add anyone else, for example yourself to countersign
7. Tick **Require signers to sign in order** if signers must go one at a time. Later signers are emailed only after the previous one signs.
8. Click **Send for Signature**

The file's row then shows **Out for signature · 0 of N signed**. When everyone has signed, a copy is saved on the contact's **Files** tab, labelled **Signed copy**, and each signer is emailed a copy. A file that has been sent for signature can't be deleted.

### Send a PDF from your File Library

If you send the same PDF to many contacts, upload it once to **Settings › Emails & Alerts › File Library** and send it from there. For example, upload your agent agreement or MSA once, then send it to each new agent from their contact.

1. Open the contact and go to the **Files** tab
2. Click **Send from File Library** (next to **Upload**)
3. In the **Send from File Library** dialog, click a PDF. Only PDFs are listed.
4. The PDF is copied onto the contact's **Files** tab as a new file, and the **Send for Signature** drawer opens with the contact already filled in as a signer
5. From here it works the same as an uploaded file: add signers, tick **Require signers to sign in order** if needed, and click **Send for Signature**

Your File Library original is not changed. Each send uses the contact's own copy.

To send a document that belongs to a deal, use its **Documents** tab as described above.

## Tracking status

After a Signature Request is sent, the Documents tab shows signature status on the related document. Open the status view to see signer progress, viewed dates, signed dates, declined dates, and pending recipients.

From the status view, you can resend a reminder or cancel a pending signer request when allowed.

You can also ask Sofia, *"Who still has to sign?"* See [Who still has to sign?](../ai-features/ask-ai-assistant.mdx#who-has-signed).

## Sending a document again

A document goes out for signature once. While it has a request that is open or signed, DocJacket refuses to send it again, so signers don't get duplicate emails. To send it again, for example to add a signer, cancel the open requests first, then send. If someone has already signed, upload the revised copy as a new document and send that.

If a signer's email did not go out, use **Resend** for that signer in the status view instead of sending the document again.

## What happens when a signer signs

For a request sent from a document row, when a signer finishes DocJacket emails the person who sent the request. If that person is no longer an active user, the email goes to the deal's assigned user, then an Owner, then the oldest active user in your organization. There is one email each time a signer completes and one more when everyone has signed.

When the last signer finishes:

- The document's row on the **Documents** tab changes from an `N/M signed` chip to a **Signed** chip.
- A **Download Signed PDF** button (a green check icon) appears on that row.
- The signed PDF replaces the file on the same row, saved as a new version labelled **Signed copy**. The unsigned original stays in the document's version history.

Signing does not change **Documents Needed** by itself. When every signer has signed a document you sent from a deal, Sofia puts one card in your **Review queue** for you to approve or dismiss:

- If the document is on a Documents Needed row, the card asks to mark that row **Fully executed**. Where Sofia drafts the executed copy to the lender, title and attorney, approving also prepares that draft. To undo the mark, click **Fully executed** on the row.
- If it is on no row, and exactly one open row has the document's category, the card asks to attach it to that row. Approving marks the row received.

There is no card when two rows could match or none does, or when a signer declined or was cancelled and the others signed without them. In those cases link the file from the row, or tick the row's received checkbox yourself. If you cancel a request and send the document again, the card comes when everyone on the new request has signed.

## Tips

- Make sure contacts are added to the transaction before sending a request.
- Use approved form templates when your office requires standardized signature packets.
- Sent requests are treated as locked records so in-flight signing is not changed accidentally.
- If a completed signed PDF appears in Documents, use the signed-status chip to open the related signature status.
