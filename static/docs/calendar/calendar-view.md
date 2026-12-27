---
sidebar_label: Calendar View
sidebar_position: 5
description: Month and week views of DocJacket dates — closings, key dates, tasks, and custom events across transactions, colored by agent or type, with the client's last name in each title.
---

<!-- Canonical: https://help.docjacket.com/docs/calendar/calendar-view -->
<!-- Source: docs/calendar/calendar-view.mdx -->

# Calendar View

The Calendar page in the sidebar shows upcoming dates across your transactions — closings, key dates, task due dates, and custom events in one view.

![Calendar month view with color-coded closing, key date, task, and event entries](/img/calendar/calendar-view.png)

## Navigating the calendar

- **Month and Week views** — Switch between a monthly overview and a detailed weekly view with time slots
- **Navigate dates** — Move forward and back by month or week, or jump to today
- **Click any day** — The agenda panel shows all events for that selected day
- **Add Event** — Create a custom event with subject, description, location, date/time, all-day setting, and color

On desktop, the agenda appears beside the calendar. On mobile, it appears below the calendar.

## Color by Agent or Type {#color-by}

Above the calendar, **Color by** has two buttons: **Agent** and **Type**. **Agent** is the default, and DocJacket remembers the one you choose.

- **Agent** colors each entry by the agent on that deal, so you can tell whose deal a date belongs to. A row of agent names appears under the legend. Click an agent's name, then pick a swatch to set their color, or the crossed-out swatch for **No colour**. The colors are yours; other team members choose their own. Entries for deals with no agent, or an agent you haven't given a color, show in their type color.
- **Type** colors entries by what they are:
  - **Closing** — Transaction closing dates
  - **Key Date** — Important transaction deadlines
  - **Tasks** — Due dates for open tasks
  - **Event** — Custom calendar events you added manually

The legend at the top shows the type colors. A custom event you gave its own color keeps that color in either mode.

## Can I filter the calendar?

The Calendar page has no filters. Use [**Color by**](#color-by) to tell deals or entry types apart. To see only overdue dates, or this week's or this month's, use the [Key Dates list](./key-dates.md#filtering).
## What an entry says {#entry-titles}

A closing, key date, or task entry is titled with the name, the client's last name, and the street, joined with hyphens:

`Closing Date-Smith-123 Main St`

The client is the deal's main buyer or tenant on your side, or the seller or landlord when you list. If a deal has no client yet, the title is the name and street only. Hover over an entry to see the whole title and the agent when the calendar clips it.

The client's last name appears in DocJacket's own calendar only. Google Calendar, the subscribed calendar feed, external invites and the client portal keep the titles without it.

## Day agenda

Click any day to see the full agenda panel. From here you can:

- Click an event to see its details
- Add a new event to that day with the **+** button
- Review event time, all-day status, and location when available

## Google Calendar

If Google Calendar is connected, the Calendar page shows **Sync to Google**. Use it to push closings, key dates, and tasks to Google Calendar.

If Google Calendar is not connected, the page shows **Connect Google**, which takes you to **Settings > Integrations**.

DocJacket treats DocJacket as the source of truth for transaction dates. Update dates and tasks in DocJacket, then sync those changes out to Google Calendar. This is not a general two-way import of all external calendar events.

Task due dates sync only when task calendar sync is enabled in **Settings > Calendar**. A transaction can also be hidden from Google Calendar from its Overview calendar-sync card.

## Tips

- Use the calendar to spot busy days — if you have 3 closings on the same day, you'll see it immediately
- Use custom events for meetings, showings, or internal reminders that are not transaction key dates
- Use **Settings > Integrations** to manage calendar connections
