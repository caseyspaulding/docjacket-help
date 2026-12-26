---
sidebar_label: Transaction Reports
sidebar_position: 2
description: Generate, send, and schedule transaction reports in DocJacket — with Transaction Summary templates, section toggles, PDFs, Playbooks, and commission statements.
---

<!-- Canonical: https://help.docjacket.com/docs/reports/transaction-reports -->
<!-- Source: docs/reports/transaction-reports.mdx -->

# Transaction Reports

Use a transaction's **Reports** tab to create client-ready Transaction Summaries from live transaction data. Reports can include property details, contacts, tasks, documents, key dates, custom notes, and other sections defined by your Transaction Summary templates.

:::note Formerly Situation Report (SitRep)
The Transaction Summary was previously called the Situation Report (SitRep). Only the name changed: existing templates, schedules, and settings carry over. The PDF is now titled **TRANSACTION SUMMARY**, and its file name is `Transaction-Summary-yyyy-MM-dd.pdf`.
:::

![Transaction Reports tab with report template, section toggles, PDF, schedule, and send controls](/img/reports/transaction-reports-tab.png)

## Open the Reports tab

1. Open a transaction
2. Click **Reports**
3. Review the transaction summary and selected report sections

The page loads the current property details, participants, task counts, document counts, and key-date rows so you can confirm the report content before sending or downloading.

## Choose a report template

Use **Report Template** to choose a saved Transaction Summary template (for example, **Standard Transaction Summary**), or use **Custom** to manage the section choices manually.

When you choose a template, DocJacket applies that template's saved sections. You can still override the section toggles on the transaction report before generating or sending.

See [Transaction Summary Templates](/docs/templates/sitrep-templates) for template setup.

## Select sections

The **Report Sections** controls decide what goes into the generated report. If the transaction already has a delivery schedule, section changes are saved to that schedule automatically after a short delay. If there is no schedule yet, section changes apply to the current Generate PDF or Send to Client action.

Use **Custom Notes** for one-off report notes, such as a cover message or client-facing update. Internal transaction notes are separate and come from the transaction overview.

## Generate files

The transaction Reports tab includes these file actions:

- **Export file record** — exports the transaction's communication log and documents as one archive for your compliance file. See [File Record & Communication Log](/docs/reports/file-record).
- **Generate PDF** — downloads the Transaction Summary PDF with the selected sections (file name `Transaction-Summary-yyyy-MM-dd.pdf`)
- **Print Checklist** (under **More**) — prints the transaction's task list as a checklist PDF, with due dates and completed tasks checked off. The **Print** button on the transaction's **Tasks** tab opens the same PDF. See [Print a task list](/docs/tasks#print-a-task-list).
- **Commission Statement** (under **More**) — downloads a commission statement PDF for the transaction. See [Commission statement](#commission-statement).

PDF branding uses your organization's report colors and footer text from organization settings.

:::note
The Reports tab holds two different things. The **status report** is what you send to a client — property details, key dates, task progress. The **file record** is the compliance archive you keep: the full email and text history plus every document. If you already use CTM, SkySlope, or Dotloop for broker review, the file record is what you export at closing to file alongside it.
:::

### Commission statement

DocJacket can generate a realtor commission statement as a PDF for a deal. On the deal's **Reports** tab, click **More**, then **Commission Statement**. The file downloads as `CommissionStatement-` followed by the date, for example `CommissionStatement-2026-01-15.pdf`.

Before the PDF is made, a **Commission statement** dialog opens. It lists the **Brokerages** on the deal, and under **Fees and referrals** you add the lines that come out of a brokerage's commission. Fees and referrals you add are saved on the deal; **Generate PDF** then downloads the statement. Cancel closes the dialog without a PDF, and asks first if you have unsaved changes.

The PDF has these sections:

- **Transaction Summary** - Purchase Price, Earnest Money, Closing date, and the buyers and sellers.
- **A section for each brokerage** (Listing brokerage, Buyer's brokerage, or one section when both sides are the same brokerage) - the brokerage's name and mailing address, the agent and license, the commission for its side (rate and amount), any Seller credit, each fee or referral line that comes out of that commission, and **Net to** the brokerage. A brokerage with no mailing address on file shows a warning in the dialog: add the address to the brokerage under **Contacts > Organizations**.
- **Payment breakdown** - what each payee receives, with "(separate check)" after a payee who is paid by a separate check.
- **Brokerage of Record**, when your office has one set.
- **Closing Parties** - Title Company / Attorney, Escrow, and Lender.

#### Fees and referrals

Click **Add fee or referral** and fill in the line:

- **Type** - **Fee** or **Referral**.
- **Description** - what it is, for example "Administrative fee".
- A **$** or **%** switch and the **Amount ($)** or **Percent**. A percent is taken of the commission on the side you deduct it from.
- **Payee** - who is paid. It is required.
- **Deduct from** - the listing side or the buyer's side, each shown with its brokerage's name.
- **Paid at closing** - tick it to take the line out of that brokerage's commission and list the payee in the payment breakdown. When it is not ticked, the line prints for information only ("paid by the brokerage after closing") and does not change the net.
- **Separate check** - marks the payee as paid by a separate check. It takes effect only when **Paid at closing** is also ticked.

A warranty, a survey, or any other invoice that is paid at closing is entered as a Fee line: click **Add fee or referral**, leave **Type** on **Fee**, put the vendor in **Payee**, and tick **Paid at closing**. A line has no attached invoice; put the invoice itself in the deal's **Documents**.

When the deal already has its own fees, the dialog also shows **Suggested from this deal**, each one ticked so it is added when you click **Generate PDF**. The suggestions come from the deal's unpaid TC fees that are paid at closing or deducted from commission, a dollar Broker Fee, and the Referral Fee. Use **Edit** on a suggestion to change its fields. Changing a suggestion here does not change the deal's own fee. A referral suggestion has no payee until you type one. If a referral line is on the statement, the deal's Referral Fee text is not printed a second time.

A statement you generate yourself from the Reports menu downloads to your computer and is not saved to the deal's Documents. To send it to the title company or anyone else, download it, then attach it in the deal's email composer with **Attach > Upload from computer**.

Or ask Sofia to email it. She prepares the email to the title rep, the closing attorney or the other agent on the deal with the statement attached, and the card lists every fee line and the PDF. When you approve the card, the PDF is filed in the deal's **Documents** and sent as an attachment. She will not prepare a statement email to a buyer, seller or other client of the deal.

## Send to clients

Click **Send to Client** to send a Transaction Summary with the selected report sections by email. You can choose transaction contacts with email addresses and add extra email addresses manually.

If Gmail or Outlook is connected, the report email sends from your connected mailbox. Otherwise, DocJacket sends it and BCCs you.

To send a client their deal status by email instead of a portal link, use **Send to Client**. The email has a **Download** button for the Transaction Summary PDF, and that link expires after 7 days. The PDF is not attached to the email. To send the file itself, click **Generate PDF**, then attach it in the deal's email composer with **Attach > Upload from computer**. For portal links, see [Sharing Portal Links](/docs/client-portal/sharing-portal-links#send-the-portal-as-an-email-instead-of-a-link).

## Schedule delivery

Use **Schedule Delivery** to send recurring Transaction Summaries. A schedule includes:

- Daily or weekly frequency
- Day of week for weekly reports
- Send time and time zone
- Report template
- Recipients from transaction contacts or typed email addresses

You can pause, resume, edit, or delete the schedule from the Delivery Schedule card.
