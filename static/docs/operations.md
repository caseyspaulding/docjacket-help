---
sidebar_label: Overview
sidebar_position: 1
description: Use DocJacket's day-to-day work queues to see what needs attention, route inbound work, review drafts, and finish extraction saves.
---

<!-- Canonical: https://help.docjacket.com/docs/operations -->
<!-- Source: docs/operations/index.md -->

# Operations

Operations pages are the surfaces your team checks during the day to decide what needs attention next. They are not one single queue; each surface answers a different operational question.

:::tip Start here
- **Each morning:** open the [Dashboard](./dashboard.md), then the **Tasks** page in the sidebar.
- **Anything waiting for your OK** (emails, Sofia's changes, portal links) is in the [Review Queue](./pending-review.md), the icon in the top bar. The bell is different: it lists what already happened.
- **A contract you uploaded but never saved** waits under [Extraction Review](./extraction-review.md).
:::

This walkthrough opens the Review queue, shows what each tab holds, and explains how it differs from the bell.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxgkrcqu004ju023gl8nd7ls?embed_v=2"
    title="Work the review queue (and why it isn't the bell) - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## In this section

- [Dashboard](./dashboard.md) - Your daily overview, quick actions, pending uploads, closings, tasks, blocked deals, payments, and briefing
- [Intake Queue](./intake-queue.md) - Route unassigned emails, SMS, intake forms, and notes from Inbox to the right transaction
- [Review Queue](./pending-review.md) - Use the topbar drawer for pending uploads, ready drafts, scheduled sends, and recent activity
- [Extraction Review](./extraction-review.md) - Finish saving extracted contract data and review extraction history

## How the queues fit together

Use the **Dashboard** as your morning check-in. It points you toward closings, overdue tasks, blocked deals, outstanding payments, and uploads that still need review.

Use the **Intake Queue** workflow from **Inbox** when inbound emails, SMS, form submissions, or notes need routing to a transaction. This is assignment work: decide where an inbound item belongs, then accept the AI match, assign it manually, or dismiss it.

Use the **Review Queue** when drafts, automation output, scheduled sends, or pending uploads need a human decision. The old sidebar **Pending Review** page was retired; current review work lives in the document-tasks icon in the topbar.

Use **AI Extractions** when uploaded documents were scanned but still need to be reviewed and saved, or when you need the full extraction history behind a pending upload.

## Extraction lifecycle

Uploading a contract starts a workflow, but it does not create or update transaction data by itself. The normal lifecycle is:

1. **Upload** - Add documents through **Upload Documents** or transaction **Extract Data**.
2. **Scan** - DocJacket runs extraction and shows progress.
3. **Review** - Open the extracted data, citations, confidence, warnings, and changed-field comparison.
4. **Save** - Click **Create deal**, **Create Listing**, or **Update Transaction**.

If the scan finishes but the save step does not happen, the work is unfinished. Look for it in **Pending Uploads**, the topbar **Review queue**, or the **AI Extractions** page.

The key distinction is simple: **Intake Queue** routes inbound work to a transaction, **Review Queue** approves prepared work, and **AI Extractions** finishes document scans.
