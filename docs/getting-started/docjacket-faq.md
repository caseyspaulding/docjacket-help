---
sidebar_label: DocJacket FAQ
sidebar_position: 8
description: Answers to the questions people ask first about DocJacket — what it is, who it is for, forms and e-signature, Gmail, Outlook, Google Drive and calendar, where your data lives, compliance, and how to get started.
---

# DocJacket: common questions

The questions people ask first, with short answers and a link to the page that covers each in full. For how much DocJacket costs, see [Pricing and plans: common questions](../billing/pricing-and-plans-faq.md).

## About DocJacket

### What is DocJacket?

DocJacket is transaction coordination software for real estate. You upload a contract, and the AI reads it, pulls out the parties, price and key dates, and prepares the timeline, tasks and emails for the deal. You review and approve what it prepares. See [Contract Extraction](../ai-features/contract-extraction.mdx) and [Your First Transaction](./your-first-transaction.mdx).

DocJacket is its own product. It is not a Keller Williams product and is not part of KW Command. If your brokerage uses KW Command, you can [download a deal's documents as a bundle for it](../documents/send-to-compliance.mdx).

### Who is DocJacket for?

Transaction coordinators, solo brokers, small brokerage teams, and agents who coordinate their own deals. The agents and clients a coordinator serves can follow their deals through a free [portal](../client-portal/index.mdx) without logging in to DocJacket.

### How is DocJacket different from Dotloop, SkySlope or Lone Wolf?

DocJacket runs the work around a transaction: dates, tasks, email, documents, signatures and the client portal. It does not supply or license real estate forms, so you use the forms you already have. If your broker requires Dotloop, SkySlope or KW Command, DocJacket can [send the deal to your compliance system](../documents/send-to-compliance.mdx) and you can keep using both.

### Is DocJacket a forms platform?

No. DocJacket doesn't provide or license real estate forms. Use forms from your MLS, broker, state association or attorney, anywhere you are authorized to use them.

### Is DocJacket a CRM?

No. DocJacket is built for the work from contract to close. You can keep people who are not under contract yet as contacts with the Lead type (see [Track a lead before there's a contract](../contacts/track-a-lead-before-theres-a-contract.md)), and DocJacket connects to [Follow Up Boss](../integrations/follow-up-boss.md). If you run campaigns to a lead list, keep your sales CRM for that.

### Does DocJacket send emails or texts without my approval?

Not the ones the AI prepares. Dates, tasks and emails it prepares from a contract wait for a team member to approve them. Reminders and automations that you set up yourself send on the schedule you chose. See [AI Controls](../ai-features/ai-controls.mdx) and [Email Automation](../tasks/email-automation.mdx).

### Does DocJacket create deadlines automatically?

Yes. When you upload a contract, DocJacket extracts the key dates (effective date, closing date, inspection period, financing contingency and so on) and prepares the timeline for you to approve. Dates that a Playbook sets relative to another date, such as five days before closing, recalculate when that date moves. So do the main deadlines a contract gives as a number of days, such as inspection within 10 days. Dates typed in by hand, and dates the contract states outright, stay put. See [Key Dates](../calendar/key-dates.md) and [Recalculating Deadlines](../transactions/recalculating-deadlines.mdx).

### Can I make reusable checklists?

Yes. A [Playbook](../templates/transaction-playbooks.md) holds the key dates, tasks, required documents and automations for a deal type, and you apply it to a deal in one click.

### Does DocJacket have a form builder?

Yes. You can build online intake forms for clients and agents, and the answers flow into the transaction. See [Online Forms](../templates/online-forms.md).

### Can my clients and agents see their transaction?

Yes. Share a portal link and they see the dates, documents and tasks you choose to share, without creating an account. See the [Client Portal](../client-portal/index.mdx).

### Does DocJacket send a morning summary?

Yes. You can get a daily morning briefing email with overdue tasks, upcoming deadlines and the reminders scheduled over the next 7 days. See [Notification Preferences](../settings/notification-preferences.md#morning-briefing).

## Forms and e-sign

### Does DocJacket provide real estate forms?

No. You bring the forms. Upload a blank PDF form you are authorized to use, map its signature and autofill fields, and reuse it. See [Approved Form Templates](../documents/approved-form-templates.md).

### Can I use my state's forms?

Yes. If you have the PDF and the right to use it, DocJacket works with it, in any state and from any forms source. See [Approved Form Templates](../documents/approved-form-templates.md).

### Does DocJacket work with zipForm or Form Simplicity?

Yes. Keep your forms subscription for the forms and use DocJacket for the rest of the deal. Upload the finished PDF to the transaction, or email it to the deal's address, and it is filed on the deal. See [Uploading Documents](../documents/uploading-documents.mdx) and [DocDrop](../documents/docdrop.mdx).

### Do I still need DocuSign or Dotloop to get documents signed?

No. E-signature is built into DocJacket, and signers complete it in their browser without creating an account. If your brokerage still sends some paperwork through another service, both keep working. See [E-Signatures](../documents/esignatures.md) and [Signature Requests](../documents/signature-requests.mdx).

### What if my state revises a form?

Upload the new version of the PDF and map it. DocJacket doesn't depend on a built-in forms library, so a new form version needs no software change. See [Approved Form Templates](../documents/approved-form-templates.md).

### Does DocJacket check a contract for missing signatures?

Yes, for the contract forms we have set up so far, on paid plans, where signature review is turned on. You start it by hand on a PDF, and it flags signature, initials and date lines that look blank. If it can't check a form yet, the document says so: check that file's signatures yourself.

### What documents can DocJacket read?

Purchase contracts and the documents that come with them, such as addenda and disclosures. You review the result before anything is saved. See [Contract Extraction](../ai-features/contract-extraction.mdx) and [AI Data Extraction](../documents/ai-data-extraction.mdx).

## Integrations

### Does DocJacket work with Gmail and Outlook?

Yes. Connect Gmail or Outlook and send deal email from your own address. DocJacket sends as you. It does not read Gmail. It reads an Outlook inbox by default once you approve Microsoft's permission screen, and you can turn [email reading](../integrations/outlook-mail-reading.mdx) off for that mailbox. To get replies and attachments onto a deal, CC the deal's DocDrop address or forward mail to your organization's DocJacket intake address. See [Getting Email Into DocJacket](../messages/getting-email-into-docjacket.mdx) and [Integrations](../integrations/index.md).

### Does DocJacket work with Google Drive?

Yes. Connect Google Drive from **Settings > Integrations** to import files from Drive, send documents back to a Drive folder, and link a Drive folder to a deal. See [Google Drive](../documents/google-drive-integration.mdx).

### Does DocJacket sync with Google Calendar or Outlook Calendar?

Google Calendar, yes: closings, key dates and, if you turn it on, task due dates are pushed to your Google Calendar. Outlook Calendar sync is not available. To see your DocJacket dates in Outlook, add the subscription link from **Settings > Calendar** as a subscribed calendar. See [Google Workspace](../integrations/google-workspace.mdx) and [Calendar and Holidays](../settings/calendar-and-holidays.md).

### Can clients and agents email documents to a deal?

Yes. Each transaction can have its own DocDrop email address, and anything sent to it is filed on that deal. See [DocDrop](../documents/docdrop.mdx).

### Does DocJacket work with Zapier or Make?

You can send deal events out of DocJacket with webhooks, and Zapier or Make can receive them. See [Send deal data to a CRM](../integrations/send-deal-data-to-crm.md) and [Webhooks](/docs/api/webhooks).

### Can I use my own phone number for texting?

No. Paid organizations provision a dedicated business number from **Settings > SMS**, and texts are sent from it. See [SMS Settings](../settings/sms-settings.md).

### Is there a mobile app?

No. DocJacket is a web app that works in the browser on your phone, tablet or computer. See [Mobile & Devices](./mobile-and-devices.md).

## Security and your data

### Where is my data stored, and is it encrypted?

In the United States, on enterprise-grade cloud infrastructure. Data is encrypted in transit with TLS 1.3 and at rest with AES-256, and each organization's data is kept separate from every other organization's. See [Security & Privacy](./security-and-privacy.md).

### Is my data backed up?

Yes. The database is backed up every night. Daily backups are kept for 30 days, weekly backups for 90 days, and monthly backups for 12 months. Backups are full nightly copies, not minute-by-minute (point-in-time) recovery. See [Security & Privacy](./security-and-privacy.md).

### Are archived deals protected?

When your office has compliance archival on, closing a deal writes a copy of it and its documents with a content hash, so DocJacket can show the copy has not changed. DocJacket will not delete a sealed deal or its documents. See [Security & Privacy](./security-and-privacy.md) and [Archiving a Transaction](../transactions/archiving-a-transaction.mdx).

### Who can see my data?

Your team members, according to their roles, and the clients and agents you share a portal link with. By default every team member sees every deal, and owners and admins can limit chosen roles to their own deals. DocJacket doesn't access your account without authorization. See [Understanding Roles](./understanding-roles.mdx).

### Does DocJacket sell my data or train AI on my documents?

No. DocJacket does not sell your data, share it with third parties for their own marketing, or use it to train AI models.

### Who owns the documents I upload?

You do. You can ask to access, correct, delete or export your data at any time. See [Security & Privacy](./security-and-privacy.md#your-privacy-rights).

### Can I export my data?

Yes. Export your deals to CSV from the [Reports page](../reports/reports-page.md), and export a transaction's communication log and documents as one archive with the [file record](../reports/file-record.mdx).

### What happens to my data if I cancel?

Nothing is deleted. Your deals, documents and contacts stay in your account, and you can resubscribe whenever you're ready. Data is deleted only if the workspace owner deletes the workspace, and that waits 7 days before anything is removed. See [Security & Privacy](./security-and-privacy.md#data-retention).

### Is DocJacket SOC 2 certified?

Not currently. DocJacket itself does not hold a SOC 2 attestation. The cloud infrastructure provider DocJacket runs on holds SOC 2 Type II.

## Compliance

### Who is responsible for real estate compliance?

You are. DocJacket is software that helps you track deadlines, collect signatures, archive transactions and keep a compliance-ready file. It does not give legal advice or interpret forms or regulations.

### Can my transaction coordinator use DocJacket legally?

Within the scope that their supervising broker and state real estate law allow. DocJacket doesn't change what a coordinator may do. Your state commission and your broker define that scope.

### How long are records kept?

Archived transactions are kept for 3 years by default, or the period set in your organization's settings. DocJacket does not delete them automatically when that period ends. See [Security & Privacy](./security-and-privacy.md#data-retention).

### Does DocJacket help with broker review and compliance?

Yes. The Broker role reviews files, each office can name its designated broker, and an office can require the broker to approve after clients sign. You can also send a deal's documents to the compliance system your brokerage uses. See [Offices](../settings/offices.md) and [Send to Compliance](../documents/send-to-compliance.mdx).

## Getting started

### How fast is setup?

Creating an account takes a couple of minutes. Sign up with Google or Microsoft, name your organization, and you land on your dashboard. See [Creating Your Account](./creating-your-account.mdx).

### What is the best way to try DocJacket?

Create an account, upload your next active contract, and run the deal in DocJacket. See [Your First Transaction](./your-first-transaction.mdx).

### Do I need to import my old deals?

Only if you want to. Start with your next transaction, or bring past deals in. See [Importing Past Deals](./importing-past-deals.mdx) and [Importing Deals from SkySlope](./importing-deals-from-skyslope.mdx).

### Who do I ask if I'm stuck?

Ask Sofia, or send a request from the **Contact Support** page inside the app. See [Contacting Support](./contacting-support.md).
