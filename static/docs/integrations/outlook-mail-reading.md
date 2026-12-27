---
sidebar_label: Outlook mail reading
sidebar_position: 3.1
description: Let Sofia read a connected Outlook inbox. What Sofia reads, what DocJacket never does, how long mail is kept, what Microsoft asks you to approve, and how to turn it off.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/outlook-mail-reading -->
<!-- Source: docs/integrations/outlook-mail-reading.mdx -->

# Let Sofia read your Outlook inbox

When you connect an Outlook mailbox, Sofia reads it by default. Mail about your deals is then filed to the deal, so replies and attachments reach the transaction without CC'ing or forwarding.

DocJacket tells you this before you connect, and Microsoft asks you on its own screen to approve reading your mail. Reading starts once you approve that screen, and you can turn it off at any time, one mailbox at a time. It works with work, school and personal Microsoft accounts. Gmail is different: DocJacket sends from Gmail and does not read it.

## If the row does not say Sofia reads this inbox

If you have not approved Microsoft's mail-read screen yet, for example because your organization needs an administrator to approve the app first, sending still works and reading waits. To start it:

1. Go to **Settings > Integrations** and find the **Outlook Mail** card.
2. On your mailbox's row, click **Let Sofia read this inbox**.
3. DocJacket explains what it will read. Click **Continue to Microsoft**.
4. Choose the same Microsoft account you connected, and approve the screen Microsoft shows.

When reading is on, the row says **Sofia reads this inbox.**

## What Microsoft shows you

Microsoft's approval screen names the app, **DocJacket**, and who publishes it. DocJacket is publisher-verified by Microsoft, so the publisher line carries Microsoft's verified mark rather than "Unverified". The screen lists the permissions in plain words:

- Send mail as you. You already approved this when you connected Outlook.
- Sign in and read your profile.
- Keep access to the data you have given it access to, so you do not sign in again each time.
- Read your mail. This is the one reading adds.

DocJacket never asks for permission to change your mail. Microsoft's own wording on the screen can differ slightly from the words above.

## What Sofia reads, and what DocJacket never does

- DocJacket reads your **Inbox**, starting with mail received in the last 30 days before you turned reading on, then new mail as it arrives. It does not read your other folders.
- Your **Sent Items** are read only to match mail DocJacket sent for you to its thread. Their bodies are not kept.
- DocJacket never sends mail with this permission, and never moves, flags, changes or deletes anything in your mailbox.
- Your mail is not used to train AI models.

For the full wording, see the Connected Outlook mailbox reading section of the [Privacy Policy](https://www.docjacket.com/privacy).

## What is kept and who sees it

- Mail that replies to a deal thread DocJacket started, is addressed to the deal's DocJacket address, or names one of your deals' addresses in its subject or first lines (when it names only one) is filed on that deal as deal email. Your team can see it. Its attachments are fetched and held for a person to file; nothing files itself.
- An address in an email files it only on an active deal you are on, and never on a listing. If two deals share the address, or the email is a reply about a different deal, it is not filed.
- Mail that matches no deal is seen only by Sofia and is never shown to your team.
- Mail that has not been filed is deleted 30 days after it arrived. It is deleted at once when you turn reading off or disconnect the mailbox.
- Mail a person files on a deal becomes part of that deal's email and is kept like other deal email.

## Turn it off

- **Just your mailbox:** on your row under **Settings > Integrations > Outlook Mail**, click **Turn off**.
- **Everyone in the organization:** an Owner or admin can clear **Let members turn on email reading by Sofia** under **Settings > Organization**. Reading pauses for everyone, and members see "Your organization has turned email reading off." Turning the setting back on resumes reading for the people who had turned it on, without asking Microsoft again.
- **From Microsoft:** you can remove DocJacket's access to your account at [myapps.microsoft.com](https://myapps.microsoft.com). That stops reading and also stops sending until you connect again.

## If something goes wrong

In every case below, sending from Outlook keeps working.

- **Approve email reading again.** Microsoft's latest approval did not include permission to read mail. Click the button and approve Microsoft's screen again.
- **Reconnect.** The row says the connection expired. Click **Reconnect** first, then turn reading on.
- **A different Microsoft account.** You signed in to Microsoft with an account other than the one connected. Try again and choose the same account.
- **Microsoft did not grant reading.** The screen was closed or the permission was declined. Try again.
- **"Need admin consent. Please ask your admin."** Your organization's Microsoft 365 settings ask an administrator to approve apps. Send your admin the page [Approve DocJacket for your Microsoft 365 organization](./microsoft-365-admin-approval.mdx). Personal Microsoft accounts such as outlook.com have no admin, so this applies to work and school accounts.
