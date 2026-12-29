---
sidebar_label: Key Date Library
sidebar_position: 4
description: Build reusable key date rules with anchor dates, offsets, business-day handling, and governed key date types.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/task-templates -->
<!-- Source: docs/templates/task-templates.md -->

# Key Date Library

The Key Date Library stores individual reusable date rules. These are the building blocks that Playbook templates use to create a transaction timeline.

Examples:

- Final Walkthrough Date = Closing Date - 1 business day
- Possession Date = Closing Date + 1 business day
- Inspection Deadline = Effective Date + 10 calendar days

A key date template is the date-logic layer. A Playbook is the workflow layer that consumes those dates and attaches tasks, due-date offsets, and email automation.

## Key Date Library page

Go to **Templates > Key Date Library** to manage reusable key date definitions.

![Key Date Library page with My Key Dates, DocJacket Key Dates, filters, Import CSV, New Key Date, and key date cards](/img/templates/key-date-library-list.png)

The page has two tabs:

- **My Key Dates** — key dates your organization owns and can edit
- **DocJacket Key Dates** — ready-made key dates DocJacket provides, available to every organization

DocJacket key dates are read-only. Use **Copy to My Key Dates**, **Duplicate**, or **Duplicate as Custom** to create an editable organization-owned version. Your copy shows a **Copied from** line naming the key date it started from.

Use the filters to narrow the list by:

- **State** — the first dropdown, which starts as **All States**. **General** is one of its choices, for key dates that are not tied to a state. Picking **General** (or any state) hides every key date filed under a different state, so a search can show 0 results.
- **Side** — Buyer, Seller, or Both
- **Status** — Active or Inactive
- **Search** — key date name or description

If a search for a key date shows 0 results, set the first dropdown back to **All States**, then check **Side** and **Status**. When any filter is on, a **Clear filters** button appears beside the search box; it resets them all. While you type in the search box, the list searches both tabs at once, so a result can be a DocJacket key date even when you are on **My Key Dates**.

On **My Key Dates**, use **Import CSV** when you need to add multiple key dates at once.

### Key dates you create inside a Playbook

A key date you make with **Create New** in a Playbook's **Add Key Date** drawer is also saved to **My Key Dates**, so it appears on this page and can be added to other Playbooks. The Playbook's own drawer has the same two tabs (**My Key Dates** and **DocJacket Key Dates**), a search box, and a state dropdown that starts as **All states**. Its link **Manage the Key Date Library** opens this page. The new key date is saved under the Playbook's state, or under **General** when the Playbook has no state.

Key dates saved before December 29, 2026 now show their state too, when every Playbook that uses the date is for that one state. They are no longer suggested for other states.

## Creating a key date rule

1. Go to **Templates > Key Date Library**
2. Click **New Key Date**
3. Enter a name, such as "Final Walkthrough Date"
4. Choose a **Key Date Type** when the date maps to a governed DocJacket concept
5. Choose the state and side if applicable
6. Set the priority and display order
7. Set the date calculation rule
8. Save the key date

The editor title may say **New Key Date Template** or **Edit Key Date Template**. The Templates hub and list page label this area **Key Date Library**.

## Template settings

A key date template includes:

- Name
- Description
- Key Date Type
- State
- Side
- Display Order
- Priority
- Active or Inactive status

DocJacket key dates are read-only. Duplicate one before editing it.

## Date calculation rules

A key date can use one of three calculation types:

- **Relative to anchor date** — Calculates from another date, such as Closing Date or Effective Date.
- **Fixed day number** — Uses a fixed day number.
- **Manual entry** — Creates a key date that users fill in manually on the transaction.

For relative rules, configure:

- **Anchor Date** — The date this key date depends on, such as Closing Date.
- **Offset Direction** — Before or after the anchor.
- **Days Offset** — How many days from the anchor.
- **Day Calculation** — Calendar days or business days.

The editor shows a live date-rule preview, such as:

```text
1 day before Closing Date (business)
```

![Key date rule editor with template settings, Key Date Type, state, side, priority, and a live date calculation preview](/img/templates/key-date-rule-editor.png)

## Governed Key Date Types

Use **Key Date Type** when the date maps to a standard DocJacket concept such as Closing Date, Effective Date, Inspection Deadline, Financing Deadline, Final Walkthrough, or Possession Date.

Governed types help DocJacket connect the same concept across:

- Playbooks
- Transactions
- Calendar visibility
- Reports
- Smart fields
- Integrations

The name can still match your team's language. If the name looks like a known key date type, DocJacket can suggest the governed type for you.

Leave **Key Date Type** blank for organization-specific dates that do not map to a standard concept.

A Playbook holds one key date for each Key Date Type, because a deal keeps one of each. Adding a second date with a type the Playbook already has is refused, and the message names the date that already holds the type. When you use **Create New** in the Playbook builder, the message offers **Add without a key date type**. When you use **From Library**, use the date that is already there or change the library key date's type in **My Key Dates**. See [Adding key dates](./timeline-templates.md#one-key-date-per-key-date-type).

:::tip Set a governed type whenever you can
A governed **Key Date Type** is what connects the same date across Playbooks, the calendar, reports, smart fields, and integrations. The name can still match your team's language — the type is what makes automation reliable. Only leave it blank for truly organization-specific dates.
:::

## State, side, priority, and status

Use state and side when a rule only applies to a particular workflow. For example:

- Florida buyer side
- Texas seller side
- Both sides

Priority controls how important the key date appears in lists and reports.

Inactive key dates stay in the library but are hidden from normal template selection. Use inactive status for old rules you do not want users to add anymore.

## CSV import

Use **Import CSV** from **My Key Dates** when you need to add multiple key dates at once.

After importing, review each key date for:

- Correct name
- Correct governed type
- Correct anchor date
- Correct offset and day calculation
- Correct state and side

## Deleting key dates

DocJacket prevents deleting a key date while it is still referenced. If delete is blocked, the dialog lists what still points to it, such as:

- Transaction key dates created from this template
- Other key date templates that depend on this one
- Reminder rules that still point to this template

Update or remove those references first, then delete the key date.

## How Playbooks use key dates

Playbook templates consume key dates. Tasks should reference the key date they depend on instead of recreating the same date logic.

Good:

- Task due = Final Walkthrough Date - 3 days

Avoid:

- Task due = Closing Date - 4 days because that happens to equal the walkthrough date

Keeping the date rule in the Key Date Library prevents drift when the rule changes later.

## Custom key dates

Leave **Key Date Type** blank for organization-specific dates that do not map to a standard DocJacket concept. Custom key dates can still be used in Playbooks and transactions, but governed types make automation, reporting, calendar sync, and smart fields more reliable.

## Tips

- Use governed Key Date Types whenever the date maps to a standard transaction concept.
- Use custom key dates for internal or state-specific events that DocJacket should not treat as a standard concept.
- Prefer business-day rules when the contract language says business days.
- Keep the key date rule here and let Playbook tasks reference it.
- Duplicate shared key dates instead of editing around them in a Playbook.
