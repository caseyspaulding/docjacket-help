---
sidebar_label: A Day with One Deal
sidebar_position: 3.5
description: Follow one deal through a transaction coordinator's week in DocJacket, from the signed contract to the commission statement at closing, plus the morning routine that keeps every deal moving.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/a-day-with-one-deal -->
<!-- Source: docs/transactions/a-day-with-one-deal.mdx -->

# A Day with One Deal

This page follows one purchase deal from a signed contract to closing, the way a transaction coordinator works it. Each step names the screen and the control, and links to the page that explains it in full.

## Each morning: start on the Tasks page

Before you open any one deal, open **Tasks** in the left sidebar. It lists every task across your deals. The cards at the top count what is **Overdue**, **Due Today** and due **This Week**, and overdue rows sit at the top of the list with a red edge and how many days late they are.

![The Tasks page with Overdue, Due Today, This Week and Completed counts at the top and two overdue tasks first in the list](/img/transactions/tasks-across-deals.jpg)

Work down the list. When a task is done, tick the circle at the start of its row: it leaves your list and the deal moves forward. When a task has an email to send, its row has a **Review & send** button, so you can send it without opening the deal first; with more than one email, the button opens the task on its deal. Type an address in the search box to see one deal's tasks. See [Tasks](../tasks/index.mdx).

Then check the **Review queue** icon in the top bar. A number on it means emails or other actions are waiting for your OK. See [Review Queue](../operations/pending-review.md).

This walkthrough runs the morning on a demo deal: the Tasks page, an overdue task checked off, then the deal's key dates.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx2j6b9004bjry22zcu1a57x?embed_v=2"
    title="Run your day: check off key dates and tasks - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## 1. Start the deal

Start from the signed contract if you have it. Click **New Transaction** on the **Transactions** page, choose **Create New Transaction**, pick the side, and drop in the contract. Or forward it to your new-deal address. See [Creating a Transaction](./creating-a-transaction.mdx) and [Start a Deal by Email](./start-a-deal-by-email.mdx).

With no contract yet, click **Create Transaction** in the dashboard's quick actions and fill in the form by hand. See [Your First Transaction](../getting-started/your-first-transaction.mdx).

## 2. See what needs attention on the Overview

Open the deal. The **Overview** tab holds the key dates timeline, **Waiting On**, **Tasks** and **Documents**. The **What needs attention** panel at the top counts the required documents received (for example "0 of 9 documents received"); the checklist itself is on the **Documents** tab. Check the dates first, then set **Waiting On** to what the deal is stuck on. See [Transaction Overview](./transaction-overview.mdx).

![A demo deal's Overview tab: What needs attention at the top and the key dates timeline below it](/img/transactions/deal-overview-key-dates.jpg)

## 3. Work the Documents tab

Open the **Documents** tab. **Documents Needed** is the checklist above the document file list.

- **File an upload under its requirement.** Click the upload icon on the requirement's row, or point at the row and click **Link** to pick a file already on the deal. The file then shows **For:** and the requirement's name in the file list.
- **Say who you are waiting on.** Click the chevron at the end of the row to open its details and choose the person in **Needed from**. The row shows "from" and their name, and Sofia names them when she tells you what is missing.
- **Record a request.** After you email the person, click **+ sent** on the row and pick the date.
- **Confirm signatures.** When the received copy has every signature and initial, click **+ fully executed** on the row.

Every control on the row is explained in [What each control on a row does](../documents/audit-mode.mdx#row-controls).

## 4. Send the deal's emails

Tasks that send an email carry a **Review & send** button. The email is already written from your template and addressed from the deal's contacts. Check who it goes to and that the wording is right. Leave **Complete task after sending** ticked and click **Send & complete task**: the email goes and the task closes. See [Review before sending](../tasks/email-automation.mdx#review-before-sending).

Emails that go out on their own, such as the ones completing a task starts, can wait for your OK first, depending on how your workspace is set up. They collect in the **Review queue** under **Ready for Review**. Each one shows the deal, who it is going to and the draft. Change anything you need, then approve it. Nothing leaves until you do. See [Ready for Review](../operations/pending-review.md#ready-for-review).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx2j6che04c9ry223ot24u1w?embed_v=2"
    title="Send the deal's emails - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## 5. Know what the agent sees

An agent with their own portal link sees a **Documents needed from you** card for any row you set **Needed from** to them: the document's name and due date, and the deal's email address to send files to. The card does not show your internal note or the date you asked. To see it, open the agent's contact page, go to the **Agent Portal** tab and click **Open Portal**. See [Agent portal](../client-portal/portal-for-agents.mdx#documents-needed-from-you).

## 6. Watch the key dates

As dates move, the key dates timeline on the Overview shows what is coming up and what is overdue. Each key date shows how many of its tasks are done. When a deadline is met, open the key date and mark it **Completed**, so nobody chases it again and its reminders stop. See [Key Dates & Financials](./key-dates-and-financials.mdx) and [Recalculating Deadlines](./recalculating-deadlines.mdx).

## 7. At closing, make the commission statement

On the deal's **Reports** tab (under **More** in the row of tabs if you don't see it), click **More**, then **Commission Statement**. Under **Fees and referrals**, add each line that comes out of a brokerage's commission. A warranty, a survey or another invoice paid at closing is a Fee line with the vendor as **Payee** and **Paid at closing** ticked. The dialog also suggests the deal's own fees under **Suggested from this deal**. Click **Generate PDF** to download the statement. See [Commission statement](../reports/transaction-reports.mdx#commission-statement).
