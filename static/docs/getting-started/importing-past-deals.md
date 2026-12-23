---
sidebar_label: Import Past Deals
sidebar_position: 8.5
description: Bring closed and cancelled deals into DocJacket from a CSV spreadsheet, with the TC fee you were paid, so your reports include them. Covers the columns, the duplicate rule when you re-upload, and what imported deals get.
---

<!-- Canonical: https://help.docjacket.com/docs/getting-started/importing-past-deals -->
<!-- Source: docs/getting-started/importing-past-deals.mdx -->

# Import past deals and TC income from a spreadsheet

Use **Import past deals** to bring in deals that closed before you started with DocJacket, along with the **TC fee** you were paid for each one, so your reports include that income. You upload a **.csv** file, match its columns to DocJacket fields, preview the result, and then import.

## Who can use it, and where

Only an **Owner or Admin** can import past deals. Go to **Settings**, open the **Transactions** group, and click **Import past deals**.

This 60-second video shows collected and expected TC income in **Reports**, then imports past deals so your year-to-date numbers are complete.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/O2FKybtB4yk?rel=0"
    title="See your TC income and import past deals - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Before you start

- Only **Closed** and **Cancelled** deals can be imported. An active deal is refused with a note to create it the normal way so its checklist applies. A closed deal's closing date can't be in the future.
- The file must be a **.csv**, with one row per deal and **up to 500 rows**. The file can be up to 5 MB.
- On the page, next to the **Choose file** button, click **Download template** for a file with the right headers and one example row (property address, buyer or seller side, closing date, `$450` TC fee, `3/20/2026` paid date, `Zelle` payment method).
- Dates can be written `3/14/2026`, `2026-03-14`, or `3/14/26`.

## The columns

After you choose your file, the **Match your columns** step shows each column in your file with a dropdown: **Don't import**, or one of the fields below. DocJacket suggests a match from the header name (for example, a header called "fee", "tc income", or "amount" is suggested for **TC fee**, and "date paid" or "payment date" for **Paid date**). Required fields are starred, and the **Preview** button stays disabled until they are matched.

| Column | Required? | What it holds |
|---|---|---|
| Property address | Yes | Street address of the property |
| Side | Yes | Buyer, Seller, or Dual |
| Closing date | Yes, for closed deals | The date the deal closed |
| City, State, Zip | No | Property location |
| Type | No | Transaction type; blank uses your default |
| Status | No | Closed (the default) or Cancelled |
| Contract date | No | Date the contract was signed |
| Sale price | No | Final sale price |
| Agent name, Agent email | No | Your agent on the deal |
| Client name | No | The buyer or seller |
| **TC fee** | No | The fee you were paid for the deal |
| **Paid date** | No | When the fee was paid. Blank leaves it outstanding |
| **Payment method** | No | Check, Zelle, ACH, Paid at closing, and so on |

**Include TC fee, Paid date, and Payment method if you want your Reports › Payouts tab to include these deals' income.** A deal with no TC fee imports with no fee, so it adds nothing to your TC income.

- A row with a **TC fee** but **no Paid date** imports with the fee **outstanding**. The preview warns "No paid date: the fee will show as outstanding in Fees & Payments."
- A row with a **Paid date** but **no TC fee** ignores the paid date.

## Preview first

After you match columns, click **Preview**. **Nothing is saved at preview.** You see:

- Chips for **N to import**, **N duplicate**, **N with errors**, **TC income** (total of the fees), and **Paid** (total of the fees that have a paid date). A further chip counts fees that have no paid date.
- A row table with a **Result** and **Notes** for every row, so you can see why a row will be skipped or can't be imported.

When the preview looks right, click **Import N deals** and confirm. The results show what was imported, skipped, or not imported, with links to the deals that were created.

## Will re-uploading the same file create duplicates?

**No.** If you re-upload (reupload) a file of past deals or past transactions, or upload again after fixing a few rows, DocJacket recognizes the address and the deals it already has by **property address and closing date**:

- A row whose address and closing date match a deal **already in DocJacket** never creates a second deal. It is either marked **Duplicate** and skipped, or, if it carries a TC fee the existing deal is missing, marked **Will add fee** (see below).
- Address matching ignores spacing and capitalization, so `123 Main St` and `123  main st` are the same address.
- Two identical rows in the **same file** (same address and same closing date) import **once**; the second is marked Duplicate.
- The **same address with a different closing date** is a separate deal. That's how a property that sold twice stays as two deals.

## Add TC fees to past deals you already imported

If you imported past deals or past transactions **without a TC fee column**, you can fix your closed files and your reports by re-uploading. Add a **TC fee** column (and **Paid date** and **Payment method** if you have them) to the same file and upload it again. Re-uploading fills in the fees paid to the TC on the deals already in DocJacket, without duplicating them.

A matched row gets its fee added only when **all** of these are true:

- The row has a TC fee.
- The existing deal has **no TC fee yet**.
- The row's closing date matches the existing deal's closing date **exactly**.

In the preview, those rows show **Will add fee**, with the note "Matches an existing deal at 123 Main St. Its TC fee will be added; nothing else on the deal changes." A chip shows how many fees will be added to existing deals and their total. The button reads **Add N fees** (or **Import N deals and add N fees** when the file also has new deals). After you confirm, those rows show **Fee added**, with a link to the deal.

- If the row has a **Paid date**, the payment is recorded too, so the fee counts as paid. With no Paid date, the fee is added as outstanding.
- Nothing else on the existing deal changes: no contacts, dates, or other fields.
- A deal that **already has a TC fee** is left unchanged. Its row is marked Duplicate with the note "... already has a TC fee, so the file's fee was not added."
- If the closing date doesn't match exactly, the row is marked Duplicate with the note "Its closing date doesn't match exactly, so the fee was not added; add it on the deal's Payments tab."
- A row with no TC fee that matches an existing deal is a plain Duplicate: "Duplicate of an existing deal at 123 Main St; it is left unchanged."
- Uploading the same corrected file again adds nothing twice, because those deals now have a fee.

To change a fee that's already on a deal, or to fix a deal whose closing date doesn't match, use the deal's Payments tab. See [Add a TC fee to a deal and record that it was paid](../transactions/adding-a-tc-fee-to-a-deal.mdx). After the fees are in, Reports › Payouts shows the income.

## What imported deals get

Imported deals are added as **closed history**:

- No checklist, tasks, or emails are created for them, and no default fee or default contacts are added.
- An imported fee is named **TC Fee**, and an imported payment carries the memo "Imported".
- Each imported deal counts toward your plan's deal limit. If the file doesn't fit under your limit, nothing is imported.

## There is no undo

There is no undo button for an import, so check the preview before you click **Import**. If a row imported wrongly, fix that deal from its own page.

## Related

- [Add a TC fee to a deal and record that it was paid](../transactions/adding-a-tc-fee-to-a-deal.mdx) — fix past or closed files that came in without a fee, so your reports are accurate.
- [Default Fees](../settings/transaction-configuration.md#default-fees-your-default-tc-fee) — the fee DocJacket adds automatically to new deals.
- [Importing Deals from SkySlope](./importing-deals-from-skyslope.mdx) — rebuilding active deals from their documents.
