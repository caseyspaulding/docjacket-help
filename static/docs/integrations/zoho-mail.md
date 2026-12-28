---
sidebar_label: Zoho Mail
sidebar_position: 3.5
description: Connect your Zoho Mail account to DocJacket to send transaction email from your Zoho address and let Sofia read the inbox. Works in the US, EU, India, Australia, Japan, Canada and Saudi Arabia data centres.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/zoho-mail -->
<!-- Source: docs/integrations/zoho-mail.mdx -->

# Zoho Mail

Connect your Zoho Mail email account from **Settings > Integrations** to send transaction email from your Zoho address and to let Sofia read that inbox, the same way as an [Outlook mailbox](./outlook-mail-reading.mdx).

## What Zoho Mail powers

Once connected, DocJacket sends from your Zoho Mail address wherever it sends transaction email:

- Transaction email compose, reply, reply-all and forward
- Scheduled one-off emails
- Scheduled emails from tasks, key dates and Playbooks
- Replies that stay in the same conversation as the message they answer
- Sent-message history stored with the transaction in DocJacket

Each message DocJacket sends also appears in your Zoho **Sent** folder.

### Emails with many files

Zoho limits how much can be sent from one mailbox in a minute, and each attached file counts.

- When a scheduled email does not fit, it stays scheduled and goes out by itself, usually within a minute or two. If there is no room for an hour, it fails and you get a notification.
- When an email you send by hand does not fit, nothing is sent and the message asks you to try again in a minute.
- When buyers and sellers get separate copies, the later copies can wait for room, so sending can take a little over a minute. If some people still did not get their copy, DocJacket says so. Send the email again and it goes only to them.
- One email can carry at most 24 files. With more, remove some files or send them in two emails.

## Connect Zoho Mail

1. Go to **Settings > Integrations**.
2. Find the **Zoho** group, after **Microsoft 365**, and its **Zoho Mail** card.
3. Click **Connect**.
4. Sign in to Zoho and approve the permissions Zoho shows.
5. DocJacket returns to the Integrations page and shows **Successfully connected Zoho Mail!** Your mailbox is listed under **Connected Zoho Mail accounts**.

The address listed there is your Zoho **mailbox** address, the one Zoho sends and receives mail for. It can differ from the email you use to sign in to Zoho. Emails go out from the mailbox address.

If your organization uses its own branded address, you see a confirmation page first that asks **Connect** *your Zoho address* **to** *DocJacket*? (or your provider's product name). It says which person and workspace the account will be added to. Check it is right and click **Connect**. If it isn't you, or you didn't start this, click **Cancel**. Nothing is saved until you click **Connect**.

If Zoho does not approve the connection, or the Zoho account has no Zoho Mail mailbox, nothing is connected and the Integrations page says so.

### Data centres

Zoho keeps each account in one data centre. You do not choose one in DocJacket. The Zoho sign-in starts on Zoho's main address, and Zoho tells DocJacket which data centre your account is in when you approve. DocJacket stores it and uses it for every send and read after that.

Accounts in the US, EU, India, Australia, Japan, Canada and Saudi Arabia data centres connect through the same **Connect** button. Other Zoho data centres are not supported yet; if your account is in one, nothing is connected and you see "Zoho sent an unexpected response, so nothing was connected. Please try again."

## Sofia reads your Zoho inbox by default

Connecting Zoho Mail turns reading on, as it does for Outlook. There is no second step and no second Zoho screen. Mail about your deals is then filed to the deal, so replies reach the transaction without CC'ing or forwarding.

Reading is not turned on when:

- You are a Viewer or have a read-only seat. Your mailbox connects for sending only.
- Your organization's Owner or an admin has turned email reading off. The mailbox connects for sending only.

What Sofia reads:

- Your **Inbox**, starting with mail from the last 30 days, then new mail as it arrives. Your **Sent** folder is read only to match replies. Other folders are not read.
- Zoho has no push notifications, so DocJacket checks for new mail about every 15 minutes. A message can take up to about 15 minutes to show up on the deal.
- Mail that replies to an email DocJacket sent from your Zoho address, is addressed to the deal's DocJacket address, or names one of your deals' addresses in its subject or first lines (when it names only one) is filed on that deal, and your team can see it.
- Attachments on that mail are held for you to file (see [Zoho and sender confirmation](#zoho-and-sender-confirmation)).
- Mail that is not about a deal is seen only by Sofia, never shown to your team, and deleted after 30 days, or at once when you turn reading off or disconnect the mailbox.
- Reading never moves, changes or deletes anything in your mailbox.

### Turn reading off and back on

- **Just your mailbox:** on your mailbox row under the **Zoho Mail** card, click **Turn off**.
- **Back on:** click **Let Sofia read this inbox**, then **Turn on reading** in the box that opens. No Zoho screen follows.
- **Everyone in the organization:** an Owner or admin can clear **Let members turn on email reading by Sofia** under **Settings > Organization**. Members then see "Your organization has turned email reading off."

When reading is on, the row says **Sofia reads this inbox.**

## Replies to emails sent from DocJacket

When you send from a deal through your Zoho address, the message is saved in your Zoho **Sent** folder. When the client or another party replies, DocJacket matches the reply to that message through reading and files it on the same deal. Because DocJacket checks Zoho about every 15 minutes, a reply shows up on the deal within about 15 minutes. If reading is off for the mailbox, replies are not filed.

## Choose your default send mailbox

Your connected Zoho mailbox is listed under the **Zoho Mail** card with the same default-sender choice Gmail and Outlook rows have. You have one default across Gmail, Outlook and Zoho Mail together, and connecting another mailbox never changes it; only choosing one does. To make your Zoho mailbox the default, select its radio button; the row then shows **Default for sending**.

See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from) for how the default and the deal's assignee decide the From address.

### Reply and Reply all start from the mailbox the email arrived in

When you click **Reply** or **Reply all** on a deal email that arrived in a mailbox you have connected, the reply's **From** starts as that mailbox, even when your default or the deal's assignee points elsewhere. So a reply to mail that came into your Zoho address goes out from your Zoho address. You can still pick another **From** for that reply. If the email arrived in a teammate's mailbox, or did not come through a connected mailbox, the usual default applies.

## Zoho and sender confirmation

Zoho does not give DocJacket a sender-authentication result for the mail it delivers, so DocJacket cannot confirm who a message read from Zoho is really from. Mail that matches a deal is still filed on it, but its attachments are held: they show **Not filed — sender not verified** until you click **Save to Documents** on each file. Nothing files itself. See [the Inbox](../messages/inbox.mdx) for how filed email and held attachments work.

## Disconnect

On the **Zoho Mail** card, click **Disconnect**. In the **Disconnect Integration** box, click **Disconnect**. DocJacket also asks Zoho to revoke its access.

After you disconnect, DocJacket cannot send from that address or read it, and any mail it had read from the mailbox but not filed to a deal is deleted. Reconnect from the same card when you want it back.

## If your Zoho connection expires

If Zoho stops accepting the connection, for example because you removed DocJacket's access in Zoho, DocJacket cannot send or read until you reconnect. DocJacket emails you, with the subject **Reconnect your Zoho Mail in DocJacket**, and a **Reconnect Zoho Mail** button that opens **Settings > Integrations**. The **Zoho Mail** card shows **Expired**. Click **Reconnect** and approve Zoho's screen again. No setup is lost.
