---
sidebar_label: Organization Settings
sidebar_position: 2
description: Manage organization identity, report branding, reminder defaults, scheduled-email timing, automation review behavior, and email subject defaults.
---

<!-- Canonical: https://help.docjacket.com/docs/settings/organization-settings -->
<!-- Source: docs/settings/organization-settings.mdx -->

# Organization Settings

Use **Settings > Organization** for account-wide settings that affect your whole organization.

## Set up with Sofia {#set-up-with-the-assistant}

When the setup assistant is available to you, a **Set up with Sofia** button appears at the top of this page. It is for owners, admins, and teammates allowed to edit Playbooks and settings. It starts the setup assistant with Sofia, which works through your setup one step at a time, starting with your Primary State if you haven't set one. Each change is shown on a card for you to approve. Press **Leave setup** at the top of the Sofia panel to stop. See [Set up with the assistant](../ai-features/ask-ai-assistant.mdx#set-up-with-the-assistant).

## Organization identity

The Organization page shows your organization's name, logo, ID, subdomain, creation date, and custom-domain verification status when a custom domain exists.

From here, you can:

- Change the organization logo
- Edit the organization name
- Review the DocJacket subdomain, and change it if you are the Owner
- Confirm whether a custom domain is verified

## Primary State and "What best describes you?"

**Primary State** is the state where your organization mainly works. Pick it from the dropdown and click **Save Primary State**.

Below it, **What best describes you?** lets you choose **Transaction coordinator**, **Real-estate agent**, **Broker / team lead**, or **Something else / a mix**, then click **Save**. It helps DocJacket tailor tips, and you can change it any time. Owners and admins can change both.

## Can I change my DocJacket subdomain?

Yes, if you are the workspace **Owner**. The subdomain is the `your-name` part of `your-name.docjacket.com`. In **Settings > Organization**, open the **...** menu on the **Subdomain** row and choose **Change workspace address**. Type the new name (3 to 30 lowercase letters, numbers and hyphens) and click **Save**. DocJacket shows the new web, intake and new-deal addresses, and nothing changes until you click **Change address**. You can also ask Sofia to change it; she shows the same preview for you to approve.

Your old web address, intake address and new-deal address keep working and stay yours, so forwarding rules and printed QR codes don't break. You can undo the change for 7 days; click **Undo** in the message that appears right after the change. Admins and other team members see the subdomain but can't change it. Renaming your organization doesn't change the subdomain.

If what you want is your own web address instead of `.docjacket.com`, connect a custom domain under **Front Door > Domain**. See [Branding and Domains](../front-door/branding-and-domains.md#custom-domain).

## Report branding

Organization settings include report-specific branding controls:

- Theme color
- Report primary color
- Report secondary color
- Report accent color
- Report footer text

Use **Settings > Brand** for the broader brand preset, fonts, public-page attribution, and live brand editor.

## Reminder and scheduled-email defaults

Organization settings also control email defaults used by reminders and scheduled messages:

- **Always CC on Reminders** - Adds one or more addresses to the Cc line of every reminder and scheduled email sent from your organization. Because they go on Cc, these addresses never make an email without a **To** recipient sendable; that email is held instead (see [When a scheduled email has no recipient](../messages/inbox.mdx#when-a-scheduled-email-has-no-recipient))
- **Default send time for scheduled emails** - Sets the local send hour used when an individual scheduled email does not specify its own time

## Deal emails: always BCC an address or the assigned TC

Want to get copied on every email that goes out from a deal, or blind copy the assigned TC automatically? Use the **Deal emails** section of **Settings > Organization**. It has two settings:

- **Always BCC on deal emails** — one or more email addresses, separated by commas (for example `admin@example.com, files@example.com`). These addresses are blind-copied on deal emails. Use it to copy yourself on all emails, to keep a broker compliance or file-archive mailbox in the loop, or to give a team lead a copy of everything.
- **BCC the TC assigned to the deal** — tick this to blind copy the TC assigned to the deal (the deal's assigned user) on the same emails. Each deal BCCs its own assigned TC, so you don't have to type anyone's address.

Click **Save Changes** at the bottom of the page. Only Owners and Admins can change these settings. If one of the addresses isn't a valid email, the save is refused and the message names the bad address. Clear the field and save to stop BCCing.

### Which emails get the BCC

- **Task and checklist emails** — emails sent from a task's email action, including Playbook task emails.
- **Emails you write on a deal** — a new message from the deal's email composer, and **Reply**, **Reply all**, and **Forward**.

### You see the BCC and can remove it

The BCC is never added secretly at send time. It shows up on the **Bcc** line of the draft, as a recipient chip, before you send. To leave it off one email, remove that chip with its **×** — the setting stays on for everything else.

A draft you saved, or a scheduled email you edit, keeps the Bcc it had when it was saved; it isn't filled in again.

### When the BCC is skipped

- **Internal-only emails.** A task email that only goes to people on your own DocJacket team (every To and Cc address belongs to an active team member) is not BCC'd, and neither is a task email marked internal-only.
- **No duplicates.** If an address is already on the **To** or **Cc** line, it isn't added to **Bcc** again.

This is separate from **Always CC on Reminders** (above), which applies to reminders and scheduled emails and uses the Cc line.

## Automation review

Use **Review auto-emails before sending** to decide whether organization-wide automation rules should send directly or pause for review.

When this is on, drafts created by status-change or task-completion automation rules land in the topbar **Review queue** before sending. Open the document-tasks icon and use the **Ready for Review** tab to send, edit, or skip them.

Reminders and scheduled emails that your team manually configured still send on their configured schedule. They appear in the Review queue's **Scheduled** tab when they are upcoming, held, or need attention.

## Deadline alerts

**Deadline alerts** is a switch under **Settings > Organization > Advanced**. It is off by default. An owner or admin turns it on or off for the whole organization.

When it is on, each deal's assigned coordinator gets a notification-bell alert (and a mobile alert) a few days before a key-date deadline and again once it is past due. These alerts are never sent by email.

This is separate from your own **Deadline reminders** emails. Each person chooses those under **Settings > Notifications**, and the organization switch does not change them.

## Email subject address prefix

Use **Prefix property address to email subjects** when your team wants transaction emails to start with the property address automatically.

You can choose the address format. The prefix applies as a default in transaction message composers, task-email send dialogs, standalone message compose, and e-signature packet sends. Users can still edit or remove the prefix before sending.
