---
sidebar_label: Smart Fields
sidebar_position: 11
description: Manage reusable DocJacket smart fields for document data, templates, and transaction-specific values.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/smart-fields -->
<!-- Source: docs/templates/smart-fields.md -->

# Smart Fields

Smart Fields are reusable data placeholders. They let DocJacket pull transaction information into templates, task emails, document text, reports, and messages without retyping the same values.

Smart fields use double-brace syntax, such as `{{buyer_name}}` or `{{property_address}}`. When a message or template is rendered, DocJacket replaces the placeholder with the matching transaction data.

## What smart fields are for

Use smart fields for repeatable information such as:

- Buyer, seller, agent, and vendor names
- Property address and transaction details
- Closing date, contract date, and other key dates
- Office or brokerage information
- Custom transaction fields your team tracks

## Browsing smart fields

1. Go to **Templates > Smart Fields**
2. Search for the field you need
3. Filter by category if needed
4. Copy the field syntax
5. Paste it into an email template or supported editor

Smart fields are grouped by category:

- Transaction
- Contact
- Agent
- Organization
- Dates
- Financial
- Current User — your own name, email, and phone (for example `{{my_name}}`), handy in signatures and sign-offs
- Custom

Each field card shows the label, syntax, description, and example when available. For the complete list, see the [Full field reference](#full-field-reference) below.

## Which field shows whose name? {#which-name-field}

| You want | Use |
| --- | --- |
| Your own name, or whoever is sending the email (a transaction coordinator signing off, for example) | `{{my_name}}` or `{{agent_name}}`. Both are the sender, even though `agent_name` sounds like the deal's agent |
| The agent on your side of this deal | `{{deal_agent_name}}`: the buyer's agent on a buyer-side deal, the listing agent on a seller-side or listing deal |
| A specific side's agent | `{{buyer_agent_name}}` or `{{listing_agent_name}}` |

For a line like "I'm the coordinator working with ...", use `{{deal_agent_name}}`. On a dual deal, or one with no side set, it is the buyer's agent, or the listing agent if there is no buyer's agent.

## Is there a field for the Effective Date or the deposit dates? {#effective-and-deposit-date-fields}

Yes for these:

- **Effective Date:** `{{effective_date}}`
- **Earnest money (first deposit) due:** `{{deposit_due_date}}`. `{{em_due_date}}` shows the same date.

For an additional deposit, `{{additional_deposit}}` is the **amount**, not the date. For its due date, search the picker for the key date's name under **Milestones** (see [Milestone date fields](#milestone-date-fields)).

## Smart Field Groups

Click **View Groups** to see pre-built field groups. Groups copy several related fields at once as a formatted block.

Use groups when you need a common pattern, such as a transaction summary, contact block, or financial details section. You can copy the whole block, paste it into a template, and then edit the wording around it.

## Using smart fields

Smart fields are most useful when combined with other templates:

- [Email templates](./email-templates.md) can insert transaction values into subject lines and message bodies.
- Task email sends can render smart fields before the message goes out.
- [Transaction Summary templates](./sitrep-templates.md) can include transaction details in reports.
- Required document and form workflows can rely on consistent field names.

In the email template editor, you can insert smart fields from the side panel or open the smart-field picker. The picker has two tabs:

- **Fields** - Insert one smart field
- **Groups** - Insert a pre-built block of related fields

The Email Template builder also shows a quick smart-field panel beside the rich editor. Click a field to insert it at the cursor, or use the launch icon to browse the full smart-field picker.

Smart fields work in email subjects too. For example:

```text
EMD Receipt - {{property_address}}
```

:::tip Reuse before you create
Search the existing library before adding a custom field — most of what you need is already there. And keep governed transaction dates in the [Key Date Library](./task-templates.md) rather than creating duplicate custom date fields, so automation and reporting stay consistent.
:::

## Customizing the Smart Fields panel

The quick smart-field panel in the email template editor can be tailored to how you work — hide the fields you never use and reorder the rest so your go-to fields sit at the top. Your layout is saved to your account, so it follows you to any computer you sign in from.

1. In the email template editor, find the **Smart Fields** panel on the right.
2. Click the **gear icon** at the top of the panel to turn on **Customize** mode.
3. Each field now shows two controls:
   - **The eye** — click it to hide a field. Hidden fields drop out of the panel so the list stays short.
   - **The drag handle** (the dots on the left) — drag a field up or down to reorder it. Reordering happens within each category (Current User, Transaction, Contact, and so on).
4. Click the gear again (now a checkmark) when you're done.

A few things to know:

- **Nothing is ever lost.** Anything you hide is still available under **Browse all fields** (the launch icon next to the gear).
- **It's per person.** Your customized layout applies only to you, not your whole team — so everyone can arrange the panel their own way.
- **Reset anytime.** Click **Reset** in Customize mode to restore the original fields and order.

## Conditional content

Email templates can also use conditional blocks. Conditional content only renders when the condition is true.

Example:

```text
Hi {{buyer_first_name}},

{{ if role == "Buyer" }}
Your earnest money is due {{em_due_date}}.
{{ end }}
```

Supported conditions include:

- `role == "Buyer"`
- `role == "Seller"`
- `role == "Dual"`
- `em_location == "Alt"`
- `agent_has_assistant`

Any smart field can be used in a condition, not just the ones above:

- **Presence:** `{{ if buyer_agent_name }}` ... `{{ end }}` renders only when that contact is on the deal (blank values count as false). Use the same check for any role field, for example `listing_agent_email` or `title_company_name`.
- **Custom fields:** use the field's merge code. `{{ if my_custom_field }}` (has a value) or `{{ if my_custom_field == "Option A" }}` (text must match the saved value exactly, including capitalization). Choice fields work the same way; a deal with no value saved counts as blank.
- **Yes/no helpers:** `agent_has_assistant`.
- **Combine and branch:** `&&`, `||`, `!`, `{{ else if ... }}`, and `{{ else }}`.

Note: `role` means the deal side (Buyer, Seller, or Dual), not a contact's role on the deal. To vary text by who is on the deal, test the contact field's presence.

Use lowercase `if` and `end`, use `==` for comparisons, and keep comparison values in double quotes.

## Validation and unresolved fields

DocJacket validates smart fields in templates. If a placeholder does not match a known field, the editor can warn you before saving or sending.

There are two different issues:

- **Missing value** - The smart field is valid, but the transaction does not have that data filled in yet.
- **Unrecognized placeholder** - The placeholder does not match a known smart field, usually because of a typo or removed field.

An unrecognized placeholder does not block sending. In Review & send it is left out of the email and flagged, and **Use …** can fill in the field DocJacket thinks you meant, for that email only. To fix it for next time, correct the template; see [A merge field isn't recognized](../tasks/email-automation.mdx#a-merge-field-isnt-recognized). Fix missing values by updating the transaction data.

## Buyer's Representative is not the buyer's agent

The **Buyer's Representative (POA / Trustee)** and **Seller's Representative (POA / Trustee)** smart fields are **not** the agent. They fill in someone acting for the buyer or seller themselves: a power of attorney (attorney-in-fact), trustee, executor, guardian, or an officer signing for a company.

If you want the buyer's agent, the listing agent, or the other side's agent, use the agent fields instead:

| You want | Use |
| --- | --- |
| Buyer's agent | `{{buyer_agent_name}}`, `{{buyer_agent_email}}`, `{{buyer_agent_phone}}`, `{{buyer_agent_brokerage}}` |
| Listing agent (seller's agent) | `{{listing_agent_name}}`, `{{listing_agent_email}}`, `{{listing_agent_phone}}`, `{{listing_agent_brokerage}}` |
| Someone acting for the buyer (POA / trustee) | `{{buyers_representative_name}}`, `{{buyers_representative_email}}`, `{{buyers_representative_phone}}` |
| Someone acting for the seller (POA / trustee) | `{{sellers_representative_name}}`, `{{sellers_representative_email}}`, `{{sellers_representative_phone}}` |

**Buyer's representative smart field blank, or it doesn't appear in Preview?** That usually means you placed the representative field in an email meant for the buyer's agent. Most deals have no Buyer's Representative contact, so the field stays empty. Swap it for `{{buyer_agent_name}}` (or the matching `buyer_agent_` field) and Preview will show the agent.

## Full field reference

This is the complete built-in smart-field library. Your organization can also add its own [custom smart fields](#custom-smart-fields), and some fields only populate for specific workflows (for example, leasing or state-specific dates). Insert fields from the smart-field picker so the syntax is always correct.

:::tip Map link fields
Fields ending in **Map Link** — such as `{{title_company_map_link}}`, `{{closing_location_map_link}}`, and `{{alt_em_location_map_link}}` — render as a **clickable Google Maps link** in the sent email. They're handy for directions to closing, an earnest-money drop-off, or an alternate closing location.

A map link builds from the **address on file** (street, city, state, ZIP) for that party or location — so make sure the address is filled into the address fields, not just pasted into notes, and the link generates itself.
:::

### Transaction

| Field | Token |
| --- | --- |
| Property Address (street) | `{{property_address}}` |
| Property Full Address | `{{property_full_address}}` |
| Property City | `{{property_city}}` |
| Property State | `{{property_state}}` |
| Property ZIP | `{{property_zip}}` |
| MLS Number | `{{mls_number}}` |
| Transaction Type | `{{transaction_type}}` |
| Transaction Status | `{{transaction_status}}` |
| Client Portal Link | `{{portal_link}}` (for the agent, use Deal Agent Portal Link under Agents) |
| Open in DocJacket (transaction link) | `{{transaction_link}}` |
| Closing Location | `{{closing_location}}` |
| Closing Location Map Link | `{{closing_location_map_link}}` |
| Alt. Earnest Money Location | `{{alt_em_location}}` |
| Alt. Earnest Money Map Link | `{{alt_em_location_map_link}}` |
| Closing Time | `{{closing_time}}` |
| Role | `{{role}}` |
| Earnest Money Location | `{{em_location}}` |
| Alt EM Holder | `{{em_alt_title_company}}` |
| Utility Providers | `{{utility_providers}}` |

**Utility Providers** (`{{utility_providers}}`) prints the deal's Utility Providers card: one line per provider, with the provider's name, phone, and account number, for example `Electric: APS, (602) 371-7171`. If the card is empty, the field prints nothing. To fill the card, see [Tracking utility providers](../transactions/transaction-overview.mdx#tracking-utility-providers).

### Contacts

| Field | Token |
| --- | --- |
| Buyer Name | `{{buyer_name}}` |
| Buyer Email | `{{buyer_email}}` |
| Buyer Phone | `{{buyer_phone}}` |
| Seller Name | `{{seller_name}}` |
| Seller Email | `{{seller_email}}` |
| Seller Phone | `{{seller_phone}}` |
| Buyer First Name | `{{buyer_first_name}}` |
| Seller First Name | `{{seller_first_name}}` |
| All First Names (current side) | `{{first_names}}` |
| All Full Names (current side) | `{{full_names}}` |
| Title Company | `{{title_company}}` |
| Title Officer | `{{title_officer}}` |
| Title Company Address | `{{title_company_address}}` |
| Title Company Map Link | `{{title_company_map_link}}` |
| Title Company Phone | `{{title_company_phone}}` |
| Title Company Email | `{{title_company_email}}` |
| Seller Title Company | `{{seller_title_company}}` |
| Seller Title Officer | `{{seller_title_company_contact}}` |
| Seller Title Company Phone | `{{seller_title_company_phone}}` |
| Seller Title Company Email | `{{seller_title_company_email}}` |
| Seller Title Company Address | `{{seller_title_company_address}}` |
| Seller Title Company Map Link | `{{seller_title_company_map_link}}` |
| Lender Name | `{{lender_name}}` (`{{lender_company}}` works too) |
| Loan Officer | `{{loan_officer}}` |
| Lender Phone | `{{lender_phone}}` |
| Lender Email | `{{lender_email}}` |
| Buyer's Attorney Name | `{{buyers_attorney_name}}` |
| Buyer's Attorney Email | `{{buyers_attorney_email}}` |
| Buyer's Attorney Phone | `{{buyers_attorney_phone}}` |
| Buyer's Attorney Firm | `{{buyers_attorney_company}}` |
| Seller's Attorney Name | `{{sellers_attorney_name}}` |
| Seller's Attorney Email | `{{sellers_attorney_email}}` |
| Seller's Attorney Phone | `{{sellers_attorney_phone}}` |
| Seller's Attorney Firm | `{{sellers_attorney_company}}` |
| Buyer's Representative (POA / Trustee) Name | `{{buyers_representative_name}}` |
| Buyer's Representative (POA / Trustee) Email | `{{buyers_representative_email}}` |
| Buyer's Representative (POA / Trustee) Phone | `{{buyers_representative_phone}}` |
| Seller's Representative (POA / Trustee) Name | `{{sellers_representative_name}}` |
| Seller's Representative (POA / Trustee) Email | `{{sellers_representative_email}}` |
| Seller's Representative (POA / Trustee) Phone | `{{sellers_representative_phone}}` |
| Home Inspector Name | `{{home_inspector_name}}` |
| Home Inspector Email | `{{home_inspector_email}}` |
| Home Inspector Phone | `{{home_inspector_phone}}` |
| Home Inspector Company | `{{home_inspector_company}}` |
| Opposing TC Name | `{{coop_tc_name}}` |
| Opposing TC Email | `{{coop_tc_email}}` |
| Opposing TC Phone | `{{coop_tc_phone}}` |
| Opposing TC Firm | `{{coop_tc_company}}` |
| Buyer's Paralegal Name | `{{buyer_paralegal_name}}` |
| Buyer's Paralegal Email | `{{buyer_paralegal_email}}` |
| Buyer's Paralegal Phone | `{{buyer_paralegal_phone}}` |
| Buyer's Paralegal Firm | `{{buyer_paralegal_company}}` |
| Seller's Paralegal Name | `{{seller_paralegal_name}}` |
| Seller's Paralegal Email | `{{seller_paralegal_email}}` |
| Seller's Paralegal Phone | `{{seller_paralegal_phone}}` |
| Seller's Paralegal Firm | `{{seller_paralegal_company}}` |
| HOA Contact Name | `{{hoa_contact_name}}` |
| HOA Contact Email | `{{hoa_contact_email}}` |
| HOA Contact Phone | `{{hoa_contact_phone}}` |
| HOA Management Company | `{{hoa_contact_company}}` |
| Landlord Name | `{{landlord_name}}` |
| Landlord Email | `{{landlord_email}}` |
| Landlord Phone | `{{landlord_phone}}` |
| Landlord Company | `{{landlord_company}}` |
| Tenant Name | `{{tenant_name}}` |
| Tenant Email | `{{tenant_email}}` |
| Tenant Phone | `{{tenant_phone}}` |
| Tenant Company | `{{tenant_company}}` |
| Maintenance Contact Name | `{{maintenance_contact_name}}` |
| Maintenance Contact Email | `{{maintenance_contact_email}}` |
| Maintenance Contact Phone | `{{maintenance_contact_phone}}` |
| Maintenance Company | `{{maintenance_contact_company}}` |

### Agents

| Field | Token |
| --- | --- |
| Agent Name (You) | `{{agent_name}}` |
| Agent Email (You) | `{{agent_email}}` |
| Agent Phone (You) | `{{agent_phone}}` |
| Agent License # | `{{agent_license}}` |
| Deal Agent Name | `{{deal_agent_name}}` |
| Deal Agent Email | `{{deal_agent_email}}` |
| Deal Agent Phone | `{{deal_agent_phone}}` |
| Deal Agent Brokerage | `{{deal_agent_brokerage}}` |
| Deal Agent First Name | `{{deal_agent_first_name}}` |
| Deal Agent Portal Link | `{{deal_agent_portal_link}}` |
| Listing Agent Name | `{{listing_agent_name}}` |
| Listing Agent Email | `{{listing_agent_email}}` |
| Listing Agent Phone | `{{listing_agent_phone}}` |
| Listing Agent Brokerage | `{{listing_agent_brokerage}}` |
| Listing Agent Office Address | `{{listing_agent_office_address}}` |
| Buyer Agent Name | `{{buyer_agent_name}}` |
| Buyer Agent Email | `{{buyer_agent_email}}` |
| Buyer Agent Phone | `{{buyer_agent_phone}}` |
| Buyer Agent Brokerage | `{{buyer_agent_brokerage}}` |
| Opposing Agent Name (alias) | `{{co_agent_name}}` |
| Opposing Agent Email (alias) | `{{co_agent_email}}` |
| Opposing Agent Brokerage (alias) | `{{co_agent_brokerage}}` |
| Agent Has Assistant? | `{{agent_has_assistant}}` |
| Agent Assistant Email | `{{agent_assistant_email}}` |
| Opposing Agent Name | `{{opposing_agent_name}}` |
| Opposing Agent Email | `{{opposing_agent_email}}` |
| Opposing Agent Phone | `{{opposing_agent_phone}}` |
| Opposing Agent Brokerage | `{{opposing_agent_brokerage}}` |

### Organization / Brokerage

| Field | Token |
| --- | --- |
| Brokerage Name | `{{brokerage_name}}` |
| Brokerage Address | `{{brokerage_address}}` |
| Brokerage Phone | `{{brokerage_phone}}` |

### Dates

| Field | Token |
| --- | --- |
| Closing Date | `{{closing_date}}` |
| Contract Date | `{{contract_date}}` |
| Inspection Deadline | `{{inspection_deadline}}` |
| Financing Deadline | `{{financing_deadline}}` |
| Appraisal Deadline | `{{appraisal_deadline}}` |
| Deposit Due Date | `{{deposit_due_date}}` |
| Effective Date | `{{effective_date}}` |
| Option Period End | `{{option_period_end}}` |
| P&S Deadline | `{{purchase_sale_deadline}}` |
| Final Walkthrough | `{{final_walkthrough}}` |
| Lease Signed | `{{lease_signed}}` |
| Application Approved | `{{application_approved}}` |
| Possession Date | `{{possession_date}}` |
| Listing Date | `{{listing_date}}` |
| Earnest Money Due | `{{earnest_money_due}}` |
| EM Due Date | `{{em_due_date}}` |

### Financial

| Field | Token |
| --- | --- |
| Financing Type | `{{financing_type}}` |
| Purchase Price | `{{purchase_price}}` |
| Earnest Money | `{{earnest_money}}` |
| Option Fee | `{{option_fee}}` |
| Down Payment | `{{down_payment}}` |
| Loan Amount | `{{loan_amount}}` |
| Commission Rate | `{{commission_rate}}` |
| Buyer Agent Commission Rate | `{{buyer_agent_commission_rate}}` |
| Seller Agent Commission Rate | `{{seller_agent_commission_rate}}` |

### Current User

| Field | Token |
| --- | --- |
| My Name | `{{my_name}}` |
| My Email | `{{my_email}}` |
| My Phone | `{{my_phone}}` |
| My First Name | `{{my_first_name}}` |

### Contact blocks

A contact block drops in one party's contact details as a few labelled lines. Each block has a fixed set of lines (see the table), and only the lines that are filled in on the deal appear, so blocks are safe in reusable templates. Insert them from the smart-field picker.

:::note Does the Title Company block include the address?
Yes. `{{contact_block:title_company}}` shows the company name, title officer, phone, email and address. `{{contact_block:seller_title_company}}` and `{{contact_block:brokerage}}` include the address too. You can't remove a line from a block. To leave the address out, type the individual fields instead, for example `{{title_company}}`, `{{title_officer}}`, `{{title_company_phone}}` and `{{title_company_email}}`.

On some deals the Title Company block's heading reads "Escrow" instead of "Title Company".
:::

A name followed by a slash and a company (for example "name / brokerage") means the company is shown on the same line as the name.

The **Smart Fields** page in the app (Templates › Smart Fields) lists the same lines for every block.

| Block | Token | What it shows |
| --- | --- | --- |
| Assistant Contact Block | `{{contact_block:assistant}}` | email only |
| Brokerage Contact Block | `{{contact_block:brokerage}}` | name, address, phone |
| Buyer Agent Contact Block | `{{contact_block:buyer_agent}}` | name / brokerage, phone, email |
| Buyer Contact Block | `{{contact_block:buyer}}` | name, phone, email |
| Buyer's Attorney Block | `{{contact_block:buyers_attorney}}` | name / company, phone, email |
| Buyer's Paralegal Block | `{{contact_block:buyer_paralegal}}` | name / company, phone, email |
| Co-Buyer Contact Block | `{{contact_block:buyer2}}` | name, phone, email (renders nothing when there is no co-buyer) |
| Co-Seller Contact Block | `{{contact_block:seller2}}` | name, phone, email (renders nothing when there is no co-seller) |
| Deal Agent Contact Block | `{{contact_block:deal_agent}}` | name / brokerage, phone, email |
| Escrow Assistant Block | `{{contact_block:escrow_assistant}}` | name, phone, email |
| Escrow Officer Block | `{{contact_block:escrow_officer}}` | name, phone, email |
| HOA Contact Block | `{{contact_block:hoa_contact}}` | name / company, phone, email |
| Home Inspector Block | `{{contact_block:home_inspector}}` | name / company, phone, email |
| Landlord Block | `{{contact_block:landlord}}` | name / company, phone, email |
| Lender Contact Block | `{{contact_block:lender}}` | lender name, loan officer, phone, email |
| Listing Agent Contact Block | `{{contact_block:listing_agent}}` | name / brokerage, phone, email |
| Loan Officer Block | `{{contact_block:loan_officer}}` | name, phone, email |
| Loan Processor Block | `{{contact_block:loan_processor}}` | name, phone, email |
| Maintenance Contact Block | `{{contact_block:maintenance_contact}}` | name / company, phone, email |
| Opposing Agent Contact Block | `{{contact_block:co_agent}}` | name / brokerage, phone, email |
| Opposing TC Block | `{{contact_block:coop_tc}}` | name / company, phone, email |
| Seller Contact Block | `{{contact_block:seller}}` | name, phone, email |
| Seller's Attorney Block | `{{contact_block:sellers_attorney}}` | name / company, phone, email |
| Seller's Paralegal Block | `{{contact_block:seller_paralegal}}` | name / company, phone, email |
| Seller Title Company Contact Block | `{{contact_block:seller_title_company}}` | company name, title officer, phone, email, **address** (split closings, for example Tennessee; renders nothing when there is no seller title company) |
| Tenant Block | `{{contact_block:tenant}}` | name, phone, email |
| Title Company Contact Block | `{{contact_block:title_company}}` | company name, title officer, phone, email, **address** |
| Title Processor Block | `{{contact_block:title_processor}}` | name, phone, email |
| Your Agent Contact Block | `{{contact_block:agent}}` | name, phone, email, license # |

## Custom smart fields

Beyond the built-in library, your organization can define its own smart fields for data that is unique to how your team works — anything from an annual cap amount to a photo-appointment date.

### Creating a custom field

1. Go to **Settings > Custom Fields**
2. Open the **Smart Fields** tab
3. Click **Add Custom Field**
4. Enter a **field name** (what your team sees) and a **merge code** (the token used in templates)
5. Save

The merge code becomes the token. A field with the merge code `annual_cap_amount` is inserted into templates as `{{annual_cap_amount}}`.

A few rules to know:

- Merge codes use **lowercase letters, numbers, and underscores only**, and must start with a letter.
- Each merge code must be unique in your organization, and it can't reuse a built-in field name.
- The field name can be changed later, but the **merge code cannot** — templates reference it, so it's locked once created.
- Custom fields are **organization-wide**: everyone on your team can use them.

Custom fields show up under the **Custom** category in the smart-field picker, right alongside the built-in fields.

:::note Pick the merge code carefully
You can rename the field label anytime, but the **merge code is permanent** — every template that references `{{your_code}}` depends on it. Choose a clear, lasting name when you create the field.
:::

### Filling in the value

A custom field starts out empty. There are two ways to give it a value on a transaction:

- **Enter it manually** in the transaction's custom-fields area.
- **Let extraction fill it in** — when you create the field, use **Add Extractable Field** so DocJacket's document extraction can pull the value from uploaded documents automatically.

### Milestone date fields

Custom key dates surface as smart fields automatically. Any active key date that has a slug appears under the **Milestones** category in the picker, with a token that matches its slug — for example a "Photo Appointment" key date can render as `{{photo_appointment_date}}` and resolve to that transaction's date. Manage these in the [Key Date Library](./task-templates.md).

## Tips

- Reuse existing fields before creating a new one.
- Give custom fields clear names that match how your team talks about the data.
- Keep governed transaction dates in the [Key Date Library](./task-templates.md) instead of creating duplicate custom date fields.
- Use groups for longer templates so you do not miss related fields.
- Preview or test-send templates that use conditions before relying on them in automation.
