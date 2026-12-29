---
sidebar_label: Calendar and Holidays
sidebar_position: 9
description: Configure Google Calendar task syncing and organization holidays used by business-day scheduling rules.
---

<!-- Canonical: https://help.docjacket.com/docs/settings/calendar-and-holidays -->
<!-- Source: docs/settings/calendar-and-holidays.md -->

# Calendar and Holidays

Use **Settings > Calendar** and **Settings > Holidays** to control how dates sync and how business-day rules skip closed days.

:::note Can't find **Holidays**?
**Holidays** is in the **Advanced** group of the Settings menu. Click **Advanced** to open it; the group starts collapsed. Anyone who is not an Owner or Admin sees the Advanced group only when an owner or admin has turned on **Advanced settings** for their role in **Settings > Roles**. **Calendar** is in the **General** group.
:::

## Calendar sync

DocJacket can sync closings and key dates to your connected Google Calendar when calendar sync is enabled for the transaction.

In **Settings > Calendar**, you can choose whether task due dates also sync to Google Calendar.

When task syncing is on:

- Tasks with due dates appear on Google Calendar
- Task dates appear alongside closings and key dates
- Re-added task events usually appear on the next sync

When task syncing is off:

- Existing task events are removed from Google Calendar within a few minutes
- Closing dates and key dates still sync
- Task due dates remain visible inside DocJacket and in the morning brief

Each transaction also has a Google Calendar toggle on its Overview. Turn that off to hide just that transaction from Google Calendar without disconnecting Google Calendar for the whole organization.

### Only sync my deals

By default, calendar sync puts every synced transaction in your organization on your Google Calendar. If you're on a team and only want your own, turn on **Only sync my deals** in **Settings > Calendar** — your calendar then shows just the deals assigned to you or created by you, and events from other deals are removed from Google automatically. The setting is per person; teammates' calendars aren't affected.

If you delete a DocJacket event from Google Calendar by hand, DocJacket respects that: the date stays in DocJacket, but that event won't be pushed back onto your Google Calendar.

## Outlook, Apple Calendar, or any other calendar: subscribe

Calendar sync only pushes to **Google Calendar**. Connecting an Outlook account under **Settings > Integrations** does not sync closing dates or key dates to Outlook.

To see your closing dates and deadlines in Outlook (or Apple Calendar), use **Settings > Calendar > Subscribe from any calendar**:

1. Click **Create subscription link**.
2. Copy the link.
3. In Outlook, add it as a calendar you subscribe to from the internet (in Apple Calendar, **New Calendar Subscription**).

The subscription covers deadlines across all deals in your workspace, needs no account connection, and updates itself as dates change. It's read-only on your side: you change dates in DocJacket, not in Outlook.

To send a calendar invitation for one date to other people on a deal, use [Calendar Invites](../calendar/calendar-invites.md) instead.

## Holidays

Organization holidays count as non-business days for business-day scheduling rules.

Holidays affect:

- Task rules that use business days
- Scheduled emails that use business-day timing
- Working-hours email deferral when **Skip on organization holidays** is enabled

## Managing holidays

From **Settings > Holidays**, you can:

- Import US federal holidays for the current year and the next two years
- Add a custom holiday
- Mark a holiday as recurring every year
- Turn a holiday off and on
- Edit or delete a holiday you added, from the **...** menu on its row

Each holiday you added has an **Observed** switch. Turn it off if your office works that day: the row is dimmed and reads "we work this day", and deadlines can fall on it. For a holiday that repeats every year, the switch applies to every year. Turn it back on to count it as a holiday again.

Add office closures and local holidays that should delay automated reminders or task schedules.

### Ask Sofia {#sofia-holidays}

You can ask Sofia to add or turn off holidays. For example, *"We're closed the Friday after Thanksgiving."* She shows a card, nothing changes until you approve it, and you can **Undo** it for 7 days.

She can also rename or move a holiday you added, and turn a holiday back on. A US federal holiday can only be turned off or on, for one year or every listed year. She doesn't delete holidays.

This needs an Owner or Admin, or a role with **Advanced settings** turned on.
