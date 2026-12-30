---
sidebar_label: Portal Visibility
sidebar_position: 5
description: Show, hide, restrict, and control download access for transaction documents on DocJacket client and agent portals.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/portal-visibility -->
<!-- Source: docs/documents/portal-visibility.md -->

# Portal Visibility

Portal visibility controls whether a transaction document appears inside a client or agent portal. It is separate from disclosure packages, email attachments, Google Drive export, and e-signature workflows.

Use portal visibility when someone should have ongoing access to a document from their transaction portal. Use a disclosure package when someone needs a specific packet of documents with recipient links, acknowledgement, expiry, and package activity tracking.

## Where to control visibility

1. Open a transaction
2. Go to **Documents**
3. Stay on the **Files** subtab
4. Find the document. It may be inside a folder
5. Open the file's **...** menu and choose **Show on Agent & Client Portals**

DocJacket opens the **Portal Visibility** panel so you can choose who can see it and whether downloads are allowed.

## Are there visibility triggers?

No. There is no automatic or scheduled visibility trigger that shows a document, task, or field on a portal at a set time or when something happens. Visibility is something you set:

- **Documents**: per document from the file's **...** menu, as described above.
- **Tasks**: per task with **Show on Portal**. See [Task options](../tasks/task-options.md).
- **Custom fields**: a **Show when** rule can show or hide a custom field depending on the deal. See [Transaction Configuration](../settings/transaction-configuration.md#show-a-field-only-on-some-deals-show-when-rules).
- **Playbook tasks**: tasks in a Playbook can be conditional, so they only appear on deals that match. See [Conditional tasks](../templates/timeline-templates.md#conditional-tasks).

## Visibility choices

The **Portal Visibility** panel lists the transaction's portal contacts, each with a checkbox:

- **Everyone with portal access**: leave every contact unchecked.
- **Only some people**: check the contacts who should see it.

Then click **Show on Portals** (or **Save** when the document is already visible). To hide the document from the portal entirely, open the **...** menu again and choose **Hide from Agent & Client Portals**. It is hidden right away.

Contact restrictions use the transaction's portal contacts. If no contacts have portal access on the transaction, there may be no contact list to choose from yet.

## Download permission

When a document is visible on the portal, you can also choose whether recipients may download it.

- **Download allowed** — Portal viewers can open the document preview/download controls.
- **Download disabled** — The document can still be listed for eligible portal viewers, but download and preview controls are withheld.

Use download-disabled visibility when you want the portal to acknowledge that a document exists without giving the recipient a local copy from the portal.

## What portal viewers see

Portal-visible documents appear in the portal's **Documents** card, grouped by category. The portal respects both rules:

- The document must be portal-visible.
- If specific contacts were selected, the viewer's portal contact must be in that selected list.

Hidden documents, internal files, and documents restricted to other contacts do not appear to that portal viewer.

A document may be shared only with people who aren't listed, such as someone who no longer has portal access on the deal. The **Portal Visibility** window then says **This is not shared with anyone listed here. Tick who should see it.** or **This is shared with chosen people only. None of them has portal access now.**

## Portal visibility vs. other sharing

Portal visibility is not the same as these other document actions:

- **Share link** — Creates an individual document share flow from the file's **...** menu.
- **Share disclosure package** (in the **⋯** menu on the Documents tab) — Creates a grouped packet of documents with recipient links and package-level activity.
- **Send for Signature** — Sends an uploaded document or form packet for e-signature.
- **Email/SMS attachment** — Sends a copy or link through a message workflow.
- **Google Drive export** — Copies documents into a linked Drive folder.

Changing portal visibility does not automatically send a portal link. If the recipient does not already have portal access, create or send their portal link from the transaction **Portal** tab or the **Contacts** tab.

## Good patterns

- Share only final or reviewed files unless your team intentionally exposes drafts.
- Restrict buyer-only, seller-only, or agent-only documents to the relevant portal contacts.
- Turn off downloads for sensitive documents when you want visibility without portal download access.
- Use disclosure packages for review packets that need acknowledgement or a clean recipient activity trail.
- Re-check the transaction **Portal** tab preview after changing visibility on sensitive files.
