---
sidebar_label: Email Templates
sidebar_position: 5
description: Build reusable DocJacket email templates with smart fields and link them to tasks for automated sending across every transaction.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/email-templates -->
<!-- Source: docs/templates/email-templates.md -->

# Email Templates

Create reusable email templates with smart fields that auto-populate with transaction data. Write your common emails once, organize them by transaction stage and audience, and reuse them from messages, tasks, and automations.

Email templates can include subject lines, rich email bodies, smart fields, recipient rules, and document categories to auto-attach when the email sends.

![Email Templates page with My Email Templates, DocJacket Email Templates, filters, grouped cards, and available variables](/img/email-templates/email-template-list.png)

## My Email Templates and DocJacket Email Templates

The Email Templates page has two tabs:

- **My Email Templates** - Templates your organization owns and can edit
- **DocJacket Email Templates** - Ready-made templates DocJacket provides, which you can copy into your organization

DocJacket templates are read-only. Use **Copy to My Email Templates** before changing the subject, body, attachments, recipients, or smart fields. Your copy shows a **Copied from** line naming the template it started from.

The list groups templates by stage and shows each template's active/draft status, category, version, and smart-field count. Use the filters for side, category, status, audience, stage, tone, and search when your library grows.

## Delete or turn off a template

On **My Email Templates**, each template you can change has two icon buttons at the end of its row. Hover to see their names:

- **Deactivate** turns the template off. An **Activate** button on the inactive template brings it back. Use this when you only want it out of the way.
- **Delete** removes the template. A confirmation asks you to confirm; deleting cannot be undone. Only an Owner or Admin sees **Delete**.

This works the same for every template under **My Email Templates**, including the starter templates that were already in your workspace when you signed up: they are your organization's own copies, so you can deactivate or delete them like any template you wrote. The **DocJacket Email Templates** tab is read-only and has neither button; to change one, use **Copy to My Email Templates** first.

Starting from a starter pack? This 52-second video rewords a template in your own voice and adds the steps you always do to your Playbook.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/yTJpwrqqJYg?rel=0"
    title="Make it yours: edit an email template and your Playbook's tasks - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Creating an email template

![New Email Template builder with template settings, recipients, AI generator, rich editor, smart fields, and auto-attach documents](/img/email-templates/email-template-editor.png)

