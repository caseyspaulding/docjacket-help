---
sidebar_label: Microsoft Outlook
sidebar_position: 3
description: Connect Microsoft 365 to DocJacket to send and receive Outlook email, send key-date invites from Outlook Calendar, and get your deadlines into Outlook with a calendar subscription link.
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

Connect **Outlook Calendar** to send [calendar invites](../calendar/calendar-invites.md) for key dates from your Outlook calendar. On a work account, your IT admin may need to approve DocJacket first. Once the card says **Connected**, open a deal, click a key date, open **Calendar invite**, check the address the invite comes from, tick who should get it and click **Send invite**. Each person gets an invitation they can accept or decline, and their answers show on the key date.

Connecting Outlook Calendar does **not** put your closing dates, key dates, or tasks on your own Outlook calendar. To get your deadlines into Outlook, use the subscription link at **Settings > Calendar > Subscribe from any calendar** and add it to Outlook as a subscribed calendar. See [Calendar and Holidays](../settings/calendar-and-holidays.md#outlook-apple-calendar-or-any-other-calendar-subscribe).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxrnpre80912nq1jnp7t2ow9?embed_v=2"
    title="Send calendar invites from Outlook - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### OneDrive

The OneDrive card connects Microsoft file access from the integrations page. The current transaction document import and linked-folder workflow is Google Drive-specific.

## Connecting

1. Go to **Settings > Integrations** and find **Outlook Mail** under **Microsoft 365**
2. Click **Connect**
3. Sign in with your Microsoft account and approve Microsoft's permission screen
4. Your address appears under **Connected Outlook accounts**. Select the circle next to it to make it your default mailbox for sending

![The Outlook Mail card on Settings > Integrations, with one connected Outlook account, its default-mailbox circle, and the Turn off link for Sofia reading the inbox](/img/integrations/outlook-mail-card.jpg)

Sofia reads a connected Outlook inbox to file mail about your deals. Click **Turn off** on the mailbox's row if you'd rather she didn't. Sending isn't affected.

To send from Outlook on a deal, open the deal's **Email** tab, click **Compose**, click **From** and pick your Outlook mailbox. Tick **Use this mailbox for all email on this file** and the deal always sends from Outlook.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxryrdtt0004qe1jlvm8sinf?embed_v=2"
    title="Connect your Outlook email - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## If Outlook won't connect

- **Microsoft says you need admin approval, or you see "Need admin consent. Please ask your admin."** Your organization's Microsoft 365 settings ask an administrator to approve apps. Send your admin [Approve DocJacket for your Microsoft 365 organization](./microsoft-365-admin-approval.mdx). If only reading needs approval, DocJacket asks Microsoft again for sending alone, so you can still send while reading waits. Personal accounts such as outlook.com have no admin, so this applies to work and school accounts.
- **The card shows Expired.** Click **Reconnect** so DocJacket can refresh the permission. Reconnect before you rely on scheduled sends.
- **Emails still go out from the wrong address.** The deal may have its own mailbox set. Open **Compose** on the deal's **Email** tab and check **From**. See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from).
- **Sofia isn't reading the inbox.** See [Let Sofia read your Outlook inbox](./outlook-mail-reading.mdx).

## Tips

- Connect Outlook Mail if your organization sends transaction email from Microsoft 365.
- If Outlook Mail disconnects, reconnect it before relying on scheduled email sends.
- Connected Outlook mailboxes are listed under the Outlook Mail card, each with a **Default for sending** radio button. You have one default across Gmail and Outlook together, so an Outlook mailbox can be your default even if you also have Gmail connected. Connecting another mailbox never changes your default; only choosing one does.
- The **+ Add another Gmail account** and **Remove** buttons are Gmail-only. Outlook rows are for choosing your default and checking the account address.
- See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from) for how the default and the deal's assignee decide the From address.
