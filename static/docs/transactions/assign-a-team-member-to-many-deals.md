---
sidebar_label: Assign Many Deals at Once
sidebar_position: 14
description: Put your transaction coordinator (TC) or any team member on many existing deals at once from the Transactions list, using the bulk Assign action. What it changes, what it leaves alone, and its limits.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/assign-a-team-member-to-many-deals -->
<!-- Source: docs/transactions/assign-a-team-member-to-many-deals.mdx -->

# Assign a Team Member to Many Deals at Once

Need to add your transaction coordinator (TC) to every existing deal, or move a batch of deals to a different teammate? Use the **Assign** button in the bulk-action bar on the **Transactions** list. You don't have to open each deal.

## Steps

1. Open **Transactions**.
2. Tick the checkbox on each deal you want to change. The checkbox in the header row ticks every deal on the current page.
3. When the bulk-action bar appears (it shows how many are selected), click **Assign**.
4. Pick the team member from the menu.

DocJacket assigns each selected deal to that person and confirms with a message such as **Assigned 12 transactions**. If some fail, it reports the counts, for example **Assigned 10, 2 failed**.

## What Assign changes

- **A deal has one Assignee.** Bulk **Assign** sets the **Assignee** column on every selected deal to the person you pick. It replaces whoever was the Assignee before; it doesn't add a second person to the deal.
- **Open tasks stay where they are.** Bulk **Assign** changes the deal's Assignee only. Tasks already assigned to someone stay with them. To move a single deal's open tasks along with it, change the Assignee on that deal (click the Assignee in the Transactions list); DocJacket then asks **Reassign open tasks?** and lets you choose **Yes, reassign tasks** or **No, owner only**.
- **The new Assignee is notified** with a "Transaction assigned to you" notification for each deal.
- Each change is recorded in the activity log.

## Hand one deal over with Sofia {#ask-sofia}

Open the deal and ask Sofia, for example *"Give this deal and its open tasks to Dana."* The card shows how many open tasks move. When you approve, the deal and those tasks move and your teammate is notified. **Undo** puts back the deal, and the tasks that haven't changed since, for 7 days.

If you ask to move only the deal, the tasks stay with the people they are assigned to.

## Limits

- **One page at a time.** The header checkbox selects the deals on the page you are looking at. To cover more than that, set the list's page size to 100, or repeat on each page. Use the list's filters first (for example by status) to narrow the list to the deals you mean.
- **Active deals only.** The **Assign** button isn't shown while you are looking at archived deals. Restore them first (see [Restoring or Deleting an Archived Transaction](./restoring-an-archived-transaction.mdx)).
- **Not available on a view-only seat.** Assigning needs a seat that can edit transactions.
- **Only your team members appear in the menu.** To assign someone who isn't on your team yet, invite them first (see [User Management](../settings/user-management.mdx)).

## Related

- [Archiving a Transaction](./archiving-a-transaction.mdx), which uses the same bulk-action bar
