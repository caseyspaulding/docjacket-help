---
sidebar_label: Sending Emails
sidebar_position: 3
description: Compose and send emails directly from a DocJacket transaction without switching to Gmail or Outlook.
---

<!-- Canonical: https://help.docjacket.com/docs/messages/sending-emails -->
<!-- Source: docs/messages/sending-emails.mdx -->

# Sending Emails

You can compose, send, schedule, and save emails directly from a transaction without switching to Gmail or Outlook.

:::note
New to this? See [How Email Sending Works](./how-email-sending-works.mdx) for who each email sends as and where replies go.
:::

## Composing an email

Open a transaction, go to **Email > Inbox**, and click **Compose**. The composer opens as a full-width **New message** view inside the transaction.

![New message composer with recipient chips, schedule controls, signature, AI draft, and template actions](/img/messages/email-compose-new-message.png)

In the composer you can:

- Choose the connected Gmail or Outlook account to send from. It starts on the deal assignee's mailbox if you have connected your own copy of it, otherwise your default; see [Which mailbox an email sends from](./how-email-sending-works.mdx#which-mailbox-an-email-sends-from)
- Type an email address or search roles, contacts, all contacts, groups, or companies
- Set **To**, **Cc**, or **Bcc** on each recipient chip
- Insert an [email template](./email-templates.md) from the toolbar
- Generate an **AI Draft** from a short prompt
- Attach transaction documents, upload files from your computer, or drag files onto the composer
- Pick an email signature
- Save a draft, send now, or use **Schedule** to send later

If you navigate away mid-message, DocJacket asks before anything is lost - **Save draft & leave** keeps the recipients and everything else you entered under **Email > Inbox > Drafts** until you are ready to finish and send.

The email is stored with the transaction automatically after it sends.

:::tip AI Draft or a template?
Use **AI Draft** for a one-off message you need to write quickly. Reach for an [email template](./email-templates.md) when it's an email you send on every deal — templates keep the wording consistent and fill in smart fields for you.
:::

## Recipients

The recipient row is designed so you do not have to open separate To, Cc, and Bcc dialogs.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmt6hkbhd3p8oqm83nq7u38is?embed_v=2"
    title="Email everyone on a deal at once - recipient picker walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

Use the search box to add recipients, or filter it with the pills on the right:

- **Roles** - one row per role on this transaction. A role can hold several people: if the deal has two sellers, the Seller row shows **2 contacts** and one click adds both. This is the fast way to get a second buyer or second seller onto an email.
- **Contacts** - the people already on this transaction, each shown with the exact email address they will receive.
- **All contacts** - your whole org-wide address book, **excluding anyone already on this transaction** (deal people live under **Contacts** instead). Use it to bring in a past contact from an earlier deal.
- **Groups** and **Companies** - reusable recipient lists and company records.
- Or type any email address directly.

After adding a recipient, use the chip controls to switch that person between **To**, **Cc**, and **Bcc**, or remove the chip. Each chip shows the role, name, and address, so you can see exactly who gets the email before you send.

### Copying yourself on every email (automatic BCC)

