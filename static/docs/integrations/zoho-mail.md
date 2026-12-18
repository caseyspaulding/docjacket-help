---
sidebar_label: Zoho Mail
sidebar_position: 3.5
description: Connect Zoho Mail to DocJacket to send transaction email from your Zoho address and let Sofia read the inbox. Works in the US, EU, India, Australia, Japan and Canada data centres.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/zoho-mail -->
<!-- Source: docs/integrations/zoho-mail.mdx -->

{/* Draft: describes the Zoho Mail connect shipped by docjacket-v3#13165. Keep this PR a draft until that PR merges.
    Facts come from the #13165 spec and the live test results on #13177. Items marked TODO(label) are screen
    wording the spec does not name; confirm them against the merged UI before marking this ready. */}

# Zoho Mail

Connect a Zoho Mail account from **Settings > Integrations** to send transaction email from your Zoho address and to let Sofia read that inbox, the same way as an [Outlook mailbox](./outlook-mail-reading.mdx).

## What Zoho Mail powers

Once connected, DocJacket sends from your Zoho Mail address wherever it sends transaction email:

- Transaction email compose, reply, reply-all and forward
- Scheduled one-off emails
- Scheduled emails from tasks, key dates and Playbooks
- Replies that stay in the same conversation as the message they answer
- Sent-message history stored with the transaction in DocJacket

Each message DocJacket sends also appears in your Zoho **Sent** folder.

## Connect Zoho Mail

1. Go to **Settings > Integrations**.
2. Find the **Zoho** group and its **Zoho Mail** card. {/* TODO(label): confirm the group and card position after #13165 merges */}
3. Click **Connect**.
4. Sign in to Zoho and approve the permissions Zoho shows.
5. DocJacket returns to the Integrations page and the card lists your mailbox. {/* TODO(label): the spec names a success dialog (the `?connected=` dialog) but not its wording */}

If your organization uses its own branded DocJacket address, you see a confirmation page first that names your Zoho account. Check the account is the right one and confirm; nothing is saved until you do. {/* TODO(label): wording of the confirm page and its buttons is not in the spec */}

### Data centres

Zoho keeps each account in one data centre. You do not choose one in DocJacket: accounts in the US, EU, India, Australia, Japan and Canada all connect through the same **Connect** button. {/* TODO(verify): the spec lists further data centres (China, UAE, Saudi Arabia, and the UK only if Zoho's mail host exists there). The live test covered the US data centre only. Add the others only once confirmed. */}

## Sofia reads your Zoho inbox by default

Connecting Zoho Mail turns reading on, as it does for Outlook. There is no second step and no second Zoho screen. Mail about your deals is then filed to the deal, so replies and attachments reach the transaction without CC'ing or forwarding.

Reading is not turned on when:

- You are a Viewer or have a read-only seat. Your mailbox connects for sending only.
- Your organization's Owner or an admin has turned email reading off. The mailbox connects for sending only.

What Sofia reads:

- Your **Inbox**, plus your **Sent** folder only to match replies. Other folders are not read.
- Mail that is about a deal is filed on that deal, and your team can see it.
- Mail that is not about a deal is seen only by Sofia, never shown to your team, and deleted after 30 days.
- Reading never moves, changes or deletes anything in your mailbox.

### Turn reading off and back on

- **Just your mailbox:** on your mailbox row under the **Zoho Mail** card, click **Turn off**.
- **Back on:** click **Let Sofia read this inbox**, then **Turn on reading** in the box that opens. No Zoho screen follows. {/* TODO(label): confirm the row wording once the merged UI is visible */}
- **Everyone in the organization:** an Owner or admin can clear **Let members turn on email reading by Sofia** under **Settings > Organization**. Members then see "Your organization has turned email reading off." {/* TODO(label): confirm the setting name still reads this way for Zoho */}

When reading is on, the row says **Sofia reads this inbox.**

## Choose your default send mailbox

Your connected Zoho mailbox is listed under the **Zoho Mail** card with the same default-sender choice Gmail and Outlook rows have. You have one default across Gmail, Outlook and Zoho Mail together, and connecting another mailbox never changes it; only choosing one does. {/* TODO(label): the spec says the panel offers "the default-sender choice" but does not name it; Outlook's is a "Default for sending" radio button, confirm Zoho shows the same wording */}

See [Which mailbox an email sends from](../messages/how-email-sending-works.mdx#which-mailbox-an-email-sends-from) for how the default and the deal's assignee decide the From address.

## Zoho and sender confirmation

Zoho does not give DocJacket a sender-authentication result for the mail it delivers. DocJacket therefore cannot prove who a Zoho message is from the way it can for some other providers, so Sofia may hold more Zoho emails, and their attachments, until you confirm the sender. See [the Inbox](../messages/inbox.mdx) for how to confirm a sender and file a held attachment. {/* TODO(label): the spec does not name the on-screen wording for a held-for-confirmation email */}

## Disconnect

On the **Zoho Mail** card, click **Disconnect** and confirm in the box that opens. DocJacket also revokes its access at Zoho. {/* TODO(label): the confirm dialog's wording is not in the spec */}

After you disconnect, DocJacket cannot send from that address or read it. Reconnect from the same card when you want it back.

## If the card says Expired

Click **Reconnect** and approve Zoho's screen again.
