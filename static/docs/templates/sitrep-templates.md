---
sidebar_label: Transaction Summary Templates
sidebar_position: 12
description: Configure reusable Transaction Summary templates (formerly SitRep templates) in DocJacket so transaction status updates go out consistently formatted every time.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/sitrep-templates -->
<!-- Source: docs/templates/sitrep-templates.md -->

# Transaction Summary Templates

:::note Formerly SitRep Templates
Transaction Summaries were previously called Situation Reports (SitReps). Transaction Summary Templates were previously called SitRep Templates. Only the name changed; your templates, schedules, and settings carry over as they were.
:::

Transaction Summary templates control the structure of transaction status reports. They decide which live transaction sections are included when you generate, send, or schedule a Transaction Summary.

Use Transaction Summary templates when different audiences need different report formats. For example, a client-facing weekly update may include key dates, tasks, and documents needed, while an internal update may include team-only notes.

## Custom and system templates

The Transaction Summary Templates page has two tabs:

- **Custom** — Templates your organization can create, edit, duplicate, and delete
- **System** — Pre-built DocJacket templates that can be viewed or duplicated

System templates are read-only. Duplicate a system template to create an editable custom version. The built-in system template is named **Standard Transaction Summary** (formerly Standard SitRep).

## Creating a Transaction Summary template

1. Go to **Templates > Transaction Summary Templates**
2. Click **New Template**
3. Enter the template name
4. Choose a category
5. Add an optional description
6. Add the sections you want included
7. Drag sections into the order they should appear
8. Click **Create Template**

Categories include:

- Custom
- Weekly
- Monthly
- Closing

Use categories to keep report templates organized and to make scheduling choices easier.

## See a sample before you use it

Open a saved template and click **Sample PDF**. DocJacket downloads the report with that template's sections, order and layout, filled in with an invented deal, so you can check how it looks before a client sees it. The sample is marked as a sample, uses no real deal, and is not sent to anyone. A new template needs to be saved first.

## Available sections

Transaction Summary templates can include these sections:

- **Property Details** — Address, county, MLS number, transaction type, and side
- **Contract Details** — Purchase price, earnest money and who holds it, financing, who pays title, and county
- **Key Dates** — Key date status indicators and closing timeline context
- **Parties & Contacts** — Buyers, sellers, agents, title, lender, and related contacts
- **Tasks** — Progress, upcoming tasks, and recently completed tasks
- **Documents** — Document progress by type and pending documents
- **Documents Needed** — Outstanding required documents with due dates and blocking flags
- **HOA Information** — HOA contact information and dues
- **Utilities Information** — The deal's utility providers (electric, gas, water, sewer, trash, internet), with provider name, phone, and account number. Enter them in the **Utility Providers** card on the transaction's **Overview** tab. The section is left out of the report when no providers are entered. See [Tracking utility providers](../transactions/transaction-overview.mdx#tracking-utility-providers).
- **Internal Notes** — Team-only. The notes on the deal's **Notes** tab and in the Notes field on its **Overview**
- **Custom Notes** — Notes typed at generation or send time
- **Commission Details** — Team-only. Which price the commission is based on, who pays it, the listing and selling splits, the broker fee, and any referral fee, cooperating agent commission or listing fee allocation

Each section pulls live data from the transaction when the report is generated.

The **Tasks** section honors each task's **Show on Transaction Summaries** eye: every task is included by default, and turning the eye off on a task keeps it out of reports without hiding it from your team. See [Task Options](../tasks/task-options.md#report-visibility).

## Internal notes vs custom notes

Be careful with note sections:

- **Internal Notes** prints the notes your team wrote on the deal. Leave it off client-facing templates.
- **Custom Notes** is text typed when generating or sending the report. Use it for a one-time cover message or explanation.

:::warning Keep team-only sections off client reports
**Internal Notes** and **Commission Details** are for your team. On a deal's **Reports** tab they start unticked, but a template that includes one ticks it, and a schedule with that template sends it. Leave both off any template you use for clients: keep one template for clients and one for your team. Use **Custom Notes** for a message to the client. A link that Sofia or a connected assistant makes leaves both sections out until you say yes.
:::

## Using a Transaction Summary template

Open a transaction and go to the **Reports** section. From there, you can:

1. Choose a Transaction Summary template
2. Review the selected report sections
3. Override sections for that specific send or PDF
4. Add custom notes if needed
5. Generate a PDF
6. Send the Transaction Summary to selected recipients

If the transaction has a delivery schedule, changing section toggles from the Reports page can update the scheduled Transaction Summary.

## Scheduling Transaction Summaries

From a transaction's **Reports** section, use **Schedule Delivery** to create or edit a recurring Transaction Summary schedule.

A schedule can include:

- Frequency
- Day of week
- Send time
- Recipients
- Template
- Section choices

You can pause, resume, edit, or delete the schedule from the Reports page.

## Editing templates

Editing a custom template changes the reusable template. It does not rewrite a report that was already sent.

On the template list, you can also duplicate templates. Duplicating is useful when you need a client-safe version, an internal version, and a closing-week version that are mostly the same.

## Tips

- Keep client-facing templates focused on useful status: key dates, tasks, documents, and next steps.
- Leave **Internal Notes** and **Commission Details** off client-facing templates.
- Include **Documents Needed** when your team wants missing-document status visible in reports.
- Use **Custom Notes** for one-off context instead of editing the reusable template.
- Duplicate system templates before customizing them.
