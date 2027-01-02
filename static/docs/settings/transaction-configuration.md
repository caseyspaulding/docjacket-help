---
sidebar_label: Transaction Configuration
sidebar_position: 10
description: Configure DocJacket transaction roles, default TC fees, statuses, fields, custom fields, contingencies, and key-date statuses to match how your team works.
---

<!-- Canonical: https://help.docjacket.com/docs/settings/transaction-configuration -->
<!-- Source: docs/settings/transaction-configuration.md -->

# Transaction Configuration

The transaction configuration pages in Settings control the labels, dropdowns, statuses, and custom fields users see while managing transactions.

## Transaction Roles

Use **Settings > Transaction Roles** to configure contact roles used on transactions.

Transaction roles determine how contacts appear in assignment dropdowns, transaction sections, smart fields, reports, and templates. Keep these role names aligned with how your team talks about buyers, sellers, agents, title, lenders, inspectors, and other deal participants.

From the Transaction Roles page, you can:

- Filter roles by category
- Add custom roles
- Set the role category
- Choose a party group: Buyer side, Listing side, Title, Lender, Inspection, Appraisal, Services, Transaction, or **None of these**. It decides whether the role counts as your side for private documents and who can get its email when nobody has it. See [What the Party group does](../contacts/contact-roles.md#party-group)
- Choose the default phone type
- Allow multiple contacts for a role and set the maximum number per transaction
- Make custom roles active or inactive
- Edit or delete custom roles

System roles are protected. You can use them, but you cannot edit or delete them. Custom roles that are already used on transactions cannot be deleted until those assignments are moved or removed.

## Default Fees (your default TC fee)

To set your default TC fee, go to **Settings > Default Fees** (it's in the **Transactions** group of the Settings menu, at `/settings/fees`). It isn't under Billing or Organization. Billing is your DocJacket subscription, not the fee you charge on deals.

The default fee is a standing transaction coordination fee that DocJacket posts automatically as a fee line on every new deal's **Fees & Payments** ledger (on the deal's **Payments** tab), so your expected TC income is already there instead of being typed in on each file.

A client agent's own default TC fee replaces this default on new deals with that agent on your side; see [Add the agents you coordinate for](../contacts/add-your-client-agents.mdx#set-a-default-tc-fee-for-one-agent).

- **Base fee:** the **Amount** and an optional **Description** (for example, *TC Fee*).
- **Per-side overrides:** a different amount for **Buyer**, **Seller**, or **Dual** deals. Leave a side's amount blank to use the base fee. Enter **0** to charge no fee on that side.

Click **Save**. The default applies only to deals created from then on. Existing deals are never changed, and deleting the fee from one deal doesn't add it back.

Anyone can view the default fee. Changing it takes a workspace owner or admin, unless an owner has turned on **Allow team members to edit Playbooks and settings** under **Settings > Organization**.

To bill the fee to an agent and collect it online, see [Invoices & Payment Requests](../transactions/invoices-and-payment-requests.mdx).

## Transaction Statuses

Use **Settings > Transaction Statuses** to customize transaction statuses.

From this page, you can:

- Add custom statuses
- Choose an **Open**, **Closed**, or **Cancelled** status type
- Pick a display color
- Drag statuses into the order your team uses
- Set the default status for new transactions
- Hide statuses that should no longer appear
- Delete eligible custom statuses

You can also ask Sofia in any chat to add or change a status. She shows the change on a card, and nothing is saved until you approve it. This is for people who can change your organization's settings.

Active non-offer statuses appear as columns on the Pipeline page's **Transactions** tab and as options in transaction status filters. Closed and cancelled status types are terminal; moving a transaction from an open status into one of those types closes out related pending workflow.

System statuses are protected. You can hide or reorder them, but you cannot rename, edit, or delete system statuses. The default status cannot be hidden until another status is set as the default. Non-system statuses can be edited or deleted when allowed by the current data; statuses currently used by transactions must be reassigned before deletion.

## Transaction Fields

Use **Settings > Transaction Fields** to manage dropdown options for common transaction fields.

The current field groups are:

- **Transaction Types** — Deal types like Purchase, Sale, or Lease
- **Transaction Sides** — Party sides like Buyer, Seller, or Dual
- **Financing Types** — Loan or payment types like Conventional, FHA, VA, or Cash
- **Property Types** — Property categories like Single Family, Condo, or Townhouse

Each option can have a stored value and an optional display label. You can add custom options, reorder them, hide options, set the default option for a field, and delete eligible non-system options.

A list won't take a second choice that differs from another only in capitals, such as "lease" beside "Lease".

System options are protected. You can hide or reorder them, but you cannot rename, edit, or delete them. A default option cannot be hidden until another option is set as the default.

## Waiting On Options

Use **Settings > Waiting On** (under **Transactions**) to manage the options in a deal's **Waiting On** picker.

The page lists every option in the same order the picker shows them. Each row shows the option's phase, such as Inspection, Repairs, Attorney, Appraisal, Loan-Title, Closing, or Other. The phase decides which group the deal falls under in the dashboard's **Waiting On** widget.

From this page, you can:

- Click **Add Option** to add your own option with a name, a phase, and a color
- Drag options into the order you want the picker to list them
- Hide options your team doesn't use, and show them again later
- Rename, recolor, or change the phase of options you added
- Delete options you added

Options marked **Built-in** are the standard ones every organization starts with. You can hide or reorder them, but you can't rename or delete them. Hidden options are marked **Hidden** and no longer appear in the picker; deals already set to a hidden option keep it.

Renaming an option you added updates every deal that uses it. An option that deals are currently waiting on can't be deleted. Move those deals to a different option first, or hide the option instead.

Option names must be unique. If you try to add a name that matches a hidden option, show the hidden one instead of adding it again.

If you can't change organization settings, the page is view-only. A workspace owner or admin can make changes, or an owner can turn on **Allow team members to edit Playbooks and settings** under **Settings > Organization**.

## Custom Fields

Use **Settings > Custom Fields** to capture transaction-specific data that is not part of the standard transaction form.

The page's tabs include:

- **Smart Fields** — Custom fields you can fill on transactions and reference in templates with merge codes like `{{final_walkthrough_date}}`
- **AI Extraction** — Custom fields the AI should try to extract from uploaded contracts
- **Field Display** — Profiles that control which built-in transaction fields appear in transaction views and what order they use
- **Key Dates** — [Key Date Fields](#key-date-fields) profiles, which control the key-date fields on the transaction form

Smart Fields support text, text area, number, currency, date, date and time, dropdown, email, phone, and URL field types. A custom field can be required, inactive, shown as a column in the transactions list, and configured with help text, placeholder text, a default value, or dropdown options.

Merge codes are created when the field is created and cannot be changed later. Use lowercase letters, numbers, and underscores, starting with a letter. DocJacket blocks merge codes that collide with built-in smart fields or another custom field in your organization.

AI Extraction fields use the same custom field system, but they also require an extraction hint. You can scope an extractable field to specific states and document types so the AI only looks for it when it applies. Each organization can have up to **15** AI-extractable custom fields enabled at once.

### Organizing custom fields into sections

By default, custom fields show together in one block. You can group them into labeled sections instead — so all your date fields sit together, all your client-info fields together, and so on — and that grouping shows up both when you edit a transaction and on the transaction Overview.

You cannot create your own sections. The list is fixed: **Client Information**, **Dates**, **Financial Summary**, **Title Company**, **Lender**, **Agents**, **Additional Details**, **Title & Survey Terms**, **Contingencies**, and **Property**. Pick the closest one for each field. Any field you haven't sorted stays in a **Custom Fields** group at the bottom.

To assign a field's section, you have two options:

- **One at a time** — Edit the field and pick a section from the **Overview section** dropdown.
- **In bulk** — On the **Smart Fields** tab, check the boxes next to the fields you want to group, choose a section from the bar that appears, and click **Assign section**. A badge on each field shows which section it's in.

:::tip Sort once, stay organized
New custom fields start out unsorted. Assign their sections once — the bulk tool makes quick work of it — and every transaction form stays organized from then on.
:::

### Show a field only on some deals ("Show when" rules)

By default a custom field shows on every deal. A **Show when** rule limits a field to deals that match a condition, such as a particular state or the answer to another custom field.

- **One field.** Edit the field and tick **Only show on deals that match a rule**. Build the rule with the condition builder: each line is a condition, an operator (is, is not, is blank, is not blank), and a value, and **And any of...** adds a group where any one line can match. Leave the box off to show the field on every deal.
- **Several fields at once.** On the **Smart Fields** tab, tick the fields, click **Set show-when rule**, build the rule, then click **Apply rule**. Click **Always show** to remove the rule from all the selected fields.
- A field with a rule shows a **Shown when:** badge on its card.

A field that doesn't match a deal is hidden on that deal: it is left off the transaction Overview, the edit form, the agent portal, and the task board summary. A hidden field keeps whatever was entered in it, so it comes back if the deal matches the rule again.

Edit the field and tick **Show on agent portal** to let agents see its value on the deal summary and property card. Only an owner or admin can change that setting.

### Custom fields are for transactions, not contacts

Custom fields belong to **transactions** only. Each value is saved on a deal, so there's no way to add a custom field to a **contact** (a client, agent, or vendor). A smart field used as a contact detail would have to be re-entered on every deal.

**Tracking a client's birthday?** You don't need a custom field for that. Contacts have a built-in **Birthday** field (and a **Home Anniversary** field). Fill them in on the **New Contact** form, or add or change them later on the contact's page under **Overview › Details**. **Birthday** is also a column you can include when you import contacts. Upcoming birthdays and home anniversaries show on the **Contacts > Follow-ups** tab, soonest first.

## Key Date Fields

Go to **Settings > Custom Fields** (in the **Transactions** group of the Settings menu) and open the **Key Dates** tab. A profile here sets which key-date fields appear when you add or edit a transaction, and in what order.

A deal uses the profile marked **Set as default profile** for its transaction type and side. A more specific default wins over one set to **All Types** and **Any Side**. A profile that isn't a default is not used.

Changing these profiles takes a workspace owner or admin. An owner can also turn on **Allow team members to edit Playbooks and settings** under **Settings > Organization**. Read-only team members can't make changes.

### Hide the Time Reference Date on Oklahoma deals {#hide-time-reference-date}

If you don't want to see the Time Reference Date:

1. Open the **Key Dates** tab.
2. Edit the default profile that covers your Oklahoma deals. If you have none, click **Add Profile**, enter a name and tick **Set as default profile**.
3. Tick **Don't show the Time Reference Date on Oklahoma deals**.
4. Click **Save** (or **Create** for a new profile).

If you have more than one default profile, tick it in each one your Oklahoma deals use.

The setting applies to deals you already have and to new ones. It hides the date; it doesn't delete it. DocJacket still counts inspection, appraisal and financing deadlines from it, so they stay on the same days.

It leaves the date out of, among other places:

- The deal's key dates and the in-app calendar
- The client portal, the portal calendar feed and the one-page portal PDF
- Your calendar feed, and Google or Outlook calendar sync. An event already synced is removed
- The key date report and calendar invites
- **Mark earlier steps done**

**You may still see it** where another deadline says it counts from the Time Reference Date, when you ask Sofia or a connected assistant, and in data exports. Invites and emails already sent are not taken back.

**A date you added or changed still shows.** So does a date with a note, place or time. If you add the Time Reference Date yourself, you see it again.

**To show it again,** untick the box and save. The date comes back, and so does its synced calendar event.

## Contingencies

Use **Settings > Contingencies** to manage the contingency options available on transactions.

From this page, you can:

- Add custom contingencies with a stable internal key
- Rename contingency labels
- Choose whether a contingency applies to purchase transactions, listing transactions, or both
- Reorder contingencies
- Hide contingencies from transaction views
- Restore missing built-in defaults
- Delete contingencies that are not in use

If a contingency is already used on transactions, deleting it marks it inactive instead of removing it. Existing transaction history stays intact, and the contingency is hidden from new transaction work.

## Key Date Statuses

Use **Settings > Key Date Statuses** to control status options in the Key Date drawer.

You can:

- Add organization-owned statuses
- Rename existing labels
- Drag statuses into a preferred order
- Mark statuses as terminal or in progress
- Archive statuses you no longer use
- Show archived statuses and restore them

Terminal statuses close out a key date and can cancel related scheduled emails. In-progress statuses keep the key date open.

DocJacket starts with a shared system status list. The first time your organization changes key date statuses, DocJacket creates an organization-owned copy so your changes do not affect other organizations.

Archived statuses are hidden from the Key Date status dropdown, but existing key dates keep their saved status. If you archive your only **Completed** system status, the green Complete shortcut on Key Date drawers can disappear; add or keep another terminal status if you still need that shortcut.
