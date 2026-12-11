---
sidebar_label: Deal Calculators
sidebar_position: 4.5
description: Use the Calculators tab on a deal. Build a seller net sheet to estimate the seller's net proceeds, and work out agent net, proration, earnest money and TRID dates.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/deal-calculators -->
<!-- Source: docs/transactions/deal-calculators.mdx -->

# Deal calculators: seller net sheet, agent net, proration, earnest money and TRID dates

Every deal has a **Calculators** tab. It holds five calculators. The one most people ask about is the **Seller Net Sheet**. It estimates what the seller walks away with at closing: the sale price minus the commissions, concessions, credits and closing costs the seller pays.

## Open the Calculators tab

1. Open a deal.
2. Click **Calculators** in the row of tabs at the top of the deal.
3. Pick a calculator from the list. **TRID Dates** opens first.

If you don't see the **Calculators** tab, you may have hidden it. Open the **Overview** tab, click **Customize View**, choose **All my transactions**, and turn **Calculators** back on under **Tabs**. See [Customize View](./transaction-overview.mdx#customize-view).

## The five calculators

- **TRID Dates** — LE / CD deadlines under the 3-business-day rule
- **Proration** — Split taxes, HOA, or rent at closing
- **Earnest Money** — Typical EMD range by state
- **Agent Net** — What the agent takes home after fees. You can also save a client agent's default TC fee from here. See [Add your client agents](../contacts/add-your-client-agents.mdx).
- **Seller Net Sheet** — Estimated proceeds to the seller

## Seller Net Sheet: estimate the seller's net proceeds

Use the **Seller Net Sheet** to answer "what will my seller walk away with?" on a listing or any deal where you represent the seller. Click **Calculators**, then **Seller Net Sheet**.

### What it starts with

DocJacket fills the sheet in from the deal, so you start with real numbers.

**Sale price** starts as the deal's purchase price. If the deal has no purchase price, it uses the list price. If the deal has neither, the field is empty and the sheet says "Enter a sale price to see the net." Type a price to continue.

The sheet then lists the seller's costs, in this order:

1. **Listing-side commission** — the deal's commission amount if there is one, otherwise the deal's commission rate as a percent of the sale price
2. **Buyer-side commission** — the deal's amount or rate. When the buyer pays the commission on the deal, this line starts at $0 with the note "Commission paid by: Buyer on this deal."
3. **Seller concession**
4. **Credits to buyer**
5. **Home warranty (seller pays)**
6. **Title & escrow fees** — starts at $0. Enter the figure from the title company's estimate.
7. **Property tax proration** — starts at $0. Work it out in the **Proration** calculator, then enter it here.
8. **Mortgage payoff** — starts at $0. Enter the figure from the lender's payoff statement.

### Change the sheet

- **Rename a cost.** Edit the **Cost** field on that line.
- **Switch a line between a percent and a dollar amount.** Click **%** or **$** on the line, then enter the **Percent** or **Amount ($)**. A percent line is worked out on the sale price, so it needs a sale price.
- **Remove a cost.** Click the trash can on the line.
- **Add a cost.** Click **Add cost** to add a line of your own, such as a repair credit or an HOA transfer fee.
- **Start over.** Click **Reset to deal values** to put back the sale price and the eight starting lines from the deal.

### Read the result

**Estimated proceeds** shows the sale price, each cost taken off it, **Total costs**, and **Net to seller**. If the costs add up to more than the sale price, the sheet shows a "Costs exceed the sale price" warning.

### Share it with your seller

Click **Copy summary**. DocJacket copies the sheet as plain text: sale price, each cost, total costs and the estimated net to seller. Paste it into an email, a text or a note to your seller. **Copy summary** is greyed out until the sheet has a sale price.

### What the sheet does not do

- **It is not saved.** Nothing you change on the sheet is saved to the deal. If you leave the deal or reload the page, the sheet starts again from the deal's values, so copy the summary before you leave.
- **It can't be printed, downloaded as a PDF or saved to the deal's documents.** Copy the summary and paste it where you need it.
- **It is an estimate.** Final figures come from the settlement statement.
