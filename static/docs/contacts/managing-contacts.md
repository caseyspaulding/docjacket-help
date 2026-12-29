---
sidebar_label: Managing Contacts
sidebar_position: 2
description: Add, edit, import, merge, and organize DocJacket contacts. Manage contact readiness, SMS consent, portal status, and transaction links.
---

<!-- Canonical: https://help.docjacket.com/docs/contacts/managing-contacts -->
<!-- Source: docs/contacts/managing-contacts.mdx -->

# Managing Contacts

![Contacts directory with search, type filters, columns, export, and inline contact rows](/img/contacts/contacts-directory.png)

## Adding a contact

From the **Contacts** page, use the **People** view for individual contacts or the **Organizations** view for company records. Click **New Contact** and enter their details:

- First and last name (a company, trust, or LLC can be added with just its organization name; see below)
- Contact type
- Organization
- Primary email and phone, with type labels
- Additional emails and phone numbers
- License number, website, and social links
- Address
- Birthday and Home Anniversary (people only)
- Tags
- Notes

You can also create contacts while adding someone to a transaction.

Adding the agents you coordinate for? Give them the **Agent** contact type, and see [Add the agents you coordinate for](./add-your-client-agents.mdx).

### Where is Contact Type on the New Contact form?

**Contact Type** is a required dropdown on the **New Contact** form, in the same block as the name fields (it comes after First Name, Last Name, Middle Name, Prefix, Suffix, Nickname and Household Name, next to **Group**). It is a list you pick from, not a box you type into, so you can't type "Agent" or "Lender" into it; open the dropdown and choose the type.

- New contacts start as **Other**. Change it before you click **Create Contact** if the person is an agent, buyer, lender or anything else.
- The built-in types are Buyer, Seller, Agent, Lead, Title Company, Escrow Company, Lender, Attorney, Inspector, Appraiser, Insurance Agent, Surveyor, Contractor and Other. Your own types appear in the same dropdown.
- A type you don't see may be hidden: inactive types are left out of the dropdown. Add, rename, recolor or reactivate types in **Settings > Contacts**, on the **Contact Types** tab. See [Contact Settings](../settings/contact-settings.md).
- To change the type of an existing contact, open the contact and edit it, or change **Type** right in the Contacts grid.

A contact needs a first name, a last name, **or** an organization name. Any one of them is enough.

### Adding a company, trust, or LLC as a contact

Some parties aren't people: a corporate seller, a trust, an estate, or an LLC. You can add them with just the organization name and leave **First Name** and **Last Name** blank. With no person name, DocJacket saves the contact as an organization and shows it everywhere by its company name.

To add one from a deal:

1. Open the deal and go to the **Contacts** tab.
2. Click **Add Contact**, then **Create New Contact**.
3. Leave **First Name** and **Last Name** blank and type the company name in **Company / Brokerage**, for example "Oak Ridge Holdings LLC".
4. Click **Create**.
5. Pick the role, for example **Seller**.
6. Click **Add Contact**.

The same rule applies on the **New Contact** form on the **Contacts** page (fill in **Organization** and leave the name fields blank) and when you add a recipient from an email on the deal. In a CSV import, a row with a company and no first or last name imports as an organization contact.

If an officer, trustee, or manager signs for the company, add that person as their own contact under **Seller's Representative (POA / Trustee)** (or **Buyer's Representative (POA / Trustee)** on the buy side). See [Contact Roles](./contact-roles.md).

### Using the contact picker

When you add a person to a transaction (or anywhere DocJacket asks you to pick a contact), you use the **contact picker**:

1. **Start typing** a name, email, phone, or company. The picker searches your existing contacts as you type.
2. **Matching contacts appear** in a dropdown, each showing their name, email, and a badge for how many transactions they're already on — so you pick the right person when several are similar.
3. **Click a result to select it.** That's it — the contact is attached, and you set their role on the transaction form.
4. **No match? Create one inline.** If your search finds nobody, a **Create New Contact** button appears; click it to quick-create the contact from what you typed, without leaving the page.

When quick-creating this way, DocJacket checks for likely duplicates by name, email, or phone before creating the new record. If a match exists, you can use the existing contact instead of creating another row.

## Searching and filtering

- **Search** by name, email, phone, or company
- **Filter by type** — Narrow to agents, attorneys, lenders, clients, or any custom contact type
- **Active only** — Hide inactive contacts from the main list
- **Advanced filters** — Filter by transaction usage, license status, and person/organization kind
- **Saved views** — Save reusable contact grid configurations
- **Columns** — Show, hide, reorder, resize, and reset table columns, including a **Title** column for each contact's role (like Escrow Officer or Title Officer)
- **Sort by Address** — Click the **Address** column header to sort contacts by area (city, then street), so contacts in the same area group together — handy for tagging a batch of nearby contacts at once

The Contacts grid also supports inline editing for common fields such as name, email, phone, company, license, notes, type, tags, and active status.

