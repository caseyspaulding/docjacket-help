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

- A row whose address and closing date match a deal **already in DocJacket** is marked **Duplicate** in the preview, with the note "Duplicate of an existing deal ... it is left unchanged." On import it is **skipped**. No second deal is created.
- Address matching ignores spacing and capitalization, so `123 Main St` and `123  main st` are the same address.
- Two identical rows in the **same file** (same address and same closing date) import **once**; the second is marked Duplicate.
- The **same address with a different closing date** is a separate deal. That's how a property that sold twice stays as two deals.

Re-uploading is safe, but a skipped row **does not add a TC fee, payment, or contact to the deal that is already there**. The existing deal is left exactly as it was. So if you imported past deals without a TC fee column, uploading the file again with a fee column does not fill in the fees on the deals you already imported.

To add the fees you were paid to deals that are already in DocJacket, add a fee on each deal's Payments tab. See [Add a TC fee to a deal and record that it was paid](../transactions/adding-a-tc-fee-to-a-deal.mdx).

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
