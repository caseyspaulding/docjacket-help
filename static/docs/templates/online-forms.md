---
sidebar_label: Online Forms
sidebar_position: 7
description: Build reusable online forms for collecting structured information, creating transactions, updating transactions, and routing Front Door submissions.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/online-forms -->
<!-- Source: docs/templates/online-forms.md -->

# Online Forms

Online Forms collect structured information without sending a spreadsheet or long email thread. Use them for intake, client updates, vendor details, listing information, Front Door calls to action, or any repeatable request.

Forms can be standalone public intake forms or transaction-specific forms, depending on the form purpose.

## Creating a form

1. Go to **Templates > Online Forms**
2. Click **New Form**
3. Enter the form name, purpose, and description
4. Customize the welcome message, completion message, and theme if needed
5. Add fields from the field palette
6. Organize fields into sections
7. Preview the public form
8. Create the right kind of share link

The builder has three steps:

- **Setup** — Basic information, branding, messages, theme, section styling, and Playbook Binding
- **Fields** — Field canvas, field palette, field properties, ordering, and conditional display
- **Share** — Public or transaction-specific links, version history, and form preview

## Building a form with Sofia {#building-a-form-with-ask-ai}

You can also ask [Sofia](../ai-features/ask-ai-assistant.mdx#online-forms) (open her with **Ask Sofia** in the left sidebar), or an AI you have connected to DocJacket, to build a form for you: *"Build a buyer intake form with name, email, phone and price range."* It can create a form from your description or copy one of the **DocJacket Forms** starters, add fields, publish the form, create a share link, switch a link off or back on, rename a link, set a form's theme colours and fonts, manage its **When answered** Playbook rules, switch a form on or off, and delete a form.

### Change a form you already have

You don't need the builder to edit a form. Open Sofia and say what you want changed, in your own words:

- *"Add an upload field called 'Signed contract' to my New Transaction form, filed under Contract."*
- *"Make 'Phone number' required on my buyer intake form."*
- *"Change the wording of 'Text 1' to 'Preferred move-in date'."*
- *"Add 'Condo' and 'Townhouse' to the property type choices."*
- *"Remove the 'Nickname' question from my seller intake form."*
- *"Move 'Email' above 'Phone' on my buyer intake form."*
- *"Rename my buyer intake form to 'Buyer Intake 2027'."*

She also changes a form's welcome and completion messages, the page people go to after they submit (an `https://` address on your own site, or none to show the completion message again), theme (one of your brand presets, your organization's brand, or your own colours, heading and body fonts, and header image height), Playbook Binding, description, purpose, emailed receipt, section styles, embedding on your website, and switches the form on or off. When embedding is on, she hands you the embed code to paste on your site, the same inline and basic iframe snippets the Embed tab shows.

Sofia shows you a preview of each change, including where each answer is saved (for an upload, the document category it is filed under), and nothing changes until you reply **yes**. When she's done she tells you what the form now holds, so you don't need to open the builder to check it.

This works on the Free plan. Setting up forms through a connected AI isn't counted against a Free plan's allowance, and Sofia in the app is covered by the Free plan's question allowance.

### Import a form from a PDF with Sofia {#import-a-form-from-a-pdf}

If you have a blank brokerage form (a listing agreement, an intake sheet), Sofia can read its printed blanks and build an online form from them, the same import as **Import from PDF** at the top of **Templates > Online Forms**. Click the attach button in Sofia's panel, choose the PDF (one file, up to 25 MB), and say *"Build an intake form from this PDF."* A new PDF takes about a minute to read. If Sofia is still reading, ask *"Is it ready?"* A connected AI that can upload a file does the same.

Sofia then shows you what the form would hold: each question, where its answer is saved (a deal field, one of your custom fields, or a new custom field she would create, named in the preview), the signature blocks she skipped, and what the import doesn't set. Reply **yes** and she creates the form as a **draft**. Nothing is published and no share link is made. To change it first, say so in your own words (*"yes, but leave out the signature question"*, *"call the first question 'Seller name'"*) and she shows you the preview again.

- **New custom fields.** A blank that matches nothing you have becomes a new custom field on your account. The preview names each one, and your yes covers them.
- **Printed blanks only.** The import doesn't set which questions are required, help text, conditional rules, or who fills the form in, and a form built this way always creates a deal. A group of checkboxes where you choose one comes in as separate yes/no questions. Merge them into one dropdown, retype or re-map a question on the review page; the preview links to it.
- **Only for building forms.** Sofia uses an attached PDF for nothing else. To have a contract read, use **Upload**.
- **Cost and limits.** Reading a new PDF is the one forms step that isn't free to run, so on the Free plan it counts as one of a connected AI's monthly calls. An organization can start up to 10 PDF imports in 24 hours. Asking for the same PDF again picks up the same import and doesn't count again. It works for Owners and Admins, and for a Broker or Transaction Coordinator when an Owner has turned on **Allow team members to edit Playbooks and settings**.

