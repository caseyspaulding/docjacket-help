---
sidebar_label: Add a TC Fee to a Deal
sidebar_position: 11.5
description: Add a TC fee to any transaction, including a past or closed one, from its Payments tab, then record that it was paid so it counts in your reports.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/adding-a-tc-fee-to-a-deal -->
<!-- Source: docs/transactions/adding-a-tc-fee-to-a-deal.mdx -->

# Add a TC fee to a deal and record that it was paid

Use a deal's **Payments** tab to add a **TC fee** line and record when it was **paid**. This is how you fix past or closed deals that came in without a fee, for example deals from an [import of past deals](../getting-started/importing-past-deals.mdx) or older transactions that never had the fees paid to the TC logged. It works on any deal, open or closed. If many imported deals are missing their fee, you can add them all at once by re-uploading your file with a TC fee column; see [Add TC fees to past deals you already imported](../getting-started/importing-past-deals.mdx#add-tc-fees-to-past-deals-you-already-imported).

## Add the fee

1. Open the deal and click the **Payments** tab.
2. In the **Fees & Payments** panel, click **+ Add fee**.
3. In the row that opens, fill in:
   - **Description** (for example, "Base TC fee")
   - **Amount**
   - **Notes (optional)**
4. Click **Save**. DocJacket shows "Fee added."

If the deal has no fees yet, the panel says "No fees logged yet." Click **+ Add fee** to start.

Read-only seats don't see **+ Add fee** or **Collect**.

The deal's TC fee (the total of its fee lines) shows as **TC Fee** on that deal's agent portal. Clients never see it. See [Commissions and the TC fee](../client-portal/portal-for-agents.mdx#commissions-and-the-tc-fee).

This 41-second video adds a fee to a deal, records a payment, and sets a default fee for every deal.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/OwwzEoZbyzg?rel=0"
    title="Track your TC fee on a deal - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Record that the fee was paid

1. On the fee's row, click **Collect**, then choose **Record a payment…**. (**Collect** shows only while the fee is not **Paid**.)
2. In the **Record a payment** dialog, fill in:
   - **Amount received**
   - **Date**
   - **Method**
   - **Reference (optional)**
   - **Memo (optional)**
3. Click **Record payment**.

For billing an agent online instead, see [Invoices & Payment Requests](./invoices-and-payment-requests.mdx).

## How this shows in your reports

On the **Reports** page, the **Payouts** tab's **Collected TC Income** counts the money you received in the period you pick, by the **Date** of each recorded payment. A fee with no recorded payment shows as outstanding, not collected. So for an old deal, record the payment with the date the money actually arrived, and it lands in the right month.

## Related

- [Import past deals](../getting-started/importing-past-deals.mdx) — bring in closed deals together with their TC fee, paid date, and payment method.
- [Default Fees](../settings/transaction-configuration.md#default-fees-your-default-tc-fee) — have your standard TC fee added to every new deal.
