---
sidebar_label: Email Templates
sidebar_position: 4
description: Create reusable DocJacket email templates with smart fields that auto-fill from transaction data, so common messages send in seconds.
---

<!-- Canonical: https://help.docjacket.com/docs/messages/email-templates -->
<!-- Source: docs/messages/email-templates.md -->

# Email Templates

Email templates let you reuse common email content while composing transaction messages. Templates can fill the subject, body, recipients, smart fields, and configured document attachments.

![Transaction Email composer with the Template action in the toolbar](/img/messages/email-compose-new-message.png)

## Using a template

When composing an email in a transaction:

1. Open the transaction
2. Go to **Email > Inbox**
3. Click **Compose**
4. Click **Template**
5. Search for and select the template you want
6. Review the filled subject, body, recipients, and attachments
7. Fix any missing values or unresolved smart fields
8. Send, schedule, or save the email as a draft

Smart fields are replaced with the transaction's current data when the template renders.

## Creating a template

1. Go to **Templates > Email Templates**
2. Open **My Email Templates**
3. Click **New Template**
4. Add template settings such as category, side, audience, stage, and tone
5. Write the subject and body
6. Insert smart fields or smart-field groups
7. Configure recipient roles or recipient rules if needed
8. Select document categories to auto-attach if needed
9. Preview, send a test email, and save

DocJacket templates are read-only. Copy one into **My Email Templates** before customizing it.

## Generate or import a template with AI

The template editor includes an **AI Generator** with two modes, so you don't have to write a template from scratch:

- **Generate** — describe the email you want (for example, "Welcome email for new buyers"), pick a tone, and DocJacket writes a draft subject and body for you, inserting smart fields where they fit.
- **Import** — paste an existing email from another tool, or upload a draft as a PDF, `.txt`, or `.md` file. DocJacket converts it into a template, mapping the merge tags in your original (like `[Buyer Name]`) to DocJacket smart fields.

:::warning Always review AI output
Check anything the AI produced before you save — confirm the smart fields mapped to the right data, and send a test email before using the template with clients.
:::

## Smart fields

Smart fields use double-brace syntax:

- `{{buyer_name}}`
- `{{seller_name}}`
- `{{property_address}}`
- `{{closing_date}}`
- `{{agent_name}}` — your own name (the sender), not the deal's agent
- `{{deal_agent_name}}` — the deal's agent on your side

To say you are the transaction coordinator for each deal's agent on every email, put the deal's agent in your signature once: see [Email signatures › Name the deal's agent in one signature](../templates/email-signatures.md#deal-agent-fields).

Smart fields work in both the subject and body. See [Smart Fields](../templates/smart-fields.md) for the full library, groups, and conditional content.

### Contact blocks

A **contact block** is a special smart field that drops in one party's contact details as a few labelled lines. What each block shows is fixed (the Title Company block, for example, includes the address). See the [contact block table](../templates/smart-fields.md#contact-blocks) for every block's lines. Insert one from the smart-field picker rather than typing it by hand.

Contact blocks are available for the common parties on a transaction, including:

- **Buyer**, **Seller**, **Co-Buyer**, and **Co-Seller**
- **Listing Agent**, **Buyer Agent**, **Deal Agent**, and **Opposing Agent**
- **Lender**, **Loan Officer**, and **Loan Processor**
- **Title Company**, **Seller Title Company**, **Title Processor**, **Escrow Officer**, and **Escrow Assistant**
- **Buyer's Attorney** and **Seller's Attorney**
- **Home Inspector**, **HOA Contact**, **Co-op TC**, and others

:::note Safe to reuse
If a party isn't on the deal yet, its contact block simply renders nothing — so it's safe to include in a reusable template without leaving blank labels behind.
:::

## Missing values

If a valid smart field does not have data on the transaction, DocJacket can show a missing-variable warning. Update the transaction data or edit the email before sending.

Sometimes the deal has the date under another field. The notice then names that field and its day. You see this in the email composer, the task email window, and the template editor's preview with a deal. It covers:

- **Effective, Acceptance, Binding Agreement and Contract Date.** For example, on a New Jersey deal, Effective Date is empty and the notice shows the Binding Agreement Date (end of attorney review).
- **A time field,** such as a deadline's time, when the deal has the day but no time.
- **A number-of-days field,** when the deal has the deadline date.

Nothing is put into your email for you.

If a placeholder is not recognized, Review & send still sends the email with that field left out and shows a banner. See [A merge field isn't recognized](../tasks/email-automation.mdx#a-merge-field-isnt-recognized).

## Tips

- Create templates for common emails: introduction to title company, inspection scheduling, closing reminders, status updates
- Link email templates to [tasks](../tasks/email-automation.mdx) for automated sending
- Use Draft status while testing a new template
- Send a test email before activating templates with conditions or auto-attached documents

## Refresh transaction data in a draft

Save the transaction's date changes first. In the template-based composer, click **Refresh**. The tooltip says “Refresh the transaction data in this email draft.” This rerenders the template's subject and message with the latest saved transaction values, replacing any edits to that text. Your recipients, attachments, and selected signature stay as they are. An open draft does not update automatically, and refresh never sends the email.

Older drafts may store the signature inside the message instead of separately. Refresh is disabled for those drafts to protect the saved signature. Update their dates manually or start a new email from the template.
