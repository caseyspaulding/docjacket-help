---
sidebar_label: Transaction Statuses
sidebar_position: 7
description: How DocJacket transaction statuses work — filter transactions, organize Pipeline columns, and customize statuses to match your workflow.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/transaction-statuses -->
<!-- Source: docs/transactions/transaction-statuses.mdx -->

# Transaction Statuses

Every transaction in DocJacket has a status that tells you where it is in the process. Statuses help you filter the Transactions list, organize Pipeline columns, trigger automation, and decide whether a transaction is still open work or terminal history.

## Default status set

New organizations start with a broader status set than just Active and Closed. Common seeded statuses include:

| Status | What it means |
|--------|--------------|
| **Active** | The default open status for new transactions |
| **Pending** | Open work that is waiting on something before it moves forward |
| **Under Contract** | Contract work is underway |
| **New Lead**, **Pre Market Listing**, **Listing Set Up**, **MLS Active** | Listing and lead stages your team may use before or during active listing work. Each is still a deal, so it uses a deal slot and triggers deal automations. To track a prospect who has no contract yet, add a contact with the **Lead** type instead (see [Track a lead before there's a contract](../contacts/track-a-lead-before-theres-a-contract.md)) |
| **Obtaining Pre Approval**, **Submitting Offer** | Buyer-side stages before a full transaction is underway |
| **Transaction In Process**, **CTC Received**, **Closing Care** | Open transaction stages as the deal moves toward closing |
| **Impediment**, **Communication Stopped** | Open statuses for blocked work |
| **On Hold** | An open status for a postponed deal. Its reminders and automatic emails pause, and its work leaves your overdue lists (see [When a closing is postponed](#when-a-closing-is-postponed-and-you-have-no-new-dates)) |
| **Closed** | A terminal status for transactions that closed successfully |
| **Cancelled** | A terminal status for transactions that fell through or should stop active workflow |

Your organization may hide, reorder, or supplement these statuses.

## Status types

Each status has a type:

- **Open** — active work that appears in the normal Transactions Pipeline.
- **Closed** — terminal work that is complete.
- **Cancelled** — terminal work that stopped before closing.

Closed and cancelled statuses are terminal. When you move a transaction from an open status into a closed or cancelled status, DocJacket closes out related pending work behind the scenes. Incomplete key dates are cancelled, open tasks are skipped, pending scheduled messages and scheduled emails are cancelled or removed, and unsent reminders are cleared.

Buyer-offer stages are handled separately from the Settings status editor. A deal in an offer-type status does not appear on any Pipeline board. The Pipeline page's **Buyer Offers** tab shows offers received on your listings, grouped by offer status; it is not a list of deals.

## Using statuses

### Filtering your transactions

On the **Transactions** page, use the status filter to see only the deals in a specific state. For example, filter to **Active** to see current workload, or **Closed** to review completed deals.

### Pipeline view

The **Pipeline** page shows transactions as a Kanban board. Each column represents an active non-offer status. Drag and drop transaction cards between columns to update their status. If the save fails, DocJacket rolls the card back.

The Pipeline page also has **Tasks** and **Buyer Offers** tabs. Tasks are grouped by due date. Buyer Offers lists offers received on your listings by offer status (Submitted, Under Review, Countered, Accepted, Not Selected); it does not show deals.

### Changing a transaction's status

You can change a transaction's status in a few ways:

1. **From the transaction header** — Open the transaction and click the status chip
2. **From the pipeline** — Drag the card to a different column
3. **From the list** — Use inline status controls when available

### When a closing is postponed and you have no new dates

1. Click the status chip at the top of the deal and choose **On Hold**. The deal's reminders, scheduled emails and texts, task emails and Sofia's follow-ups stop going out. Nothing is deleted, and you can still send an email or text yourself.
2. When you have new dates, change the status back, then type the new dates. The tasks, reminders and emails that count from them move to the new day.

While a deal is On Hold:

- Its tasks and dates leave the lists on your dashboard, the overdue and due lists on the **Tasks** page, the **Deadlines** page, your morning brief and your deadline alerts.
- They stay on the deal itself, on the calendar, and in the **All** and **Pending** task lists.

Anything that came due while the deal was On Hold is not sent afterwards. If you chose On Hold by mistake and change the status back within 15 minutes, nothing is lost.

If you set a key date to **N/A** while the deal was postponed, open it and click **Restore** before you type the new date. The tasks that were skipped with it reopen. Scheduled emails that were cancelled don't come back, so add those again.

Don't clear a date instead: a key date with no date keeps its reminders on the old day. Don't archive or cancel the deal either: restoring it doesn't bring back its tasks, dates or scheduled emails.

## Custom statuses

If the default statuses don't match your workflow, create custom statuses in **Settings > Statuses** (the **Transaction Statuses** page). For example, some TCs add statuses like:

- **Under Review** — Contract received but not yet fully executed
- **Clear to Close** — All conditions met, just waiting for the closing date
- **Post-Closing** — Deal is closed but still has outstanding items

You can also ask Sofia in any chat, for example *"Add an open status called Clear to Close"*. She shows the new status on a card, and nothing is saved until you approve it. This is for people who can change your organization's settings.

In settings, you can add statuses, choose an Open/Closed/Cancelled type, set a custom color, reorder statuses, set the default for new transactions, hide statuses you no longer use, and delete eligible non-system statuses. The default status cannot be hidden until another status is set as the default. A non-system status cannot be deleted while transactions still use it.

Active non-offer statuses appear as columns in the main Pipeline view and as options in transaction status filters. Hidden statuses stop appearing in new status pickers, but historical transactions keep their saved status. Reminders that come due while a deal's status is hidden are not sent.

If you ask a connected AI app, such as Claude or ChatGPT, to hide a status that live deals use, DocJacket first tells it what happens to those deals and does not hide the status until the app confirms.