Prefer to do it by hand? Follow the [click-through guide for editing an online form](https://guides.docjacket.com/demo/cmx3vx2ak00aumv24nnmn58xs).

- **It asks first.** Sofia shows a preview: the purpose, every field, which answers are saved onto the deal and which are captured only on the submission, and for a share link, that anyone with the link can open it, plus its expiry and submission limit. With Sofia, nothing is created, changed, published or shared until you reply **yes** in the conversation, and a preview is good for 30 minutes. If you use a connected AI, it must show you a preview and get your yes before it publishes, shares, switches a link off or back on, or deletes; making a draft follows your AI app's own approval step.
- **The result is a normal form.** It appears under **My Forms**, and you can still open it in the builder to change anything. Uploading a header image or logo for the theme is done in the builder.
- **Upload and picker fields.** Sofia can create or switch on a share link for a form with file uploads, **Contact Picker**, **Organization Picker** or **Participant** fields. Before you say yes, the preview states what someone with the link can see or do through each field. See [What the preview says about upload and picker fields](../ai-features/ask-ai-assistant.mdx#link-exposure).
- **Limits.** It works for people who can change forms themselves (an Owner or Admin, or any team member when an Owner has turned on **Allow team members to edit Playbooks and settings**), not for view-only seats or members limited to their own deals. An organization can have the assistant create up to 20 forms and 20 share links in 24 hours. A form has no limit on sections or fields.
- **Undo.** Switch a link off (ask the assistant to switch it back on, or use **Activate** in the builder's **Share** step), switch a form off, or delete a form. Deleting works on a form in any state, after a preview that counts its submissions and links; the share links stop working and the submissions already received stay in your inbox.

## My Forms and DocJacket Forms

The Online Forms page has two tabs:

- **My Forms** — Forms your organization owns and can edit, activate, deactivate, duplicate, or delete
- **DocJacket Forms** — Ready-made forms from DocJacket and founding trainers

DocJacket forms are read-only. Preview the fields, then use **Use This Template** or **Copy to My Forms** to create an editable copy in your organization. Your copy shows a **Copied from** line naming the form it started from.

## Form purposes

Choose the purpose before sharing the form:

- **Create Transaction** — Creates a new transaction or intake item from the submitted information. These forms can have standalone public links.
- **Update Transaction** — Collects information for an existing transaction. Links must be attached to a transaction.
- **Additive** — Adds new supporting information to an existing transaction. Links must be attached to a transaction.
- **Contact onboarding** — Saves the answers to a contact card of the contact type you choose, for example to onboard a new agent. No deal is created. See [Contact Onboarding Forms](./contact-onboarding-forms.md).

Use **Create Transaction** for Front Door **Submit a File** routing and public intake.

Use **Update Transaction** or **Additive** when the form belongs to a specific deal, such as requesting seller updates, vendor details, or missing information.

:::note Purpose decides how it can be shared
The purpose isn't just a label — it controls sharing. Only **Create Transaction** forms can have a standalone public link (and power a Front Door **Submit a File** CTA). **Update Transaction** and **Additive** forms must be sent from a specific transaction's **Forms** tab. Pick the purpose before you build the share link.
:::

## The "Your Name / Your Email" block {#your-name-your-email}

Every public form starts with a **Your Name** and **Your Email** block above the questions. It records who filled in the form. There is no switch to remove it. It is hidden on one kind of form only: a **Create Transaction** intake form that already asks the person for their own name and email in its questions.

The block is hidden when all of these are true:

- The form's purpose is **Create Transaction** and the person opens it through a link that creates a deal.
- On the form's **Setup** step, **Submitter is the** is set to **Buyer**, **Seller**, **Buyer's Agent** or **Listing Agent**. (The setting shows only for **Create Transaction** forms; it is on **Not set** until you change it.)
- The form has exactly one **Required Field** text question whose **Maps to transaction field** is that person's name, and exactly one required Email (or text) question mapped to that person's email.
- Those two questions are always shown. A question that is optional, only appears under a show-when rule, is a picker, or is routed to a different field by a mapping rule keeps the block on the form.

A form used by agents on either side can ask once for "Your name" and "Your email" and send the answers to the Buyer's Agent or Listing Agent depending on the side. If those two questions are required, always shown and routed that way, the block is hidden too.

When the block is hidden, DocJacket takes the submitter's name and email from those two answers.

The block always shows on every other form, including **Update Transaction**, **Additive** and **Contact onboarding** forms, and on any **Create Transaction** form that doesn't meet the list above. To remove it from a deal-intake form, set **Submitter is the**, then add the required name and email questions and map them as described.

## Field types

Online Forms support:

- Text, text area, number, email, phone, date, and currency fields
- Dropdown, radio, yes/no, checkbox, and multi-select fields
- Address and participant fields
- Contact picker fields
- File uploads (up to 100 MB per file; each file uploads straight to storage and shows its progress)
- Signature fields
- Rich text

For each field you can set the label, required status, section, placeholder, help text, width, options, and conditional display rules.

### Percentage field (commission rate, split, percent)

There is no **Percentage** field type in the form builder. To ask for a percentage, pick one of these:

- **Number** — shows a plain numeric input. Put the unit in the label and the help text, for example the label **Commission rate (%)** and the help text **Enter 3 for 3%**. The Number field has no setting for a minimum, maximum, decimal places or a % sign, so it doesn't stop someone typing 150 or show a % next to the answer.
- **Dropdown** or **Radio** — use this when only certain rates make sense. Add each rate as an option (for example **2%**, **2.5%**, **3%**), so people choose a value and can't type an out-of-range one.
- **Text** — use this when the answer can be a range or a phrase, such as "2.5% plus $395 admin fee".
- **Currency** is for dollar amounts only. It shows a **$** and two decimal places, so don't use it for a percent.

Whatever you choose, preview the form before you share it to see how the question looks to the person filling it in.

:::tip Capturing a person's email on an intake form
The Contact Picker is for selecting a contact you *already* have — it doesn't collect a new person's email. To gather contact details from an outside respondent, add dedicated Email and Phone fields. See [Collecting Contacts on Forms](./collecting-contacts-on-forms.md).
:::

:::note Pickers on a public link
Through a public share link, a **Contact Picker** shows only names, companies, office addresses and tags, never email or phone. If someone filling in the form adds a contact (or an organization) that isn't in the list, it is saved straight away but marked **Unverified**, and other people with the link are not shown it until you verify it. Verify it from **Contacts > People** (the **Unverified** view) or **Organizations**. See [Review contacts added through a form link](../contacts/managing-contacts.mdx#unverified-contacts). If someone types an email that already belongs to one of your contacts, they are not shown that contact's name.
:::

## Sections and branding

Forms inherit your organization branding by default. You can also set a per-form theme, welcome message, completion message, and section styling.

The theme's **Primary text** color is used for the question labels, the section headings and the text people type into the form. To change it, open the form's **Setup** step, scroll down to **Theme**, click **Colors** and set **Primary text**, for example `#FFFFFF` for white. If that color would be hard to read on the form's card, typed text is shown in a lighter or darker shade of it.

Sections can include:

- Section names
- Rich-text section descriptions
- Icons or emoji
- Header band colors

Public forms show your organization logo/name, the form title, welcome message, grouped sections, and a branded submit button.

## Renaming a form

To change the name of an online form, open the form in the builder and edit the **Name**
field, then save. The new name applies everywhere the form is listed, and existing share
links keep working — renaming does not break a link you've already sent or invalidate
submissions you've already collected.

:::note Renaming a blank contract PDF is different
This is renaming an **online form** (a web form you send to collect information). Blank
contract PDFs live under
[Approved Form Templates](../documents/approved-form-templates.md) and are managed
separately.
:::

## Publishing and versions

When you edit fields, DocJacket saves a published snapshot after a short pause. The Share step shows the current live version and version history.

Use **Preview** to open the public form as a recipient would see it. Preview links include a preview banner for your own testing.

## Sharing forms

Create-transaction forms can use a standalone public form link — the shareable link you hand to agents, put on your website, or send in an email. Anyone with the link can submit the form without a DocJacket account.

### The public intake link, the QR code, and the website embed

Open the form and go to the builder's **Share** step. Create a link there first — until one exists, the public URL, QR code, and embed snippet have nothing to point at. The card then has three tabs:

- **Link** — the public form URL. **Copy link** puts it on your clipboard; **Open** previews it as a submitter sees it. This is the one to paste into an email or hand to an agent. Use a *tracked* link instead when you want to know which source a submission came from.
- **QR code** — **Download PNG**, for yard signs, flyers, and open-house materials, so someone can scan straight to the form.
- **Embed** — copy a snippet to drop the form onto your own site (Wix, Squarespace, WordPress, or custom). Copying turns embedding on for that form; the toggle is there to turn it off. Take the **script** snippet unless you have a reason not to — it auto-resizes to the form. An iframe snippet is offered as the fallback. For per-site steps (WordPress, Wix, Squarespace, GoDaddy, Webflow), sending people to your own page after they submit, campaign tracking, and troubleshooting, see [Put a Form on Your Website](./put-a-form-on-your-website.md).

:::note Only Create Transaction forms get a standalone link
If the **Share** step won't offer you a public link, check the form's purpose. **Update Transaction** and **Additive** forms are sent from a specific deal instead — see below.
:::

Update and additive forms need a transaction-specific link. To create one:

1. Open the transaction
2. Go to the **Forms** tab
3. Click **Send Form**
4. Choose the form
5. Set an expiration date or max submissions if needed
6. Create and copy the link

Form links can be active, inactive, expired, or maxed out. You can copy, open, deactivate, or delete links from the builder or from the transaction's Forms tab.

## Front Door routing

To use a form from a Front Door **Submit a File** CTA:

1. Create an Online Form with purpose **Create Transaction**
2. Add the fields and file uploads you need
3. Create an active public link
4. Go to **Front Door**
5. Edit the **Primary CTA**
6. Choose **Submit a File**
7. Select the form

Front Door can only route to create-transaction forms that have an active share link.

## Submissions and review

Transaction-specific form submissions appear on the transaction's **Forms** tab. From there you can:

- See active links and submission counts
- Expand submissions to review submitted fields
- Map submitted fields to transaction fields
- Mark fields as clear, needing documents, needing internal review, needing attorney review, or resolved
- Apply mapped values to the transaction

### Removing a test or unwanted submission

On the deal's **Forms** tab, click the submission to expand it, then click **Remove submission** and confirm **Remove**. The submission disappears from the list and no longer counts toward the form link's submission total. Answers, uploads, and the audit trail are kept (it is hidden, not deleted). If a contact was created when the form was submitted, that contact stays.

You can only remove a submission that has not changed the deal. **Remove submission** does not appear once you have clicked **Apply to Transaction** (or any of its answers were applied), or for a submission that created the deal. Anyone who can edit the deal can remove; view-only seats cannot.

To clean up a test, remove the submission, then delete the form link itself from the **Form Links** list on the same tab if you no longer need it.

A form that creates a deal has no deal yet, so its submission has no **Remove submission** button. It waits in the Inbox under **Form submissions**. Open it and click **Dismiss** to archive it without creating a deal.

To try a form before you send it, open the builder's **Fields** step and click **Preview & test** to fill it in and test **Submit** as a recipient would.

Create-transaction submissions may enter the intake flow for review and routing before becoming a transaction record.

For the full mapping workflow — including how to capture contingency dates — see [Applying Form Submissions](./applying-form-submissions.md).

## When to use forms

Use an online form when you need consistent answers from someone outside your team:

- Buyer or seller intake
- Listing preparation details
- Vendor contact information
- Showing or access instructions
- Client questionnaire responses
- Front Door submit-file intake
- Offer terms an agent sends you (see [Collecting offer terms](#collecting-offer-terms))
- Missing information requests on an active transaction

## Collecting offer terms {#collecting-offer-terms}

If you prepare offers for agents, a form can collect the terms so you don't have to ask for them one message at a time.

1. Create a form with the purpose **Create Transaction**.
2. Add one question for each term, in the order you type them into the offer, for example the property address, offer price, buyer names, closing date, earnest money, due diligence days and special stipulations. To ask lender questions only when it isn't a cash deal, use conditional display.
3. Create a share link and send it to your agents.

When an agent submits, the answers wait in the Inbox under **Form submissions**. For a form you create here, no deal is made until you choose to. Open the submission to work through it:

- **Copy** — each answered question has a copy button that copies the answer as you see it. After you copy one, its button shows a check until you copy another, so you can find your place when you come back from the other window.
- **Address** — shown on one line, so you copy it once.
- **Not answered** — a question the agent left blank stays in its place, marked **Not answered**. A question the form hid because of another answer isn't listed.
- **Files** — an uploaded file, such as a pre-approval letter, is a link that opens it.
- **Deadlines** — if the form has questions that fill in a number of days, such as due diligence or financing days, a **Deadlines** card lists each one. Type the date you expect the contract to be binding and each gets an estimated date you can copy. Nothing is saved, so check the dates again once the contract is signed.

Once the offer is signed, open the same submission and click **Create transaction**, or **Attach to existing** if the deal is already there.

## How forms fit with transactions

Form responses give you structured data that can be reviewed and used by the team. For repeatable transaction workflows, combine forms with [Playbooks](./timeline-templates.md), [email templates](./email-templates.md), [smart fields](./smart-fields.md), and [Front Door](../front-door/leads-and-ctas.md).
