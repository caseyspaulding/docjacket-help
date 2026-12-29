---
sidebar_label: Contract Extraction
sidebar_position: 2
description: Upload a contract PDF and DocJacket's AI extracts buyer, seller, property, dates, and price for review before saving.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-features/contract-extraction -->
<!-- Source: docs/ai-features/contract-extraction.mdx -->

# Contract Extraction

One of DocJacket's most powerful in-app AI features. Upload a contract or packet and AI reads through it, then gives you a review screen before anything is saved.

## What gets extracted

DocJacket's AI looks for:

- **Buyer and seller names** — Including multiple buyers/sellers
- **Property address** — Street, city, state, zip
- **Purchase price** — Sale price and earnest money
- **Key dates** — Contract date, closing date, inspection deadline, financing deadline
- **Contingency periods** — Inspection, appraisal, financing timeframes
- **Loan details** — Loan type, amount, lender information
- **Agent information** — Listing and buying agent details
- **Source citations** — Page references for extracted fields when available

## How to use it

1. From the **Transactions** page, click **Upload Documents**
2. Choose whether the upload should create a transaction, create a listing, or update an existing transaction
3. Drop in PDFs, JPGs, or PNGs
4. If you upload a single multi-page PDF, review the **Smart Split** step when it appears
5. For a single unsplit file, confirm the detected document type and state before extraction starts. If you change **Document Type** in **Confirm Before Extracting**, the document is saved as the type you picked
6. Open the progress page while AI scans the documents
7. Review the extracted fields, citations, confidence, and any warnings
8. Correct anything needed
9. Click the final create or update action to save the result

The upload wizard also shows pending uploads before you start. If a prior extraction finished but was never saved, continue that review instead of uploading the same file again.

Uploads accept PDFs, JPGs, JPEGs, and PNGs up to 25MB each, with up to 20 files per run.

![Upload Documents wizard with destination choices for creating a transaction, creating a listing, or adding extraction results to an existing transaction](/img/ai-extraction/upload-documents-wizard.png)

The upload wizard is the starting point for contract extraction when you are creating a new transaction or listing from documents. Choose the destination first, then upload the files for AI review.

This narrated video walks through the whole thing on a sample contract: upload, extract, review, create the deal, and what to do if a date was read wrong (7 minutes).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/hnyOtFWn0do?rel=0"
    title="Open a New File from the Contract Without Retyping Dates - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Tips for best results

- **Typed contracts work best** — AI handles typed text with high accuracy. Handwritten contracts may need more manual corrections.
- **Standard formats help** — Common state association forms (like TAR, CAR, FAR) are well-recognized.
- **Multi-page is fine** — The AI reads through the entire document, not just the first page.
- **Packets are fine** — Smart Split can separate a packet into individual documents before extraction.
- **Always review** — AI is very good but not perfect. A quick scan of the extracted data catches misreads before the transaction is created, listing is created, or an existing transaction is updated.

## Review and save

The progress screen shows extraction steps, elapsed time, confidence when complete, warnings when available, and retry/cancel options when something fails.

The review screen is the approval gate. Depending on the destination, the final action is **Create Transaction**, **Create Listing**, or **Update Transaction**. Existing-transaction updates show a changed-field comparison so you can choose which extracted values should overwrite current transaction data.

![Extraction review screen showing extraction notes, confidence, review-required status, destination, apply options, and final Create Transaction action](/img/ai-extraction/extraction-review-controls.png)

### Deadlines when you update a deal {#deadlines-on-update}

When you update a deal from one contract, the review shows the day-count deadlines the deal will get. They are counted from the dates the deal will hold, and counted again when you tick or untick a start date or the closing date. A line under a deadline can say **Counted from this deal's own dates, not the document's.** or **Counted again after your change.** with the earlier date. If the count fails, click **Retry**; nothing can be saved until it works.

A date that your **Key Date Fields** profile [stops contracts from adding](../settings/transaction-configuration.md#key-date-fields) is not offered as a change.

This does not apply to the review of a packet of several documents.

### Leave a date off the deal {#leave-a-date-off}

If you don't want a date from the contract on the deal, empty its box before you save. This works when you review one contract and when you review a packet of several documents. A note under the box says what will happen:

- **New deal or listing:** "This date won't be saved on the deal."
- **Packet, updating a deal:** "The date in this document won't be saved. If the deal already has this date, it stays."

On the packet review, most dates also have a **Skip this date** button, which does the same thing. Click **Use this date** to bring the date back.

On a packet, you can also turn dates off under **Add to timeline?**:

- **Packet, updating a deal:** a date you turn off isn't saved. If the deal already has it, the deal's own date stays.
- **New deal from a packet:** a date you turn off isn't saved on the deal. If you turn them all off, DocJacket asks you first and then saves none of them.

**A closing given only as a number of days.** If DocJacket can't add a Closing Date from it, it says so and why, and keeps a pinned note on the deal. Set the date on **Key Dates**, then unpin the note.

**Playbooks use their own days for a date you leave off.** When you empty a date, untick it or turn it off, a Playbook you add later uses its own number of days for that date instead of the contract's.

**If the deal already has the date, it stays.** Emptying or skipping a date only keeps the contract's date from being saved. It doesn't clear the date on the deal. When you update a deal from one contract, the comparison marks the date "you emptied this" and leaves it unticked. Tick it only if you want the contract's date after all.

If you leave after extraction finishes but before clicking the final save action, the upload can appear in **Pending Uploads**, the topbar **Review queue**, and **AI Extractions** as awaiting save.

## Already have a transaction?

You can also run extraction against an existing transaction. Use the upload wizard's existing-transaction destination, or open a transaction's **Documents** tab and use **Extract Data** from the **Files** subtab.

## If an upload is awaiting save

An extraction can finish scanning before it has been saved into a transaction. If you see **Pending Uploads** on the Dashboard or **Awaiting save** on the AI Extractions page, open the extraction and finish the review step.

See [Extraction Review](../operations/extraction-review.md) for the full save-state workflow.
