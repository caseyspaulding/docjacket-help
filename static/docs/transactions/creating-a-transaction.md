---
sidebar_label: Creating a Transaction
sidebar_position: 2
description: Two ways to start a new DocJacket transaction — AI-powered upload-and-extract from a contract PDF, or manual entry.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/creating-a-transaction -->
<!-- Source: docs/transactions/creating-a-transaction.mdx -->

# Creating a Transaction

There are two main ways to create a transaction in DocJacket: upload documents and extract the details, or use the manual transaction form.

:::tip Or just forward the contract
You can also forward a signed contract to your organization's new-deal address and DocJacket creates the deal for you. See [Start a Deal by Email](./start-a-deal-by-email.mdx).
:::

This walkthrough shows all three ways a new deal comes in (uploading the contract, emailing it to your new-deal address, and an online form) and what runs once a Playbook is on.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx4yhrj700bpo621oj8xnxz7?embed_v=2"
    title="How a new deal comes in - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Upload Documents (recommended)

The fastest way to get a deal set up is the **Upload Documents** flow.

1. From **Transactions**, click **New Transaction**
2. Choose **Create New Transaction**
3. Choose the transaction side
4. Drop in PDFs, JPGs, or PNGs
5. Click **Upload & Continue**
6. If **Smart Split** appears, review the detected documents or let the high-confidence countdown continue
7. For a single unsplit file, confirm the detected document type and state
8. Open the progress page while extraction runs
9. Review the extracted data and save the transaction

DocJacket can extract:

   - Buyer and seller names
   - Property address
   - Purchase price, earnest money, and loan details
   - Contract date, closing date, and key deadlines
   - Contingency periods

Always review the extracted data before saving. Nothing is final until you click **Create deal**, **Create Listing**, or **Update Transaction** on the review screen.

:::tip
Got a contract with multiple documents bundled into one PDF? DocJacket's AI can detect and split them automatically. See [Smart Document Splitting](/docs/ai-features/smart-document-splitting) for details.
:::

The short version, in 47 seconds: upload the signed contract, check what was read, create the deal and apply your Playbook.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/agsnNtYg-KQ?rel=0"
    title="Start a deal from your contract and apply your Playbook - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### If the document isn't a purchase contract

If you upload a document that DocJacket reads as something other than a purchase contract, listing agreement or offer, such as an addendum or other supporting document, and it doesn't belong to an existing deal, the review screen says "We read this as an addendum, not a purchase contract". The screen offers one of two ways forward:

- **A property address was found:** click **Create deal** to start the deal from what was read, and add the purchase contract to it later. Or click **Upload the purchase contract instead**.
- **No property address was found:** there is nothing to name a deal by yet. Click **Upload the purchase contract**, or **Enter the deal by hand**.

The Dates card names the document it read, for example "We found 3 dates in this addendum".

## Check before you save

The review screen puts what DocJacket read on the left and the contract on the right. A field with a page tag, such as **p.1**, shows the page it came from, so you can check it against the contract without scrolling.

![The review screen: seller names, email and phone read from the contract, each with a p.1 page tag, and the source contract open beside them](/img/transactions/review-fields-with-source.jpg)

A two-minute check here saves fixing emails and dates later. Look at these first:

- **Property address.** Every email, the portal and your reports use it. Check the street number and the city.
- **Your side.** It picks the Playbook, the key dates and the tasks. If DocJacket asked who you represent, make sure the answer was right.
- **Names and emails of the parties.** Emails go to these addresses. A misread letter sends mail to the wrong person.
- **Price, earnest money and loan amount.** After a counter-offer, the loan amount can still use the old price. Work it out from the final price.
- **Contract date, effective date and closing date.** Most deadlines count from these, so one wrong date moves every task after it.
- **Blank dates.** Only dates found on the contract are filled in. A blank date is normal when the contract doesn't have it; add the ones you know.

When it looks right, click **Create deal**. DocJacket then suggests the Playbook for your state and side. Click **Apply this checklist**, or choose another. If the Playbook can't be added, or DocJacket can't confirm that it was, it says so and lets you try again. You can change anything on the deal later.

## Fix a field after the deal is created

If you spot a wrong field after you save, open the deal, click **Edit**, change the field, and click **Save Changes**. Anything built from that field, like the **Financial Summary**, uses the new value.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx6p53jd001qn621ob6izuca?embed_v=2"
    title="Fix a field the contract got wrong - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

If you change a date that other deadlines count from, see [Recalculating Deadlines](./recalculating-deadlines.mdx).

## Create manually

If you don't have a contract yet or prefer to enter details yourself:

1. Open the manual transaction form
2. Enter the required property address
3. Choose status, type, and side
4. Add workflow details such as waiting-on status, assignee, or [FUB account](/docs/integrations/follow-up-boss#more-than-one-follow-up-boss-account) if needed
5. Add key dates, financials, parties, agents, and other details you already know
6. Click **Create Transaction**

You can fill in the rest later — contacts, documents, key dates, and tasks can all be added from the transaction overview.

## What happens next

Once your transaction is created, you'll land on the [Transaction Overview](./transaction-overview.mdx). From there, you'll typically want to:

1. [Add contacts](/docs/contacts) — buyers, sellers, agents, title company, lender
2. [Apply a Playbook](/docs/templates/task-templates) — sets up reusable task work for the deal
3. [Upload documents](/docs/documents/uploading-documents) — contracts, disclosures, and other files
