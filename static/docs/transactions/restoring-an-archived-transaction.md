---
sidebar_label: Restoring & Deleting
sidebar_position: 13
description: Bring an archived DocJacket deal back to your active list, what restoring returns and what it deliberately doesn't, how deleting works, and how an Owner or Admin restores a deleted deal from Recently deleted — including when DocJacket refuses to delete a deal.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/restoring-an-archived-transaction -->
<!-- Source: docs/transactions/restoring-an-archived-transaction.mdx -->

# Restoring or Deleting an Archived Transaction

An archived deal is easy to bring back: you can pull it into your active list at any time, yourself. A deleted deal can be brought back too: DocJacket keeps it, and an Owner or Admin can restore it from **Recently deleted** on the Transactions page. See [Deleted a deal by mistake?](#deleted-by-mistake)

## Viewing your archived deals

On the Transactions page, click **Archived** in the top right. The count badge tells you how many are waiting. The list works like the normal one: search, sort, and columns all behave the same. Click **Active Transactions** to go back.

## Restoring a deal

To unarchive a deal (bring it back from the archive), use any of these:

1. **Tick one or more rows** and click **Restore** in the bulk-action bar, or
2. **Use the row's ⋮ menu** and choose **Restore**, or
3. **Open the archived deal** — it still opens, with an amber banner reading *"This transaction is archived"* and the date — and click **Restore transaction** in the banner

You can also ask Sofia to restore it. The assistant puts up a Restore card, nothing changes until you approve it, and **Undo** on the card archives the deal again for 7 days. Restoring this way does the same thing as the **Restore transaction** button. See [Restoring an archived deal with Sofia](../ai-features/ask-ai-assistant.mdx#restore-archived-deal).

An archived deal is not locked: you can open it and read every tab without restoring it. Restore only when you want it back in your active list.

![Archived Transactions view with a row selected and the Restore action showing](/img/transactions/archived-transactions.png)

### What restoring brings back

- The deal returns to your **active Transactions list** and your active-deal counts
- **Documents** and **text-message threads** are un-archived
- **Client portal links** are reactivated — the link you sent works again
- **Tasks reappear** in your task list and on your calendar
- **Review queue** proposals that archiving expired are put back to pending

### What restoring does not bring back

This is the part worth knowing before you archive something you're unsure about.

:::caution Restore reverses the hiding, not the decisions
- **Task statuses stay where archiving left them.** Tasks that were open became **Skipped**, and they stay Skipped — they're visible again, but not open again.
- **Key dates stay Not Applicable.** Dates that were pending were marked N/A, and restoring does not make them pending again.
- **Deleted scheduled emails are gone.** Pending scheduled email is deleted at archive time and cannot be recovered — you'd reschedule it.

This is deliberate: restoring shouldn't silently reopen work someone decided was finished. After restoring a deal you intend to keep working, walk its **tasks** and **[key dates](./key-dates-and-financials.mdx)** and reactivate what should be live.
:::

If you're restoring a deal only to look something up — far and away the most common reason — none of this matters. It matters when you're putting a deal back into active service.

## Deleting a transaction

Deletion is a separate, heavier action, and it lives away from the list on purpose. Only an Owner or Admin can delete a deal, or restore a deleted one. Anyone else who can edit deals can archive and restore archived deals, and doesn't see **Delete Transaction**.

1. Open the transaction and click **Edit**
2. In the footer, click **Delete Transaction**
3. Confirm with **Delete Transaction**

**Did the deal fall through?** You can keep it instead. On an open deal the box first offers **Change status instead**. That button deletes nothing: it closes the box and takes you to the **Status** field, where you pick the status that fits, such as **Cancelled**, and click **Save Changes**. See [Cancelling or Closing a Transaction](./canceling-a-transaction.mdx).

![Delete Transaction dialog explaining what deleting does and that an Owner or Admin can restore the deal from Recently deleted, with Cancel and Delete Transaction buttons](/img/transactions/delete-transaction-dialog.png)

The picture shows the box on a deal that has already ended. The confirmation reads: *"This deletes the transaction. It disappears from every list, including the Archived view. Its unsent scheduled emails, reminders and messages are cancelled and do not come back, and its client portal links stop working."* Underneath: *"An Owner or Admin can restore it from Recently deleted on the Transactions page. To take it off your list without deleting it, use Archive instead."* Its client portal and agent portal links stop working everywhere, including the portal message board, until the deal is restored. The deal's documents also leave the **Documents** page and the document lists that your AI assistant and connected apps read. They come back if you restore the deal.

If someone who isn't an Owner or Admin reaches the delete anyway, it is refused with *"Only an Owner or Admin can permanently delete a transaction. You can archive it instead."*

### Deleted a deal by mistake? {#deleted-by-mistake}

Deleting hides the deal everywhere in the app, but the deal is kept, with its tasks, documents, key dates and contacts. An Owner or Admin can bring it back:

1. On the **Transactions** page, click **Recently deleted** (next to **Archived**).
2. Find the deal. Each row shows when it was deleted and the status it comes back in.
3. Click **Restore** and confirm.

![Recently deleted page listing deleted deals, each with the date it was deleted, the status it comes back as, the tasks and documents kept, and a Restore button](/img/transactions/recently-deleted.png)

The deal comes back with the status it had when it was deleted. A deal that was archived when it was deleted comes back to the **Archived** view. For a deal deleted before November 2026, DocJacket did not save its status; the row says so and shows the status it will get instead (your first open status), and you can change it after restoring.

What does not come back: deleting removed the deal's **unsent scheduled emails and reminders** and cancelled its unsent text messages, and the restore does not bring them back. Review-queue suggestions the delete expired stay expired. After the restore, check the deal's scheduled emails and reminders and set up again any you still need.

If you are not an Owner or Admin, ask yours to restore it, or open **Ask Sofia** and use **Send to support** with the deal's **address**. Sofia can also find a deleted deal for you: ask her about the deal you deleted.

:::danger Archive is almost always the right choice
Deleting cancels the deal's unsent emails, reminders and messages for good, and only an Owner or Admin can bring the deal back. If there is any chance you'll want the record — for a commission dispute, an audit, a broker file review, or just to remember what happened — **archive it instead**. Archiving costs you nothing: archived deals don't count against your active deals and don't appear in your working list.
:::

## When DocJacket refuses to delete a deal

If your office has compliance archival enabled, **closing** a transaction writes a hash-verified copy of it, kept for your organization's retention period. A deal under that protection **cannot be deleted** — DocJacket will not delete it, by design, because the record is being held for a retention period your brokerage set.

That's the system working as intended rather than an error. See [Security & Privacy](../getting-started/security-and-privacy.md) for how retention works, and talk to whoever administers your office if a record genuinely needs to go.

## Related

- [Archiving a Transaction](./archiving-a-transaction.mdx) — what archiving winds down, and archive vs. cancel vs. delete
- [Cancelling or Closing a Transaction](./canceling-a-transaction.mdx) — ending a deal with a terminal status