If your organization turned on **Always BCC on deal emails** or **BCC the TC assigned to the deal** in **Settings > Organization > Deal emails**, those addresses are already on the **Bcc** line when you start a new message, **Reply**, **Reply all**, or **Forward**. They appear as normal Bcc chips — remove one with its **×** to leave it off this email. See [Deal emails: always BCC](../settings/organization-settings.mdx#deal-emails-always-bcc-an-address-or-the-assigned-tc).

This 63-second video shows every place DocJacket adds Cc and Bcc addresses, on reminders, deal emails and signature requests, and how to change them on one email.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/FWvm-yvEjHA?rel=0"
    title="Who gets copied on deal emails - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### A contact won't populate in the To field

If someone has a contact record, their email has been added, and they are attached to the transaction, but they still do not appear when you search:

1. **Check which pill is selected.** **All contacts** deliberately excludes people already on this transaction - so searching it for someone attached to the deal returns "no contacts match." Switch to **Contacts** (or **Roles**) and they will be there.
2. **Check they are not already a chip.** A person already added as a recipient no longer shows in the pick list.
3. **Check the contact record has an email address.** A transaction contact without an email cannot be added as a recipient - open the transaction's **Contacts** tab, expand the person, and add one.
4. **Type the address directly.** The search box accepts any email address as a fallback.

If the deal has an agent's email address but the agent's contact has no email, the notice names your contact that has that address, or tells you to add it to the agent's contact.

Template and automated emails resolve recipients by **role**, so a second buyer or second seller also auto-populates on those sends once they are on the transaction with the right role - see [Contact Roles](../contacts/contact-roles.md).

## Scheduling an email

Use **Schedule** in the compose toolbar when an email should go out later. The composer keeps the recipients, subject, body, signature, template, and attachments in one place while you set when the email should send.

You can schedule by:

- **Relative to a milestone** - choose the milestone, offset, send time, and weekend handling
- **Absolute date** - choose a specific date, time, and timezone

Scheduled one-off emails appear in **Email > Scheduled** with a **One-off** badge. You can cancel them there. Click **Edit** on its row to open the composer with the message prefilled, change the wording, then click **Save changes** (the button where **Send** normally is). Saving cancels the original scheduled send and creates a new one. If the original send time has already passed, pick a new time under **When to send** before you click **Save changes**.

### When a scheduled email says Not sent

If DocJacket holds a scheduled email, its row on the deal says **Not sent** and gives the reason. For example, the recipient is no longer on the deal, the address can't be emailed, or the email has numbers that may be bank details. Click **Edit** on the deal's **Email** tab, fix what the reason names, and pick a new time. If you no longer need the email, cancel it.

### Scheduling for a time that has already passed

When you schedule from **Add scheduled email** on the deal's **Email > Scheduled** tab, the **Schedule Email** window checks the send time as you pick it. If the time is already behind you, a note appears under the date:

- **This time has passed — it will send right away.** The button reads **Send now** (**Save and send now** when you are editing a scheduled email).
- **This time has passed — it will go to review right away.** This appears instead when the email is held for review, either because it is set to require review or because your organization reviews automated email. The button keeps its usual **Schedule email** (or **Save changes**) label.
- **This time is more than 2 days ago, so it can't be scheduled. Pick a later date or offset.** The email can't be saved until you choose a later time.

You can't schedule a reply. **Schedule** is unavailable while you **Reply** or **Reply all**, so send the reply now, or compose a new message and schedule that.

## Hours when Sofia sends your email {#sofia-send-hours}

You can set the hours during which Sofia sends email for you. It is off until you turn it on.

1. Go to **Settings > Profile > Sofia** and find **Sofia's emails**.
2. Click **Change**, then check **Only send during set hours**.
3. Set **Not before** and, if you want one, **Not after**. Leave **Not after** empty for no end time. You can also check **Weekdays only**.
4. Click **Save**. The times are in your own time zone.

An email of Sofia's that you approve outside your hours waits until they start. If the deal changes first, or is put on hold while the email waits, it comes back to Review. A follow-up that sends without review waits for the hours of the person who coordinates the deal.

A time you name yourself is kept. Your own emails, template and Playbook emails and reminders you wrote are not held by this setting.

## Attachments

Use **Attach** to choose files already stored on the transaction, or choose **Upload from computer** to add new files. You can also drag files from your computer onto the composer: while you drag, it shows **Drop files to attach**. An image dropped into the message body stays inline in the body, and other files attach.

Files you upload or drop are **saved to the deal's Documents** and attached to the message, and a confirmation says so. Uploads support files up to 25 MB each. View-only seats can't upload documents to a deal.

If you attach transaction documents, DocJacket sends the selected files with the message and keeps the email linked to the transaction.

**Reply** and **Reply all** send the attachments you add, the same as a new message or Forward.

### Attachments stay with the deal

You can only attach documents that are on the deal you are sending from. A document from another deal can't be attached. If a document was deleted or moved off the deal after you attached it:

- **Sending now:** the email is not sent. You see "Couldn't attach: ... Nothing was sent — remove the file or re-add it, then try again."
- **Scheduled email:** when the time comes the email is marked failed with "Couldn't attach: ... The email was not sent — re-attach and reschedule."
- **Approving a draft in the Review queue:** if an attached document is from another deal, approving is refused with "One of the attached documents is not on this deal. Remove it from the draft and approve again."

The same rule applies when you save. A reminder, a scheduled email or a deal's own reminder rule that names a specific document from another deal can't be saved. You see "A specific document can only be attached on its own deal. Pick a document from this deal, or attach by category." Choose a document that is on this deal, or attach by document category.

Playbook emails and organization-wide rules aren't tied to one deal, so they attach documents by category only. Saving a specific document there is refused with "Org-wide rules and Playbooks attach documents by category only. Pick a document category instead of a specific document." Pick a document category and DocJacket attaches the matching document from each deal when the email goes out.

## Reviewing messages

The Inbox tab includes filters for **Inbox**, **Unread**, **Sent**, **Drafts**, **Auto**, and **Archived**. Open a message to reply, reply all, forward, star, mark read or unread, archive, or delete it.

Messages can show delivery status and provider message IDs when DocJacket has them. If a message includes suggested AI actions, approve or dismiss them from the message detail panel.

## Searching

Use the search bar to find emails by subject, recipient, or content across all messages in the transaction.