The column menu lets you show, hide, reorder, resize, and reset columns. Saved views preserve reusable grid layouts for repeat workflows.

## Review contacts added through a form link {#unverified-contacts}

When someone filling in a public [Online Form](../templates/online-forms.md) adds a contact through a **Contact Picker**, the contact is saved to your contacts straight away and marked **Unverified**. Other people with the link are not shown it in the picker until you verify it. The person who added it keeps their own pick on their submission.

- On **Contacts > People**, choose the **Unverified** view. A count shows while any are waiting, and each one carries an **Unverified** badge.
- Click the **Verify** button on a row to release the contact. This is for owners and admins; other team members can see the badge but not the button.
- Organizations added through a form link are reviewed the same way in the **Organizations** view's **Unverified** tab.

Contacts that already came in through a form link before this review step existed were marked Unverified too.

## Bulk actions

Select contacts from the grid to:

- Export selected contacts
- Delete selected contacts
- Merge two selected contacts

Deleting a contact marks it inactive. You can view inactive contacts by turning off **Active only**.

Merging is available when exactly two contacts are selected. Choose the contact to keep, review both records, and confirm. DocJacket moves related transaction links from the duplicate into the kept contact and removes duplicate relationships where the same transaction role already exists.

## Importing contacts

Click **Import** from the Contacts page to upload a CSV, map columns to contact fields, preview the import, choose duplicate handling, and run the import.

The CSV importer includes a downloadable template, drag-and-drop upload, a 5 MB file limit, column mapping, recent import history, duplicate preview, import tags, and cancellation while an import is running.

### Importing from Google Contacts

DocJacket does not connect to Google Contacts. To bring in your Google contacts, export them and import the file:

1. In Google Contacts, select your contacts.
2. Choose **More actions › Export**, pick **Google CSV**, and export.
3. In DocJacket, go to **Contacts › Import** and upload that file.

Email, phone, company, job title, address and website columns are mapped for you. Your Google labels become tags on each contact; Google's own labels (such as My Contacts and Starred) are left out.

## Exporting contacts

Click **Export** to download the current contact list as a CSV file. If contacts are selected, use **Export** in the selection bar to export only those rows.

## Contact detail page

Open a contact to manage their full profile. From the detail page you can:

- Change the profile photo
- Edit name, organization, type, tags, emails, phones, address, website, social links, license number, and notes inline
- Use **Get directions** to open the contact's address in Google Maps, or **Copy map link** to grab a clickable map link you can paste into an email — useful for directions to closing, an earnest-money drop-off, or an alternate closing location
- Add, change, or clear **Birthday** and **Home Anniversary** under **Overview › Details** (people only). On a computer, an empty field stays blank until you point at it, then shows **Add birthday**. Upcoming dates appear on **Contacts > Follow-ups**.
- Mark primary email and phone rows
- Record SMS consent for each phone number
- Review related transactions, offers, and activity
- Manage agent portal status for agent-style contacts
- Review offers tied to that contact from the Buyer Offers pipeline
- Open the agent portal tab to create, copy, open, resend, or revoke an agent portal link
- Review portal activity and text message history for that contact

Most common edits happen directly on the detail page. Click a field, or its title, to change it. Use **Edit all fields** when you need the fuller form for fields that still live there.

## Change a phone number on a deal {#phone-on-a-deal}

When you change someone's phone number on a deal's **Edit** form and it is still the same person, the number also changes on their contact and on their other deals. This covers buyers, sellers, agents, the lender and title contacts. A representative's number, or a third buyer's or seller's, also changes on their contact. After you save, a **Contact phone** notice says what changed.

The deal form also asks before you leave with an unsaved change to the Buyer's or Seller's Representative, or on a new deal where you have only ticked **Pre-open file**.

Sometimes **Save** keeps you on **Edit Deal**. If part of that save fails, such as the representative, extra buyers or sellers, custom fields or the Follow Up Boss link, DocJacket asks before you leave the page. Press **Save** again to send that part.

- **Texting consent.** If they had agreed to texts at the old number, that consent is turned off, and the notice says so.
- **An earlier number.** If their contact's main number was one the deal never showed, it is kept as a second number.
- **This deal only.** The contact stays as it is if you also name a different person in the same save, clear the phone box, or are changing a company or trust party. It also stays if the number isn't complete, if you typed two different numbers for one person, or if you are a team leader who can view the contact but not change it. A change on the **Listing** tab changes the deal only.

## SMS consent and readiness

Phone numbers can be marked with SMS consent from the contact detail page. Consent is tracked per phone number, not just per contact, so a contact with multiple phone rows can have one consented mobile number and one non-consented office number.

Use the primary-phone star to control which number DocJacket treats as the default contact number. Use the SMS consent icon to record or remove consent before relying on SMS reminders, portal-link texts, or direct SMS workflows.

SMS sends still require a usable phone number, organization SMS access, and the sending safeguards described in **Settings > SMS**.