1. Go to **Templates > Email Templates** in the sidebar
2. Click **New Template**
3. Enter the template name and category. Pick from the default categories (Welcome, Reminder, Request, Confirmation, Update, Notification), listed in [Email and Automation Settings](../settings/email-and-automation.md#email-settings), or add your own category in **Settings > Email**
4. Choose the side, audience, stage, and tone if helpful
5. Choose whether the template is internal only, and whether to check **Don't add my signature** (see below)
6. Set default recipient roles or recipient rules
7. Write the subject line
8. Write the email body with formatting and smart fields
9. Select document categories to auto-attach if needed
10. Preview or send a test email
11. Save the template

Templates can be **Active** or **Draft**. A new template is saved as **Active**. After the first save, an Active/Draft switch appears at the top of the editor: switch it to Draft while you are still testing the template, then back to Active when it is ready for your team. A template sends nothing by itself; it only goes out when someone picks it, or when a task or an automation rule uses it.

The builder is split into three working areas:

- **Template Settings and recipients** - Name, category, side, audience, stage, tone, internal-only status, **Don't add my signature**, recipients by role, and conditional recipient rules.
- **Content editor** - AI Email Generator, subject, rich body editor, HTML mode, conditional snippets, and the Edit/Preview tabs.
- **Smart fields and attachments** - Quick smart-field buttons, the full smart-field picker, and auto-attach document categories.

## Leaving your signature off a template {#dont-add-signature}

In **Template Settings**, check **Don't add my signature** when the template already ends with its own signature. Emails sent from that template, including task emails and scheduled emails, go out without your saved signature. In the composer, choosing the template sets the **Signature** menu to **No signature**, and you can still pick a signature there for a single email. For the other ways to leave a signature off, see [Email Signatures](email-signatures.md#no-signature).

## Images and links

The template body editor supports links and images.

- **Add a link:** select the text, click the link button in the editor toolbar, and paste the address. Web, email (`mailto:`) and phone (`tel:`) links all work. An email address or a `www.` address typed without `mailto:` or `https://` gets one added. Paste any other web address with its `https://`.
- **Add an image:** click the image button next to the link button and pick a JPG, PNG, GIF, WebP or TIFF file under 20 MB. DocJacket resizes it, hosts it, and puts it in the body at 600 px wide.
- **Resize or link an image:** click the image to choose Small, Medium, Large or Full size, or click **Link…** to make the image a link.
- **Images must be hosted on https.** An image from an `http://` address is removed when the template is saved and again when it is sent. In the Visual editor, an image you paste or drag in is uploaded and hosted for you; if the upload fails, it is taken out and the editor tells you. In HTML mode, an embedded (`data:`) image is removed when you save, so upload it in the Visual editor first.
- **HTML mode:** switch the editor from **Visual** to **HTML** to write `<a>` and `<img>` tags yourself. The same rules apply: images need an `https://` source.
- **Files are attachments, not part of the body.** To send documents with a template, use [Auto-attach documents](#auto-attach-documents).

For images in your email signature, see [Email Signatures](email-signatures.md).

## Organizing templates

Use the filters on the Email Templates page to find the right template quickly:

- Side: Buyer Side, Seller Side, or Both
- Category
- Active or Draft status
- Audience
- Stage
- Tone
- Search by name or description

Templates are grouped by stage, such as listing, under contract, inspection, appraisal, financing, pre-closing, closing, and post-closing.

## Smart fields

Smart fields are placeholders that get replaced with real transaction data. They use double-brace syntax:

- `{{buyer_name}}`
- `{{seller_name}}`
- `{{property_address}}`
- `{{closing_date}}`
- `{{purchase_price}}`
- `{{agent_name}}` — your own name (the sender), not the deal's agent
- `{{deal_agent_name}}` — the deal's agent on your side
- `{{brokerage_name}}`

To say you are the transaction coordinator for each deal's agent on every email, put the deal's agent in your signature once: see [Email signatures › Name the deal's agent in one signature](./email-signatures.md#deal-agent-fields).

Smart fields work in the subject and body. For example:

```text
EMD Receipt - {{property_address}}
```

Use the smart-field side panel or picker to insert fields at the cursor. See [Smart Fields](./smart-fields.md) for the full field library and conditional syntax.

## Recipient targeting

Email templates can pre-fill recipients from contacts assigned to roles on the transaction.

Use **Recipients by Role** for common cases:

- To: Buyer
- Cc: Agent
- Cc: Transaction Coordinator

Use **Recipient rules** when recipients need conditions. A rule can target To, Cc, or Bcc, use an email address, a smart field or a contact role as its source, and optionally include a condition such as `role == "Dual"`.

Leave recipient rules blank if the role checkboxes are enough.

:::warning "Audience" does not set recipients
The **Audience** field is for **search and filtering** — it helps you find templates on this page. It has no effect on who receives the email. Set actual recipients with **Recipients by Role** or **Recipient rules** above.
:::

### How this works with task emails and scheduled emails

When a template is attached to a task, the recipients you set here act as the **fallback**: the task's own recipients win if it has any, and otherwise the email uses this template's **Recipients by Role**.

That means setting recipients once here covers every task using the template — you only need to set recipients on an individual task when that one task should reach someone different. See [Email Automation](../tasks/email-automation.mdx#where-recipients-come-from).

Scheduled emails follow the same rule. When a scheduled email in a Playbook names no **To** recipient of its own, it uses this template's To, Cc, and Bcc roles, filled with the contacts on the deal who hold those roles. A scheduled email that names its own **To** keeps its own To, and also takes the template's Cc and Bcc for whichever of those it left empty. If the scheduled email has its own Cc or Bcc, its own wins.

A template's To roles also count when you save a scheduled email: if the template names a To, the scheduled email can be saved without one of its own.

## Auto-attach documents

The **Auto-Attach Documents** card in the template editor has three ways to add attachments. A template can use any mix of them:

- **By category** - Documents on the deal in the document categories you tick. A disclosure email can auto-attach disclosure documents, an inspection email the inspection documents, a closing package email the closing documents.
- **By document type** - A specific kind of document the reader detected on the deal, such as the Purchase Agreement, instead of a manual category.
- **From your file library** - Files you stored once for the whole organization, such as a recommended vendor list or a welcome packet.

DocJacket attaches matching documents from the transaction when you apply the template in a deal's email composer (you can remove any before sending) and when a task automation sends it.

### Attach a File Library file

A File Library file is not tied to a deal. The same file goes out every time the template is used.

1. An owner or admin adds the file in **Settings > Emails & Alerts > File Library**: choose the file, optionally give it a display name and description, and click **Upload**. Files can be PDF, Word, Excel, CSV, text or images, up to 10 MB.
2. Open the template in **Templates > Email Templates**.
3. In the **Auto-Attach Documents** card, under **From your file library**, tick the file.
4. Save the template.

If the card says **No files yet**, nothing has been uploaded to the File Library. You can also attach a library file to a single email from the composer's Attach menu.

Two limits to know:

- **Which automatic emails carry it.** Emails that a task, a schedule or an Automation Rule sends with the template carry the file. Reminder emails don't; they carry only the deal documents the template asks for.
- **Who sees File Library in Settings.** The **File Library** page (under **Emails & Alerts**) shows in the Settings menu for owners and admins. Other team members see it only when an owner or admin has turned on **Advanced settings** for their role in **Settings > Roles**. Only an owner or admin can upload, edit or remove files. Anyone editing a template can tick the library's files in the template editor.

## Preview and testing

![Email Template Preview tab showing rendered subject, body, missing-variable warning, and Send Test controls](/img/email-templates/email-template-preview.png)

Use the **Preview** tab to render the template before sending. You can preview with sample data or select a transaction for a more realistic preview.

If the template uses conditional content, the preview tools let you test sample values such as buyer/seller side, earnest-money location, or whether an assistant is on the transaction.

Use **Send Test** to send a test email before activating a new or heavily edited template.

:::tip Test before you automate
A new template is Active as soon as you save it, so switch it to **Draft** (the switch appears after the first save) while you are still building it, and send yourself a test send once conditions or auto-attached documents are involved. A template linked to a task sends on its own when the task comes due — so it's worth confirming it renders correctly before it goes out unattended.
:::

If a smart field is valid but the transaction does not have the data yet, the preview can show a missing-variable warning. If a field name is not recognized, Review & send still sends the email with that field left out and shows a banner. Tapping **Use …** on the banner also fixes the field in this template, with an **Undo** for 7 days. See [A merge field isn't recognized](../tasks/email-automation.mdx#a-merge-field-isnt-recognized).

## AI email generator

When creating or editing an organization-owned template, you can use the AI email generator to draft a starting point. Enter the email you need, choose a tone, generate a result, then apply it to the form and edit before saving.

## Have Sofia write a template {#have-ask-ai-write-a-template}

Ask the assistant to write an email template and it opens the **New Email Template** page with the name, category, subject and body filled in. Nothing is saved until you press **Save**.

The setup assistant can also write or change a template, or install DocJacket's starter email packs, and save it from a card you approve. The card previews the email on one of your deals, the next automatic email from a template it wrote or rewrote waits once in your Review Queue, and the change can be undone for 7 days. See [Email templates with Sofia](../ai-features/ask-ai-assistant.mdx#email-templates).

## Common templates to create

Here are some templates most TCs find useful:

- **Welcome email** — Introduction to the transaction process for new clients
- **Title company introduction** — Connect the title company with all parties
- **Inspection scheduling** — Coordinate inspection appointments
- **Status update** — Weekly or key-date-based progress update
- **Closing reminder** — Sent a few days before closing with final instructions
- **Post-closing thank you** — A nice touch after the deal closes

## Using templates with tasks

Email templates become even more powerful when linked to [tasks](../tasks/email-automation.mdx). Set up a task like "Send closing reminder" with a linked template, and the email is ready to go when the task comes due.

Task-linked templates can render smart fields, show unresolved-field warnings, include the default email signature, and send with attached documents when configured.

To use a template while composing in a transaction, click the **Template** button in the compose toolbar, choose the saved template, and review the filled subject, body, recipients, attachments, and missing-field warnings before sending.

## Tips

- Keep subject lines short and specific.
- After the first save, switch the template to Draft while testing smart fields, conditions, and attachments.
- Copy shared templates before customizing them.
- Use recipient roles for normal routing and recipient rules for conditional routing.
- Send yourself a test email after changing conditions or auto-attached document categories.
