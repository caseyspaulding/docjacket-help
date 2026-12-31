---
sidebar_label: Track an outbound referral
sidebar_position: 8
description: How to follow a client you refer out to another agent, and the referral fee you are owed, using statuses, custom fields, a document type and a repeating task you already have.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/track-an-outbound-referral -->
<!-- Source: docs/transactions/track-an-outbound-referral.md -->

# Track an outbound referral

When you refer a client out to another agent for a fee, you can follow the referral and the fee with parts of DocJacket you already have: two statuses, two custom fields, a document type and a repeating follow-up task. There is no separate deal type for referrals and no fee ledger, so this page shows a simple way to set it up by hand. The statuses and fields below are examples. Rename them if you like.

Two things to know first:

- **A referral is a deal.** The deal you create for the client counts as a deal in your workspace and uses a deal slot.
- **Your own statuses are shared by every deal in your workspace.** You cannot keep a status list just for referrals, so the two statuses below show up for all deals.

## One-time setup

Creating statuses, custom fields and document types needs an owner or admin. Do this once.

1. **Add two Open statuses.** Go to **Settings > Transactions > Statuses** and click **Add Status**. Enter **Referral Sent** as the **Status Name** and choose **Open** as the **Status Type**. Save it, then add a second one named **Awaiting Commission**, also **Open**. Keep both on **Open**. A Closed status ends the repeating follow-up (see below).
2. **Add two custom fields.** Go to **Settings > Custom Fields**, stay on the **Smart Fields** tab and click **Add Custom Field**.
   - **Field Name** `Referral Fee Amount`, **Field Type** `Currency`. Tick **Show in transactions list as a column** so the fee can show in your deal list.
   - **Field Name** `Referral Fee Received`, **Field Type** `Date`.
3. **Add a document type.** Go to **Settings > Transactions > Documents**, open the **Document Types** tab and click **Add Document Type**. Enter **Referral Agreement** as the **Name** and save.

:::note Two traps
- **Do not name the field "Commission Amount".** That name is a built-in DocJacket field, so DocJacket refuses a custom field with that name. Use **Referral Fee Amount** instead.
- **Do not use the deal's built-in Referral Fee box for this.** That box is for a fee on an incoming referral, where someone referred a client to you. It is not used for a fee you are owed on a client you refer out. To record a fee on an incoming referral, open the deal, click **Edit**, open the **Details** section and fill in **Referral Fee** under **Listing Details**. The fee then shows in **Financial Summary** on the deal's **Overview** tab.
:::

## For each referral

1. Create a deal for the client and set its status chip to **Referral Sent**.
2. Upload the signed referral agreement on the deal's **Documents** tab and choose **Referral Agreement** as its type.
3. Fill in **Referral Fee Amount** on the deal.
4. On the deal's **Tasks** tab, add a task named "Follow up on referral" and open it. Set **Repeat** to **Weekly** or **Every 2 weeks**, then pick the day in **On**. Each time you complete the task, DocJacket creates the next one.

**Keep the deal on an Open status until the fee is received.** Moving it to a Closed status ends the repeating follow-up, and so does closing, archiving or deleting the deal.

To start every referral with the same follow-up, put the repeating task in a Playbook. See [Playbooks](../templates/timeline-templates.md#repeating-tasks).

## When the fee comes in

1. When the other agent confirms the fee, move the deal to **Awaiting Commission** while you wait. This status is just a label for "the fee is confirmed and not paid yet". DocJacket does not act on it.
2. When you are paid, fill in **Referral Fee Received** with the date.
3. Move the deal to a Closed status. This ends the repeating follow-up.

## What this does not do

- It has no total owed report. The nearest thing is the **Referral Fee Amount** column in your transactions list, which you can sort. The column starts hidden: click **Columns** on the Transactions page and turn it on.
- It sends no reminder when a fee is overdue. The repeating follow-up task is the only reminder.

## Related pages

- [Transaction Statuses](./transaction-statuses.mdx)
- [Creating Tasks](../tasks/creating-tasks.mdx#repeating-tasks-recurring-weekly-tasks)
- [Document Settings](../settings/document-settings.md)
- [Transaction Configuration](../settings/transaction-configuration.md#custom-fields)
