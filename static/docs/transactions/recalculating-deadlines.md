---
sidebar_label: Recalculating Deadlines
sidebar_position: 9
description: Why some transaction dates move automatically when you change the contract or closing date and others don't — and how to get every deadline right.
---

<!-- Canonical: https://help.docjacket.com/docs/transactions/recalculating-deadlines -->
<!-- Source: docs/transactions/recalculating-deadlines.mdx -->

# Recalculating Deadlines

A common surprise: you update the **Contract Date** or **Closing Date**, but the other deadlines don't move. Whether a date recalculates depends entirely on **how it was created**.

## Which dates follow a change, and which don't

A key date follows another date only when it has a **rule**: an anchor date plus a number of days. In a Playbook these are the date rule types:

- **Relative to anchor date** — counts a number of days (calendar or business) from another date, such as *Inspection Deadline = Effective Date + 10 days*. A Relative date recalculates when its anchor changes.
- **Manual entry** — no rule. The date starts blank on the deal, and you type it in, or the contract fills it in when it states that date. A Manual date never moves on its own.
- **Fixed day number** — uses a fixed day number. See [Key Date Library](../templates/task-templates.md).

Dates you type on the deal, and exact dates read from a contract, have no rule either, so they stay put until you change them. A deadline the contract gives as a number of days does have a rule: see the next question.

### My contract only gives the number of days. Will DocJacket work out the date?

Usually, yes. When DocJacket reads a contract that says, for example, "inspection within 10 days", it counts the date from the date the contract counts from (usually your state's binding date) and fills it in. A period that counts from an event that hasn't happened yet, such as receiving the title commitment, gets no date until you enter one. Check the dates on the deal after the contract is read.

**If you correct the start date later, these deadlines move with it.** This covers the inspection, appraisal, financing, title, earnest money and additional deposit deadlines, when the contract gives them as a number of days. One counted from closing moves when the Closing Date changes. These stay where they are:

- a date the contract states outright
- a date you changed yourself
- a date that is **Completed**, **Waived** or **N/A**

This applies to contracts read on or after December 25, 2026. On a deal whose contract was read before that, those deadlines stay put, so check them when you change the start date.

This video shows a key date change on a deal: which deadlines follow it, which stay put, and how to reset one you changed by hand (2 minutes).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/yBcbwkLtPuQ?rel=0"
    title="Which deadlines recalculate, and which don't - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## What happens when you change an anchor date

When a key date's value changes — say you push Closing back a week — DocJacket automatically recalculates everything built to depend on it. This happens however the date was set: typing it, the deal edit page, a contract uploaded onto the deal, a form submission, an e-signature confirmation, Follow Up Boss, the public API, Sofia or a connected assistant, and Undo.

What follows the change:

- **Computed key dates** anchored to it shift by their rule
- **Task due dates** that were anchored to it (from a Playbook) move too
- DocJacket may show a **cascade preview** first, so you can review the affected dates and tasks before saving
- When you move the closing date, the preview also lists dates in the week before closing that have no rule, under **These won't move. Should they?** Tick the ones to move with closing. If a date came from the contract, check the amendment or extension first

A changed key date's own **reminders** and **scheduled emails** move with it only when the change is made on the deal edit form, on the Listing tab, by approving a counter-offer or an [Amendment changes](./amendments-and-counter-offers.mdx) card, or by Undo. The other ways a date can change above move computed key dates and Playbook task due dates, not that date's reminders and scheduled emails.

Dates can chain: Final Walkthrough counts from Closing, and Closing counts from the Effective Date. One recalculation updates a chain in order, starting with the date it counts from, so you don't need to recalculate again. It doesn't matter where each row sits in the timeline.

Dates and tasks with a plain fixed date are left alone. So are dates that are **Completed** or **N/A**, and any date you've manually overridden.

### If you remove a date that others count from

The key dates that count from it keep the day they had and show **Missing anchor**. Check that each day is still right, or open the key date and enter the right one. If you put the removed date back with a new day, they are worked out from it again.

## Getting every deadline right

If you changed the contract or closing date and the other deadlines didn't follow, those deadlines have no rule: they were typed in, stated as a date in the contract, or read from a contract before December 25, 2026. To fix them:

1. **Apply a Playbook / timeline template** to the transaction. The deadlines it adds, and the ones that had no date yet, are computed dates that recalculate from your contract/closing date from then on. A date that was read from the contract keeps its date and doesn't take the Playbook's rule. See [Playbooks](../templates/timeline-templates.md).
2. Or **edit each deadline by hand** — dates with no rule won't move on their own.

If a key date *is* computed but shows a stale value because it was manually overridden, open its drawer and use **Overridden — reset** to recompute it from its anchor.

**Overridden — reset** only appears on a date that has a rule (an anchor plus an offset). A date with no rule never shows it.

**Your state doesn't use one of the anchor dates?** Deadlines count from whichever binding date your Playbook names (Effective Date, Acceptance Date or Binding Agreement Date). See [Which date your deadlines count from](../calendar/anchor-dates.md#which-date-your-deadlines-count-from) to pick the one your state's contract uses.

### A date shows "Not calculated"

The date it depends on is set, but this date hasn't been filled in from it yet. Click **Recalculate** next to the **Not calculated** label (on the key date or in the expanded row). If you don't see the button, your seat is read-only. See [Key Dates & Financials](./key-dates-and-financials.mdx) for what **Missing anchor** and **Needs a date** mean.

## Why aren't my key dates in chronological order?

The timeline on a deal has its own order. It isn't always in date order:

- **When you first add a Playbook to a deal**, its key dates are listed in the order saved in the Playbook, including the ones with no date yet. Other dates already on the deal, from the contract or typed by you, are fitted in by date. Any of those with no date go last.
- **After that, rows stay where they are.** Nothing moves when a date changes, or when you add another Playbook. A new date you type, or one read from a later contract, goes at the bottom.
- **You can drag rows** into any order you want.

To put them all in date order, click **Sort by date** above the timeline. It lists the earliest date first and the ones with no date last, and saves that order. (Date-driven views, like upcoming deadlines and the calendar, always go strictly by date.)

## A note on task due dates

A task's **Due Date** in the task drawer is a single date you set directly (and can clear). Tasks that got their due date from a Playbook template are anchored to a key date and recompute automatically when that key date moves. If a task keeps snapping back to a key date and you want a permanently fixed date, that anchor lives on the [task template](../templates/task-templates.md) — adjust it there.

See also [Key Dates & Financials](./key-dates-and-financials.mdx).
