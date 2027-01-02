---
sidebar_label: Contact Roles
sidebar_position: 3
description: DocJacket contact roles — buyer, seller, agents, title, lending, and service providers — and how they organize transaction contacts, expected slots, portal links, templates, and communication.
---

<!-- Canonical: https://help.docjacket.com/docs/contacts/contact-roles -->
<!-- Source: docs/contacts/contact-roles.md -->

# Contact Roles

When you add a contact to a transaction, you assign a role that describes their part in that deal. The same contact can have different roles on different transactions.

![Transaction Contacts tab grouped by role category with primary role labels and contact actions](/img/contacts/transaction-contacts-tab.png)

## Role categories

Transaction contacts are grouped by role category on the transaction **Contacts** tab.

**Primary (Clients)**
- Buyer, Seller
- Buyer's Representative (POA / Trustee), Seller's Representative (POA / Trustee) — someone acting for the buyer or seller under a power of attorney, or as trustee, executor, or guardian. This is **not** the buyer's agent or listing agent; add agents under Buying Agent or Listing Agent. See [Buyer's Representative is not the buyer's agent](../templates/smart-fields.md#buyers-representative-is-not-the-buyers-agent).
- When the buyer or seller is a company, trust, or LLC, add the company itself as the Buyer or Seller (an organization name alone is enough; see [Adding a company, trust, or LLC as a contact](./managing-contacts.mdx#adding-a-company-trust-or-llc-as-a-contact)). Add the officer, trustee, or manager who signs for it under Buyer's Representative (POA / Trustee) or Seller's Representative (POA / Trustee).

**Professional (Agents)**
- Listing Agent, Buying Agent, cooperating agent roles
- Transaction Coordinator, and Coop TC (the co-op transaction coordinator on the other side)

**Legal & Title**
- Title Company, Closing Attorney, Closing Paralegal, Escrow Officer

**Lending**
- Lender, Loan Officer

If someone is already on the deal as **Lender**, saving the deal doesn't add them again as **Loan Officer**. If you type them in place of a different loan officer, they're listed in both roles.

**Service Providers**
- Home Inspector, Appraiser, Surveyor, Insurance Rep

**Other**
- Property Manager, HOA Contact, and custom roles

## Show yourself as the TC on a deal

**Transaction Coordinator** and **Coop TC** are built-in roles, so you don't need to create them.

1. Open the deal and click the **Contacts** tab.
2. Click **Add Contact** in the top-right corner. In the **Add Contact** drawer, pick yourself (or your coordinator) in the **Contact** field. If you aren't in your contacts yet, click **Create New Contact** first.
3. Open the **Role** list, look under the **Transaction** group, and choose **Transaction Coordinator**.
4. Click **Add Contact** to save.
5. Use **Coop TC** (shown as "Coop TC (other side's TC)") for the other side's coordinator.

A deal can hold two Transaction Coordinator contacts.

This **Transaction Coordinator** role is a deal role. It is separate from the **Transaction Coordinator** team role you give a teammate in **Settings > Team Members**, which controls what they can do in DocJacket.

:::note Showing up as the agent on the client portal?
Adding yourself as a Transaction Coordinator contact puts you on the deal's contact list and in emails addressed to that role. It does not change the title on the client portal's **Agents** card. That title comes from the portal's branding and Team Member Card settings. See [Who shows as the agent or Transaction Coordinator](../client-portal/setting-up-the-portal.mdx#who-shows-as-the-agent-or-transaction-coordinator).
:::

To label a buyer-side or listing-side coordinator separately, add custom roles in **Settings > Transactions > Roles** (the page is titled **Transaction Roles**). For the coordinator on your side, pick the matching **Party group** (**Buyer side** or **Listing side**); see [What the Party group does](#party-group). The built-in roles are marked **System** and can't be edited, so their party group stays as it is.

Your team role (Owner, Admin, and so on) is separate from deal roles and doesn't appear on deals.

## Add the closing attorney's paralegal

**Closing Paralegal** is a built-in role for the paralegal at the closing attorney's firm, so you don't need to create it. Add them from the deal's **Contacts** tab with **Add Contact**, and choose **Closing Paralegal** in the **Role** list. A deal can have more than one.

- Email addressed to **Closing Attorney** does not also go to the paralegal. To include them, add **Closing Paralegal** to the email's To, Cc, or Bcc roles.
- If an email is addressed to **Closing Paralegal** and nobody on the deal has that role, it can go to a related role on the deal instead, such as the Closing Attorney.
- If your account already had its own active role named Closing Paralegal before this one was built in, your lists keep showing yours.

For a paralegal who works for the buyer's or seller's attorney, use **Buyer Paralegal** or **Seller Paralegal**.

## Why roles matter

Roles do more than label contacts:

- **Transaction organization** — The Contacts tab groups contacts by role category, such as primary parties, professional services, and service providers.
- **Expected roles** — If a transaction expects certain roles, empty role slots appear until you assign a contact.
- **Communication** — Email compose and templates can target recipients by role.
- **Reports** — Transaction reports can show participants with their role labels.
- **Merge display names** — Each transaction contact can have a merge name for emails, such as "Celia and Bill."
- **Portal links** — Transaction contacts can receive portal links by email or SMS. Portal access is managed per transaction contact.

## Transaction Contacts tab

Open a transaction and go to **Contacts** to manage the contacts for that deal.

### Add a contact to a transaction

To add another contact — for example an escrow, title, or lender contact — to an existing deal:

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmt6h3enb3ow2qm83nre265fs?embed_v=2"
    title="Add a contact to a deal - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

1. Open the transaction and click the **Contacts** tab in the row of tabs across the top.
2. Click the **Add Contact** button in the top-right corner of the tab. (This is the "add another contact" button — it is labeled **Add Contact**.)
3. In the drawer that slides out, search for the person or company. If they are already in your contacts they appear as you type; if not, click **Create New Contact** to add them.
4. Choose their **role** (such as Escrow Officer, Title Company, or Lender) from the party-grouped list.
5. Click **Add Contact** to save them onto the transaction.

You can also add a contact from an empty **expected role** slot by clicking **Assign** on that role card, which opens the same drawer with the role pre-selected.

Search results show the email address each contact record will use - that is how you tell two similar records apart. Once added, the person appears under the **Contacts** pill in the deal's [email composer](../messages/sending-emails.mdx), and role-based template emails include them automatically.

:::tip Don't see the Contacts tab or the Add Contact button?
The **Add Contact** button lives only on the transaction's **Contacts** tab, not on the Overview. If the Contacts tab itself is missing, it has likely been hidden for your view — open the transaction's **Overview**, click **Customize View**, and turn **Contacts** back on. The tab (and the Add Contact button) will reappear.
:::

From this tab you can:

- Fill expected role slots
- Add an existing contact or quick-create a new one
- Filter the contact picker by organization
- Choose a role from party-grouped role lists
- Mark a transaction contact as primary
- Edit the merge display name used in email templates
- Send email or SMS from a contact card when the contact has the needed details
- Create, copy, regenerate, or revoke a portal link for that transaction contact
- Remove the contact from the transaction without deleting the contact from the directory

If a contact's saved email isn't an email address, their card on the **Contacts** tab shows a warning icon. Open the card to see the value: it isn't an email address, so emails to this contact will skip it. Click **Open contact** and fix it on the contact.

The same person can appear on multiple transactions with different roles. The transaction role and merge display name live on the transaction relationship, not on the global contact record.

A newer 55-second video shows the same job on today's deal page: add a contact, give them a role, edit their details on the deal, and open their contact page.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/RGNG3KKDTYY?rel=0"
    title="Add and manage contacts on a deal - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### Marital status and signing method

Buyers and sellers on a deal have a **Marital status** menu and a **Signing method** menu.

**Who has them.** Anyone in the **Buyer**, **Seller**, **Tenant** or **Landlord** role. Some older workspaces also have the menus on their own Buyer 2 and Spouse roles. Buyer's and Seller's Representatives (POA / Trustee), agents, lenders, title and roles you create do not have them.

**Where they are.** On the **Contacts** tab, open the person's card. For the buyers and sellers shown in **Client Information**, the menus are also there, on the **Overview** tab. The choice saves as soon as you pick it. A dash means that nothing is chosen. When you add someone who already has a choice on another of your deals, DocJacket fills in the latest one, and you can change it on this deal. Someone with view-only access can read them and not change them.

**Marital status choices:**

- Single
- Married
- Married to co-party on this deal
- Divorced
- Widowed
- Legally separated
- Domestic partnership / civil union
- Not applicable (entity or trust)

**Signing method choices (options):**

- In person at title/escrow
- Mobile notary
- Remote online notary (RON)
- Mail-away
- Power of attorney
- Hybrid (e-sign + wet-ink notary)
- E-sign only (no notary)

**In emails.** The merge fields `{{buyer_marital_status}}` and `{{buyer_signing_method}}` print the choice word for word. For the second buyer and the sellers, use `buyer2_`, `seller_` or `seller2_` in place of `buyer_`, for example `{{seller_signing_method}}`. No client portal, Transaction Summary or report shows these values.

#### Can I add or change a choice?

No. You can't add a signing method or marital status option, or rename or remove one. The lists are the same in every workspace, so that title companies read the same words.

## Removing someone from a transaction, and putting them back

To take a person off a transaction, expand their card on the **Contacts** tab and click the trash icon. DocJacket asks you to confirm, then:

- They stop getting that transaction's emails and texts.
- Their own portal link for that transaction stops working. This includes a link you made for them under **More link options** on the **Portal** tab.
- Their contact record stays in your directory, and nothing is deleted.

The deal's **shared portal link** is a different link: it keeps working for anyone who has it. The Remove window says so when that link has been given out, and offers **Turn off the shared link too**. This includes a link that Sofia, a connected assistant or the API got, either when you asked for the deal's portal link or as part of the deal's details or a filled-in email, even if nobody has opened it yet. Emailing the link from DocJacket also counts as giving it out, whether you wrote the email, it was sent automatically or Sofia sent it.

### Can I undo removing a contact?

Yes, for 7 days. Right after you remove someone, the confirmation message has an **Undo** link. Pressing it shows the person again at once, even if you have switched tabs. If you miss it, scroll to the bottom of the **Contacts** tab, open **Removed in the last 7 days**, and click **Restore** next to their name. The list shows who removed them and when.

You can also take a buyer, seller or agent off a deal from its **Edit Deal** form: clear their name and save. The message after the save has the same **Undo**, and they are in **Removed in the last 7 days** too. If you type the name into the other side in the same save, for example from Buyer to Seller, they stay on the deal in the new place. Clearing a name in the Transactions list does not take the person off.

When you put someone back:

- They return in the same role, and their own portal link for that transaction works again.
- If another contact in that role was marked Primary in the meantime, they come back as not primary. The message says so.
- If someone else was added to a role that only holds a set number of people, DocJacket tells you the role is full instead of adding one too many. Remove the other person or change their role first.

After 7 days, add the person to the transaction again with **Add Contact**.

If the deal's own boxes name the person you remove, such as **Buyer** or **Listing Agent**, DocJacket clears those too, and the confirmation lists what will change. **Undo** and **Restore** put them back, except where you have changed them since.

### Does clearing the loan officer or title contact on the deal remove them?

Yes, if the company box for that role is empty too. When you empty the box and save, that person comes off the deal, and emails and reminders for that role stop going to them. People you added on the **Contacts** tab, or whose role you changed there, stay.

### Can the assistant remove or move someone for me?

Yes. In **Ask DocJacket**, on the transaction, say who should come off the deal, which role they should hold, or who the primary contact is. The assistant shows a card describing the change. Nothing happens until you click **Approve**. After it is done, the same card has an **Undo** button for 7 days. The assistant will not remove anyone you did not name.

## Custom roles

If the built-in roles do not cover your workflow, create or edit roles in **Settings > Transactions > Roles**. Each role you add needs a name, a category and a party group.

### What the Party group does {#party-group}

The **Party group** of a role decides three things:

- **Private documents.** Whether the role counts as your side for private documents, such as a payoff or W-9. A document is private when its document type is marked **Private to our side**. If it has no type, or is filed under **Other**, DocJacket goes by its name. When you send one to someone who doesn't count as your side, DocJacket shows a notice first, and you can still send it. An automatic email with a private document is held instead.
- **Emails when nobody has the role.** If a role in a group is empty on a deal, its email can go to someone else on the deal with a role in the same group.
- **Where the role is listed** when you pick a role for a contact on a deal.

| Party group | Your side for private documents? | If the role is empty on a deal |
|---|---|---|
| **Buyer side** | When you represent the buyer | Its email can go to someone else in the group, but not to the buyer |
| **Listing side** | When you represent the seller | Its email can go to someone else in the group, but not to the seller |
| **Title** | On every deal | Its email can go to someone else in the group |
| **Lender** | When you represent the buyer | Its email can go to someone else in the group |
| **Inspection**, **Appraisal**, **Services** | No | Its email can go to someone else in the group |
| **Transaction** | On every deal, so don't pick it for the other side's people | Its email can go to someone else in the group |
| **None of these** | No | Its email is not passed to anyone else |

DocJacket looks at every role a person has on the deal. Someone with two roles counts as your side only if both roles do. Your active team members always count as your side.

**Which one should I pick?** Pick the group the person works with. If none fits, pick **None of these**, the last choice in the list. That is fine for most vendors, such as a mover or a cleaner.

**Where can I see a role's group?** On the **Transaction Roles** page, the card of each role you added ends with its **Party group**, or **None**. Built-in roles don't show theirs, because it can't be changed.

**Can I change it later?** Yes. Click the pencil on the role's card, pick another group and click **Save**. Roles you added earlier without a group stay as they are until you change them.

**Settings > Default Contacts** shows a note under a default contact whose role has no party group.

If you ask Sofia to add a role and don't name a group, her card says **Party group: None** and what that means. Nothing is added until you approve it.

## Primary contacts

A transaction contact can also be marked **Primary**. Use this when one buyer, seller, agent, or service contact should be treated as the main contact for that role. Marking one contact Primary un-marks any other primary contact in the same role on that transaction.

### Changing someone's role on a deal

On a contact's card on the **Contacts** tab, use the **Role** dropdown to move them to another role on that deal. If they were the primary contact and the new role already has a primary, the existing primary stays primary and the person you moved comes in as not primary. The confirmation says so, for example "Alex is now Seller, not primary. Seller already had a primary." Mark them **Primary** afterward if you want to switch.

### Replacing a buyer or seller {#replace-buyer-or-seller}

When you replace a buyer or seller on **Edit**, scheduled emails, reminders, task emails and status reports that are still waiting and are typed to the old person's own email address move to the new person's address. An approved task email that moves needs your approval again. A **Person taken off the deal** notice names them.

- With no email for the new person, they stay where they are, and the notice says so.
- Messages that stay, such as one you wrote to send later, are listed so you can check them.
- Nothing moves if someone who stays on the deal uses that address, or if you only correct a name.
- Putting the old person back doesn't move them back.

### Moving someone between buyer and seller

You can move a person between buyer and seller by changing the parties when you edit the deal or on the **Listing** tab, or by approving a card that moves them. What you shared with them by name stays with them: tasks and documents, who may see their email and phone, whether they are hidden from reports and the portal, and portal access you turned off.

The exception is a file private to your side. It is not shared with them on the other side. When you save the deal, DocJacket names that file.

Someone who replaces them on the deal gets none of this.

The deal's **Activity** feed records these changes as **Removed Contact**, **Restored Contact**, and **Changed Contact Role**, each naming the person and role (for a role change, "name: old role → new role").
