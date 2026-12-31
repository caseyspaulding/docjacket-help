---
sidebar_label: Invoices & Payment Requests
sidebar_position: 11
description: Send an invoice or payment request to collect your transaction coordination fee from an agent, broker, or team — created on a transaction's Payments tab and paid online by card.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/invoices-and-payment-requests -->
<!-- Source: docs/transactions/invoices-and-payment-requests.mdx -->

# Invoices & Payment Requests

DocJacket lets a transaction coordinator (or org admin) bill their **transaction coordination fee** to the agent, broker, or team on a deal, and collect it online by card. Each invoice is a **payment request** — you create it, DocJacket emails a branded PDF with a **Pay Invoice** button, and the invoice flips to **Paid** automatically once the payer checks out.

For a fee you were paid outside an invoice, such as a check or Zelle, see [Add a TC fee to a deal and record that it was paid](./adding-a-tc-fee-to-a-deal.mdx).

This 72-second video bills a TC fee from a deal's **Payments** tab: your own invoice number, a link or QR code to share, cancelling an invoice sent in error, and Zelle.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/WlmWQpCP2a0?rel=0"
    title="Invoice your TC fee: invoice numbers, cancel and Zelle - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Can I send an invoice without a transaction?

**Yes, to a contact.** Most invoices are created from a deal's **Payments tab**, which puts the property, agent, and deal details on the invoice automatically and lets you see who has paid right on the deal.

To bill someone outside any deal, open the contact, go to the **Invoices** tab, and click **Send invoice**. That invoice is billed straight to the contact and isn't attached to a transaction. Team members who are limited to their own deals don't see the contact's Invoices tab.

## What invoices are — and aren't

Invoices are only for a coordinator's **own service fee** — for example a **Transaction Coordination Fee** billed to the agent, broker, or team you're working the file for.

Invoices are **not** for earnest money, escrow, commissions, closing funds, or any buyer/seller money. It's one payer (the agent) paying one payee (your own business) for your coordination service.

## Setting a default TC fee

To have your standard TC fee posted automatically as a fee line on every new deal's **Fees & Payments** ledger, set it once under **Settings > Default Fees** (`/settings/fees`), with optional different amounts for Buyer, Seller, and Dual deals. The default TC fee is not under Billing or Organization. See [Default Fees](../settings/transaction-configuration.md#default-fees-your-default-tc-fee).

## Before you can get paid

The first time you send an invoice, DocJacket asks you to **connect a payout account** (powered by Stripe) in **Settings**. This is where the money lands. Until a payout account is connected, the **Send** button is blocked so you never email a payer a link they can't pay.

You only have to do this once. After that, sending an invoice is a two-click flow.

## Create an invoice

1. Open the transaction you want to bill against
2. Go to the **Payments** tab
3. Click **+ Invoice**
4. Fill in the invoice:
   - **Fee name** — defaults to *Transaction Coordination Fee*; rename it if you like (or add multiple fee lines)
   - **Amount** — the fee you're collecting
   - **Payer name and email** — who's paying. DocJacket pre-fills this from the agent on the transaction, so you can usually leave it as-is
   - **Due date** — optional
5. Click **Create invoice**. The invoice starts as a **Draft** so you can review it before it goes out.

### If DocJacket won't create the invoice

DocJacket needs a payer name and a valid payer email before it creates an invoice. If one is missing, it tells you what to fill in:

- **"This deal has no agent to bill. Enter the payer's name."** The deal has no agent to pre-fill from, so type the payer's name.
- **"Enter the payer's name."** The deal's agent has no name on file. Type the payer's name.
- **"This deal's agent has no email address. Enter the payer's email."** Type the email to bill.
- **"The email saved for this deal's agent belongs to another contact. Enter the payer's email."** The agent on the deal was changed, but the email saved on the deal is still another contact's. Type the email to bill.
- **"Enter a valid payer email."** The address you typed isn't a valid email address.

When an invoice is billed to a contact, the messages are **"Enter the payer's name."** and **"This contact has no email address. Enter the payer's email."**

## Send the invoice

Click **Send**. DocJacket:

- Generates a branded invoice **PDF** (with your logo and business name)
- **Emails the payer** the invoice with the PDF attached and a **Pay Invoice** button
- Moves the invoice to **Sent**

The payer clicks **Pay Invoice**, pays by card on a secure checkout page, and the invoice automatically updates to **Paid** — no manual reconciling. You'll see the **Paid** status right on the Payments tab.

:::tip Copy a pay link instead of emailing
If you'd rather send the pay link yourself (over text, in your own email, etc.), you can generate a payment link for the invoice instead of having DocJacket email it.
:::

## Public pay page

**Settings > Get Paid** has a **Public pay page** card with an on/off switch. It is a permanent page that shows how you accept payment, so you can put it on a business card or in your email signature. When you're paying a specific fee, the agent still uses the link or QR code you send them, which carries the exact amount.

With the switch on, the page's address shows with **Copy link** and **Show QR** buttons. With it off, the address is greyed out and reads "Turn this on to share the link. Until then the page shows "Page not found"." The two buttons are hidden until you turn it on.

## Can I modify the invoice design?

You can change what appears on the invoice, but not its layout. The invoice PDF, the invoice email and the payment page all use one fixed design. You can customize:

- **Business name, address, phone, email and website.** Go to **Settings > Get Paid** and fill in the **How you appear on invoices** card. A blank business name uses your organization name. Only a workspace owner or admin can edit it.
- **Payment terms.** The text you type in **Payment terms** on that card prints on every invoice PDF.
- **Invoice number prefix.** For example, a prefix of `FSC` numbers new invoices `FSC-2026-00001`. Invoices you already sent keep their numbers.
- **Due in days.** New invoices get a due date this many days out. Leave it blank for due on receipt.
- **Logo.** The invoice uses your organization logo, which you change under **Settings > Organization**.
- **Colors.** The invoice uses your brand colors, which you set under **Settings > Brand**.
- **Notes.** When you create an invoice, the optional **Notes** field prints on that invoice only. You can also rename the fee line (it starts as *Transaction Coordination Fee*) and add more fee lines.

Invoices that are still unpaid also print a **Scan to pay online** QR code beside the total.

## Invoice statuses

| Status | Meaning |
|---|---|
| **Draft** | Created but not sent yet — safe to edit or delete |
| **Sent** | Emailed to the payer, awaiting payment |
| **Paid** | The payer completed checkout |
| **Overdue** | Past the due date and still unpaid |
| **Failed** | A payment attempt didn't go through |
| **Canceled** | You canceled the request |
| **Refunded** | The payment was refunded |

## Canceling or deleting an invoice

From the **Payments** tab you can **cancel** an invoice that's no longer valid, or **delete** one. Deleting is limited to invoices that are still **Draft**, **Canceled**, or **Failed** — a paid invoice stays on the record so your payment history is accurate.
