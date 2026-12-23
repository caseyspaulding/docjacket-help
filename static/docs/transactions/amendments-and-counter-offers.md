---
sidebar_label: Amendments & Counter-Offers
sidebar_position: 9.5
description: What DocJacket reads from an amendment or counter-offer, what the "Amendment changes" card shows, and which dates, tasks, reminders and scheduled emails follow when you approve it.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/amendments-and-counter-offers -->
<!-- Source: docs/transactions/amendments-and-counter-offers.mdx -->

# Amendments and Counter-Offers

When an amendment or counter-offer you upload changes a live deal, DocJacket compares what the document says with what the deal already holds. Each difference among the fields below goes up on one **Amendment changes** card in the [Review queue](../operations/pending-review.md). Nothing on the deal changes until you approve the card.

## What DocJacket reads from an amendment

DocJacket compares these fields:

| Part of the deal | Fields compared |
|---|---|
| Dates | Contract Date, Effective Date, Closing Date, Inspection Deadline, Financing Deadline, Appraisal Deadline, Possession Date, Earnest Money Due Date |
| Price | Purchase Price |
| Buyer | Buyer name, Buyer email, Buyer phone, and the second buyer's name, second buyer's email and second buyer's phone |
| Seller | Seller name, Seller email, Seller phone, and the second seller's name, second seller's email and second seller's phone |

**Repairs, concessions, financing terms and contingency waivers are not read** into the card, so handle those on the deal by hand.

## The "Amendment changes" card

The card is in your **Review queue** with one line per changed field, showing the deal's current value and the value the amendment gives. For each changed key date it also previews what follows: the dependent dates, task due dates, reminders and scheduled emails that will move, and the ones that will stay.

- Each line starts ticked. A key date that is already done or set by hand, or a value a person entered or that an earlier document set, starts unticked; open the card and tick it if the amendment should change it anyway.
- Approving applies only the lines you leave ticked. They are applied together as one change, and if one cannot be applied, nothing on the deal changes.
- **Nothing changes on the deal until you approve the card.**

## What follows when you approve

If an amendment moves the Closing Date, or any other key date in the table above, approving the card changes:

- **The key date itself** to the new date.
- **Key dates that count from it** move by their rule — for example, a Final Walkthrough that counts from the Closing Date.
- **Task due dates** from a Playbook that are anchored to it move with it.
- **That date's own reminders and scheduled emails** move with it.

Some things stay where they are: a date or task that is already done, set by hand or held by a contract rule is listed on the card as staying; a date or task with a plain fixed date does not move on its own. See [Recalculating Deadlines](./recalculating-deadlines.mdx) for how date rules work.

## Ask Sofia to apply one {#ask-sofia}

When the counteroffer or addendum is already on the deal, open the deal and ask Sofia to *"Apply this counter."* She reads the document if it hasn't been read, and puts the price and date changes in your **Review** queue. She doesn't change the deal herself: you approve there.

If the earnest money in the document differs from the deal's, she tells you both amounts, but doesn't put it up for approval. Change that, and other terms such as repairs, on the deal yourself.

## Before anything is signed: a change sheet {#change-sheet}

When the parties have agreed but the papers aren't signed, tell Sofia what was agreed, such as *"They agreed to close January 12 and the seller will fix the roof. Make a change sheet."* She writes a plain sheet with the property, the parties, each old and new value and the other terms, and asks about anything missing.

You can copy it, correct it, or ask her to email it to the agent, which you approve on a card. Nothing on the deal changes.

## Amendments you email in

DocJacket can also read an amendment emailed to a deal. This is available **only for organizations DocJacket has turned it on for**; it is not on for every organization.

When it is on for your organization, DocJacket looks for a recent email it has linked to a live deal (received in the last 14 days) that carries the amendment as a PDF on the deal, reads it, and puts the changes up on an **Amendment changes** card in your Review queue. As with an uploaded amendment, nothing changes until you approve the card.

When it is not on for your organization, upload the amendment to the deal yourself and DocJacket reads it there — see [AI Data Extraction](../documents/ai-data-extraction.mdx).
