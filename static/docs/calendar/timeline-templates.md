---
sidebar_label: Playbooks on a deal's timeline
sidebar_position: 2
description: Apply Playbook templates to a DocJacket transaction. Set up key dates, tasks, and automations automatically by transaction type.
---

<!-- Canonical: https://help.docjacket.com/docs/calendar/timeline-templates -->
<!-- Source: docs/calendar/timeline-templates.mdx -->

# Playbooks & Key Dates

Playbook templates are pre-built workflows for different transaction types. Use one on a transaction and DocJacket can create the key dates, tasks, due-date rules, and automations that belong to that deal.

:::tip Setting up your Playbooks?
This page covers the key dates a Playbook puts on a deal. To build or tune the Playbooks themselves, start with [Set up your Playbooks](../templates/set-up-your-playbooks.md).
:::

The **Key Date Library** holds reusable date rules. **Playbooks** consume those key dates and add the tasks, due-date offsets, phases, assignments, and automation that use them.

## Generating a closing timeline from Overview

1. Open a transaction
2. Go to the **Overview** tab
3. In the Overview header, click **Apply Playbook**, or **Add another Playbook** if the deal has one
4. Choose a Playbook template that matches the transaction type, side, and state
5. Review the anchor dates, key dates, task counts, owner assignments, phases, and replacement option
6. Apply the template

This flow applies one Playbook template at a time. It is the best path when you want DocJacket to create or replace the transaction's key-date timeline and linked task workflow from the transaction's anchor dates.

When the template is applied, DocJacket creates the calculated key dates and any linked tasks for that transaction. If the transaction already has Playbook-generated items, the replacement option removes previously-applied template items while preserving manually added items and dates extracted from the contract.

## Adding a Playbook from the Tasks tab

The transaction **Tasks** tab also has **Add Playbook**. It opens the same window as **Apply Playbook** and **Add another Playbook** in the Overview header, and it adds the same things: the Playbook's key dates, tasks, and documents.

- You add one Playbook at a time. To add another, click **Add Playbook** again.
- In the preview, uncheck the key dates and tasks you don't want.
- Dates you set, dates from the contract and dates another Playbook set stay as they are. A key date with no date yet gets one if this Playbook can calculate it.
- If you add the same Playbook again, a date it calculated that nobody changed moves to the Playbook's current rule. The preview shows the new date.
- The created tasks stay grouped under the Playbook name.
- Due dates calculate from the transaction's existing key dates when the Playbook has due-date rules.

## What's in a template

Each template includes:

- **Key Dates** — Important dates like inspection period, appraisal, financing, final walkthrough, possession, and closing
- **Date rules** — Each key date can calculate relative to another date, such as "10 days after Effective Date" or "1 business day before Closing"
- **Tasks** — Work items tied to those key dates
- **Automations** — Prepared emails or rules tied to tasks and dates

## Viewing your closing timeline

DocJacket offers two views:

- **Pipeline view** — A horizontal visual overview of key dates. Complete, upcoming, overdue, and needs-date items are easy to spot.
- **Vertical checklist view** — A vertical list of key dates with statuses, phases, governed Key Date Type chips, linked tasks, reminders, and visual ordering.

Toggle between them with the view switch at the top.

## Adding custom key dates

Templates are a starting point. You can always add custom key dates for dates the template doesn't cover:

1. Click **Add** on the closing timeline
2. Enter the key date name, Key Date Type if applicable, category, date, position, and description
3. Open the key-date drawer to link tasks, add reminders, or adjust notes

For reusable date logic, manage the rule in **Templates > Key Date Library** so future Playbooks can use the same definition.

## When dates change

When a transaction date changes, review the affected key dates and tasks in the Overview timeline. Template-generated items keep their anchor-date relationship so the transaction timeline can stay tied to the same source dates.

If a moved key date affects linked tasks or downstream key dates, DocJacket shows a cascade preview before applying the change. Completed dates, manually overridden dates, and missing-rule items may be locked until you reopen, reset, or edit the underlying rule.

## Creating your own templates

Go to **Templates → Playbooks** to create custom Playbook templates for your workflow. Use **Templates > Key Date Library** to manage reusable key date types and rules that Playbooks can consume.
