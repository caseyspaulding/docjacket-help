---
sidebar_label: Applying Form Submissions
sidebar_position: 9
description: Review an online form submission and map its answers onto a transaction — contacts, property details, financials, custom fields, status, and dates.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/applying-form-submissions -->
<!-- Source: docs/templates/applying-form-submissions.md -->

# Applying Form Submissions to a Transaction

Online Forms collect structured answers. Once someone submits a form, you **review** the submission and **map** its values onto a transaction, so you don't re-key anything by hand.

This narrated video shows the whole path on demo data: build the intake form, map its fields, the agent fills it in, and you review the submission and create the file (8 minutes).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/F9sHZoaCLlw?rel=0"
    title="Open a New File from the Agent's Form Without Retyping - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Where submissions show up

- **Forms sent from a deal** (Update Transaction / Additive forms) — submissions appear on that transaction's **Forms** tab.
- **Intake forms** (Create Transaction purpose) — submissions enter the intake flow, where you review them and **create a new transaction** from the answers.

See [Online Forms](./online-forms.md) for the difference between form purposes and how to share each kind.

## Reviewing a submission

On the transaction's **Forms** tab, expand a submission to see every submitted field. As you review, you can mark each field as **clear**, **needs documents**, **needs internal review**, **needs attorney review**, or **resolved** — so the rest of the team knows what's been checked.

## Mapping fields onto the transaction

For each submitted field, choose the transaction field it should fill, then apply. You can map to:

- **Property** — address, city, state, ZIP
- **Contacts** — Buyer, Second Buyer, Seller, Second Seller (plus email and phone for each)
- **Agents** — Listing Agent and Buyer's Agent (name, email, phone, brokerage)
- **Financials** — purchase price, loan amount, earnest money, down payment, financing type
- **Periods (days)** — day counts like Inspection Period, Financing Period, Earnest Money, and Title Review, which DocJacket turns into calculated deadlines (see [Capturing dates and deadlines](#capturing-dates-and-deadlines))
- **Status** — set the transaction to a specific status
- **Custom fields** — any custom field your organization has defined

For capturing contact details specifically, see [Collecting Contacts on Forms](./collecting-contacts-on-forms.md).

## Capturing dates and deadlines

There are two ways to get contingency deadlines onto a transaction from a form — as a **number of days** or as an **actual date** — and DocJacket handles both. This is especially useful on an **intake form when the contract isn't uploaded yet**: enter what the contract says and the deadlines are filled in as the deal is created.

**Enter a number of days and DocJacket calculates the deadline.** If the contract gives day counts (e.g. "inspection within 10 days"), put a number field on the form and map it to one of the **Periods (days)** targets. On apply, DocJacket computes the actual deadline from the transaction's anchor date — honoring your business-day calendar, holidays, and state conventions — and stores it as a *rule*, so the deadline **recalculates automatically if the anchor date later moves**. The recognized period targets are:

- **Inspection Period (days)** → Inspection Deadline
- **Financing Period (days)** → Financing Deadline
- **Earnest Money (days)** → Earnest Money Due
- **Title Review (days)** → Title Deadline
- **Repair Negotiation / Repair Resolution (days after inspection)** and **Final Walkthrough (days before closing)**

**Or capture an actual calendar date.** If the contract gives fixed dates, add a **Date** field for each deadline (Inspection, Financing, Appraisal, Closing, Contract, and so on) and map it to that key date. DocJacket writes the value straight to the deal's [Key Dates](../transactions/key-dates-and-financials.mdx) — on an existing transaction (map on the **Forms** tab and apply) or as the deal is created from an intake form.

:::tip Use the right target for day counts
Day-count auto-calculation happens when you map the number field to a **Periods (days)** target above — a number mapped to a plain custom field just stays a number. If you need a day-count deadline that isn't in that list, use a [Playbook / timeline template](./timeline-templates.md) with an anchor + offset rule (e.g. *Inspection Deadline = Effective Date + 10 calendar days*). See [Contingencies & Repairs](../transactions/contingencies-and-repairs.mdx).
:::

## The contract comes later: approving now, and which dates win

A common question: *can I approve an intake form now and upload the contract later, and will contract dates override form dates?* Yes, you can approve without the contract. Which date wins once the contract arrives depends on how the contract reaches the deal.

**Approve without the contract.** An intake submission in the **Inbox** shows **Looks like a new deal** with **Create transaction**, **Attach to existing**, **Review & edit** and **Dismiss**. Creating the transaction from it does not require a contract, so you can approve the form now and upload the contract later. The dates you mapped from the form (a **Date** field mapped to Inspection, Closing, and so on) are saved on the deal as dates a person typed in. In **Review & edit**, an answer you empty stays empty on the new deal. The changes you make there are kept whether you create a transaction or attach the form to an existing one.

**Upload the contract later: which date wins.** When the contract is ready, open the deal's **Documents** tab, choose **Extract Data**, upload the contract, then open **Review Results**. The **Changes Detected** table lists each field with its **Current Value** and **New Value**, and every change starts ticked. Only the changes you leave ticked are applied when you choose **Update Transaction**. Then:

- **A calendar date printed in the contract replaces the form's date.** If the contract prints "Inspection deadline: March 3" and you leave that date ticked, the contract's date overrides the date the form filled in. Untick it to keep the form's date.
- **A deadline the contract gives as a number of days can replace the date you already have.** If the contract says "inspection within 10 days", the review shows the new date with **(calculated)** next to it. It is ticked like every other change, so untick it if you want to keep the date the form (or you) already set.
- **A contract that arrives by email, attached to a deal that already exists, only fills empty dates.** When DocJacket attaches an emailed contract to an existing deal, it fills dates that are still empty and never replaces one, so the form's dates stay.
- **A contract uploaded on the form itself is filed on the deal and read for dates, price and parties.** Once the deal exists (for a form that needs approval, when you approve it), DocJacket reads a PDF, JPEG or PNG the same way it reads a contract uploaded on the Documents tab. What it finds appears in the extraction review for you to accept; nothing is applied to the deal until you do. A file of another type, or one read after your contract-reading allowance is used up, stays on the Documents tab without being read.

So for "which date wins": a printed calendar date you tick wins over the form's date, and a day-count deadline shown as **(calculated)** does too unless you untick it. An emailed contract attached to an existing deal never overrides a date that is already filled.

## Tips

- Map **contacts, financials, and deadlines** on the Forms tab of an existing deal — they apply immediately.
- The contract gives **day counts**? Map a number field to a **Periods (days)** target and DocJacket calculates the deadline. Only need a day-count that isn't a recognized period? Use a [Playbook](./timeline-templates.md) with anchor-date rules instead.
- A form field's *type* isn't enforced against its target — point a **Date** field at a date target (or a number field at a Periods target) so the value is read correctly.
