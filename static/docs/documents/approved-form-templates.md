---
sidebar_label: Approved Form Templates
sidebar_position: 8
description: Upload blank PDF forms, map signature and autofill fields, publish approved versions, and manage office-specific form templates.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/approved-form-templates -->
<!-- Source: docs/documents/approved-form-templates.md -->

# Approved Form Templates

Approved form templates are blank PDF forms your office can reuse for e-signature packets.

They are kept under **Templates > PDF Forms**. Use the office picker there to see one office's forms.

## What form templates are for

Use approved form templates when your team repeatedly sends the same blank forms, such as office disclosures, brokerage forms, or state-specific packets.

Each template can include:

- Signer signature, initials, and date fields
- Autofill fields populated from transaction data
- Flexible text fields completed during send prep
- Flexible checkboxes completed during send prep
- Signer roles, such as Buyer, Seller, Agent, or Broker

## Where to store blank contracts and association forms

If you're looking for where to **store blank contracts** — the empty purchase agreement,
listing agreement, disclosures, and addenda you reuse on every deal — this is the place.
Approved form templates are DocJacket's library of blank contracts and forms.

This includes the standard forms you get from your state or local association, however
you obtained them:

- **CAR forms** (California Association of REALTORS)
- **TREC** forms (Texas), **FAR/BAR** (Florida), and other state association packets
- Blank contracts exported or downloaded from zipForm, your MLS, or your brokerage intranet
- Your own brokerage disclosures and office-specific paperwork

To get a CAR form — or any blank contract — into DocJacket, **download the blank PDF from
your association or forms provider first, then upload that PDF here.** DocJacket keeps
your uploaded copy, so you don't have to download the contract again each time you use
it. Once a form is uploaded and published, you reuse it from inside DocJacket.

:::note These are blank forms, not client intake forms
Approved form templates are **blank contract PDFs you send for signature**. They are
different from [Online Forms](../templates/online-forms.md), which are web forms you send
clients and agents to *collect information* — an intake questionnaire, not a contract PDF.
If you want somewhere to keep blank contracts, you want this page.
:::

## Upload a template

1. Open **Templates > PDF Forms**
2. Use the office picker to choose the office that owns the form
3. Click **Upload Template**
4. Enter the template name and optional description
5. Upload the blank PDF

After upload, DocJacket opens the template editor for the new draft. The upload dialog accepts a blank PDF and keeps the template scoped to the selected office.

## Map fields

In the template editor, place fields on the PDF:

- **Signer fields** - Signature, initials, and date fields completed by the signer
- **Smart fields** - Transaction values filled by DocJacket, such as address, party names, dates, or price
- **Flexible fields** - Text inputs or checkboxes completed before sending

Click a field to edit its role, label, binding, requirement status, or placement. Use zoom and page controls when working with long forms.

When DocJacket can read the blank PDF, it may propose field mappings automatically. Large or multi-page forms can take a minute or two before proposed fields appear. You can still place or adjust fields manually.

## Boxes for new values

Forms such as amendments, addenda and counter offers often ask for a value that is about to change. These boxes have their own smart fields, so they are not filled with what the deal holds today:

- **Dates:** new contract date, effective date, closing date, inspection deadline, appraisal deadline, financing deadline, earnest money due date and possession date
- **Price:** new purchase price
- **Names:** new buyer name, buyer 2 name, seller name and seller 2 name

When DocJacket proposes field mappings, check that each "new" or "changed to" box is mapped to the matching new-value field, not to the current one.

On the **Send for signature** page, these boxes are filled from the deal's open change sheet: the plain list of old and new values that [Sofia](../ai-features/ask-ai-assistant.mdx), your AI assistant, can prepare when you tell her what was agreed. Before you send:

- Check each value. You can change it or clear it, and what you leave in the box is what goes on the form.
- A value that is still in question on the change sheet stays blank for you to fill in.
- With no open change sheet, the boxes are blank. A sheet that already matches a signed copy is no longer open.

You can also ask Sofia to [fill one of your forms](../ai-features/ask-ai-assistant.mdx#filling-your-own-form) from the chat.

**Bulk send** does not fill these boxes from a change sheet. It tells you which boxes would go out blank before you send.

## Review draft fields

Draft templates include tools for checking field readiness before publishing:

- **Review mode** walks page by page through mapped fields.
- **All fields** shows the full canvas without the page-review gate.
- **Quick fix** can assign nearby signer roles or remove unused roles when available.
- **Save Draft** stores field and role changes without making the template sendable.

Autofill fields need a smart-field binding, and signer fields need a signer role. Published templates are the only versions available when sending form packets from a transaction.

## Save and publish

Click **Save Draft** while mapping fields. Drafts do not send.

Click **Publish** when the template is ready. The draft must be saved before publishing. In Review mode, every page with fields must be reviewed or skipped before publishing.

Published versions are locked so Signature Requests already in flight continue to render against a stable form layout.

To change a published template, create a new draft, edit it, and publish the next version.

## Archive and duplicate

From **Templates > PDF Forms**, you can:

- Duplicate a template to start a similar form quickly
- Archive a template when it should no longer be used for new Signature Requests
- Show archived templates when reviewing older forms

Template cards show draft and published version badges, page count, publish date, and last-used date when available.

Duplicating a template opens the new draft in the editor. Archiving a template removes it from new packet selection, but it does not break in-flight Signature Requests.
