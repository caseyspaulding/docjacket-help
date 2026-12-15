---
sidebar_label: Microsoft Outlook
sidebar_position: 3
description: Connect Microsoft 365 to DocJacket to send and receive Outlook email, and get your DocJacket deadlines into Outlook with a calendar subscription link.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/microsoft-outlook -->
<!-- Source: docs/integrations/microsoft-outlook.mdx -->

# Microsoft Outlook

Connect Microsoft services from **Settings > Integrations**. Each Microsoft card has its own connection status and connect, reconnect, or disconnect action.

## What's included

### Outlook Mail

Connect Outlook Mail to send transaction email through Microsoft 365. Outlook Mail powers:

- Transaction email compose, reply, reply-all, and forward
- Scheduled one-off emails from the Email tab
- Scheduled emails from tasks, key dates, reports, and automation rules
- Sent-message history stored with the transaction in DocJacket
- Attachment sending from transaction documents or uploaded files

Sofia reads a connected Outlook inbox by default once you approve Microsoft's permission screen, and you can turn it off for each mailbox. See [Let Sofia read your Outlook inbox](./outlook-mail-reading.mdx).

### Outlook Calendar

The Outlook Calendar card connects Microsoft calendar access from the integrations page.

Connecting Outlook Calendar does **not** put your closing dates, key dates, or tasks on your Outlook calendar, and it can't send [calendar invites](../calendar/calendar-invites.md) (those are organized from Google Calendar). To get your deadlines into Outlook, use the subscription link at **Settings > Calendar > Subscribe from any calendar** and add it to Outlook as a subscribed calendar. See [Calendar and Holidays](../settings/calendar-and-holidays.md#outlook-apple-calendar-or-any-other-calendar-subscribe).

### OneDrive

The OneDrive card connects Microsoft file access from the integrations page. The current transaction document import and linked-folder workflow is Google Drive-specific.

## Connecting

1. Go to **Settings > Integrations**
2. Find the Microsoft service you want to connect
3. Click **Connect**
4. Sign in with your Microsoft account
5. Grant the requested permissions

If Microsoft says you need admin approval, send your admin [Approve DocJacket for your Microsoft 365 organization](./microsoft-365-admin-approval.mdx).

If the card shows **Expired**, click **Reconnect** so DocJacket can refresh the permission.

## Tips

- Connect Outlook Mail if your organization sends transaction email from Microsoft 365.
- If Outlook Mail disconnects, reconnect it before relying on scheduled email sends.
- Connected Outlook mailboxes are listed under the Outlook Mail card, each with a **Default for sending** radio button. You have one default across Gmail and Outlook together, so an Outlook mailbox can be your default even if you also have Gmail connected. Connecting another mailbox never changes your default; only choosing one does.
- The **+ Add another Gmail account** and **Remove** buttons are Gmail-only. Outlook rows are for choosing your default and checking the account address.
- See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from) for how the default and the deal's assignee decide the From address.
