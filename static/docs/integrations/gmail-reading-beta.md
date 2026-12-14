---
sidebar_label: Gmail reading (beta)
sidebar_position: 2.1
description: Let Sofia read a connected Gmail inbox during the beta. What Sofia reads, what DocJacket never does, why Google shows an unverified-app warning and how to continue, how long mail is kept, and how to turn it off.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/gmail-reading-beta -->
<!-- Source: docs/integrations/gmail-reading-beta.mdx -->

# Let Sofia read your Gmail (beta)

Once a Gmail account is connected, you can let Sofia read its inbox. Mail about your deals is then filed to the deal, so replies and attachments reach the transaction without CC'ing or forwarding.

Reading is **optional and off until you turn it on**, one mailbox at a time. Connecting Gmail to send email does not turn it on. This is a beta for a limited number of invited workspaces, so the button below appears only if your workspace is one of them. If you do not see it, Gmail still sends mail as before; see [Google Workspace](./google-workspace.mdx).

## Turn it on

1. Go to **Settings > Integrations** and find the **Gmail** card.
2. On your mailbox's row, click **Let Sofia read this inbox**.
3. DocJacket explains what it will read. Click **Continue to Google**.
4. Choose the same Google account you connected. Google first shows a warning that the app is not verified. Follow the steps in the next section to continue.
5. On Google's permission screen, allow DocJacket to read your email.

When it is on, the row says **Sofia reads this inbox.**

## Google says "Google hasn't verified this app"

Google has not finished reviewing DocJacket's request for permission to read Gmail. Until it does, Google shows a warning that the app is not verified before it shows the permission screen. The warning is about Google's review, not about your account.

To continue:

1. On the warning screen, click **Advanced**.
2. Click **Go to DocJacket (unsafe)**.
3. Google's normal permission screen appears. Allow reading.

Google may word these links slightly differently on your screen. Choose the link that continues to DocJacket.

If you use Google Workspace with your company's address, your admin can approve DocJacket for your whole team. Send them [Ask your Google Workspace admin to trust DocJacket](./google-workspace-trust-docjacket.mdx). Personal @gmail.com accounts have no admin, so continue past the warning as above.

### Why the beta is limited

Google limits how many people can use an app before its review is finished, so the beta is open to a limited number of invited workspaces.

## What Sofia reads, and what DocJacket never does

- DocJacket reads your **Inbox**, starting with mail received in the last 30 days, then new mail as it arrives. Your **Sent** mail is not read.
- DocJacket never changes, labels, moves or deletes anything in your Gmail, and never sends mail with this permission. Sending uses the separate send permission you already gave when you connected Gmail.
- Your Gmail data is not used for advertising, is not sold, and is not used to train AI models.

For the full wording, see the Connected Gmail mailbox reading section of the [Privacy Policy](https://www.docjacket.com/privacy).

DocJacket's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## What is kept and who sees it

- Mail that replies to a deal thread DocJacket started, or is addressed to the deal's DocJacket address, is filed on that deal as deal email. Your team can see it. Its attachments are fetched and held for a person to file; nothing files itself.
- Other mail is processed by DocJacket's AI service provider so Sofia can match it to your deals and suggest what to prepare. Those suggestions are shown only to you and wait for you to approve them.
- Mail that matches no deal is seen only by Sofia and is never shown to your team.
- Mail that has not been filed is deleted 30 days after it was received. It is deleted at once when you turn reading off or disconnect the mailbox.
- Mail a person files on a deal becomes part of that deal's email and is kept like other deal email.

## Turn it off

- **Just your mailbox:** on your row under **Settings > Integrations > Gmail**, click **Turn off**.
- **Everyone in the organization:** an Owner or admin can clear **Let members turn on email reading by Sofia** under **Settings > Organization**. Reading pauses for everyone, and members see "Your organization has turned email reading off."
- **From Google:** you can remove DocJacket's access in your Google Account in the **Security** section, under third-party access. That stops reading and also stops sending until you connect again.

## Reconnecting

If Google ended the connection, you changed your Google password, or you removed DocJacket's access in your Google Account, the row shows **Reconnect needed**. Nothing is read until you reconnect, and Sofia does not retry on her own.

1. Click **Reconnect** on the row and choose the same Google account. Leave **Send email on your behalf** ticked. This restores sending.
2. Reconnecting does not bring reading back. If the row then shows **Approve email reading again**, click it and go through Google's screens above once more.

## If something goes wrong

- **You do not see Let Sofia read this inbox.** Your workspace is not in the beta, or an Owner or admin turned email reading off for the organization.
- **Google says your organization's admin controls this app.** Your company's Google Workspace settings may restrict apps it has not trusted. Send your admin [Ask your Google Workspace admin to trust DocJacket](./google-workspace-trust-docjacket.mdx).
