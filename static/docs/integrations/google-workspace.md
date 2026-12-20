---
sidebar_label: Google Workspace
sidebar_position: 2
description: Connect Gmail, Google Drive, and Google Calendar to DocJacket to sync email, files, and dates automatically.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/google-workspace -->
<!-- Source: docs/integrations/google-workspace.mdx -->

# Google Workspace

Connect Google services from **Settings > Integrations**. Each service has its own card, connection status, and connect or reconnect action.

## What's included

### Gmail

Connect Gmail to send transaction email from your Gmail account. Gmail powers:

- Transaction email compose, reply, reply-all, and forward
- Scheduled one-off emails from the Email tab
- Scheduled emails from tasks, key dates, reports, and automation rules
- Drafts and sent-message history stored with the transaction in DocJacket
- Attachment sending from transaction documents or uploaded files

Gmail is **send-only**: DocJacket asks Google only for permission to send, and never reads your inbox. Replies to email you send from a deal come back to your Gmail inbox, not to the deal. To get replies and attachments onto a deal, CC the deal's DocDrop address or forward mail to your intake address — see [Getting Email Into DocJacket](../messages/getting-email-into-docjacket.mdx).

Gmail also supports multiple connected accounts. After Gmail is connected, click **Manage accounts** to add another Gmail account (**+ Add another Gmail account**), choose which mailbox is your default for sending, or remove an account.

Each row shows **Default for sending** on the one mailbox your automatic email uses. You have one default across Gmail and Outlook together, and connecting another mailbox never changes it. To change it, select the radio button on the mailbox you want. If a mailbox shows **Reconnect needed**, click **Reconnect** on its row.

For how sent mail is attributed and where replies go, see [How Email Sending Works](../messages/how-email-sending-works.mdx).

### Google Drive

Connect Google Drive to work with transaction files from the Documents tab:

- Import files from Drive into DocJacket
- Upload selected transaction documents to Drive
- Link or change a persistent Drive folder for a transaction
- Open the linked folder in Google Drive

### Google Calendar

Connect Google Calendar to push DocJacket dates to your calendar. Calendar sync can include closings, key dates, and task due dates when enabled in calendar settings and on the transaction.

DocJacket treats DocJacket as the source of truth for transaction dates. Update transaction dates in DocJacket, then let sync push those changes to Google Calendar. DocJacket does not use Google Calendar as the place to edit transaction deadlines.

### Google Contacts

DocJacket does not connect to Google Contacts. To bring your Google contacts in, export them from Google Contacts as a Google CSV and import that file from **Contacts › Import**. See [Managing Contacts](../contacts/managing-contacts.mdx#importing-contacts).

## Connecting

1. Go to **Settings > Integrations**
2. Find the Google service you want to connect. For Gmail, click **Connect** on the Gmail card (if Gmail is already connected, click **Manage accounts**)
3. Google asks which account to use. Pick the one you send deal email from
4. Google shows what DocJacket asks for. For Gmail, that is permission to send email for you. Click **Continue**
5. You land back on **Integrations** with the address listed

![The Google Workspace cards on Settings > Integrations: Gmail, Google Calendar and Google Drive, each marked Connected](/img/integrations/google-workspace-cards.jpg)

Then check it on a deal: open the deal's **Email** tab, click **Compose**, and look at **From**. Click it to pick another mailbox, and tick **Use this mailbox for all email on this file** to keep that address for the whole deal.

This walkthrough connects Gmail and then sends from it on a deal.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxrt56ux000dmn1p9q1gvb4p?embed_v=2"
    title="Connect your Gmail - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## If Gmail won't connect

- **The card shows Expired, or a mailbox shows Reconnect needed.** Click **Reconnect** (on the card, or on the mailbox's row under **Manage accounts**) and sign in again. Reconnect before you rely on scheduled sends from that mailbox.
- **The wrong Google account got connected.** Open **Manage accounts**, click **+ Add another Gmail account** and pick the right one, then select it as **Default for sending**. Remove the wrong one if you don't need it.
- **Google says your organization doesn't allow the app.** On a work Google account, your Google Workspace admin decides which apps can connect. Ask them to allow DocJacket, then click **Connect** again.
- **Emails still go out from the wrong address.** The deal may have its own mailbox set. Open **Compose** on the deal's **Email** tab and check **From**. See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from).

## Tips

- Use **Manage accounts** under Gmail if you send from more than one Gmail address, and pick your **Default for sending** there. See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from).
- Google Drive imports create DocJacket documents. Changes made later in Drive do not automatically edit the imported DocJacket copy.
- Calendar sync is most useful when transaction dates are maintained in DocJacket first.
