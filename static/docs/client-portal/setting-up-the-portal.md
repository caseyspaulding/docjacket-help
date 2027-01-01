---
sidebar_label: Setting Up the Portal
sidebar_position: 2
description: Customize the DocJacket client portal to match your brand — logo, colors, welcome message, and contact info.
---

<!-- Canonical: https://help.docjacket.com/docs/client-portal/setting-up-the-portal -->
<!-- Source: docs/client-portal/setting-up-the-portal.mdx -->

# Setting Up the Portal

Before sharing portal links with clients and agents, use the transaction **Portal** tab to check the visitor experience, manage links, and customize the look and feel for that transaction.

## Portal tab workspace

Open a transaction and go to **Portal**. The page is split into a management area and a live preview:

- **Stats** — Active links, total visits, unique visitors, and document downloads for that transaction. Active links and total visits count every link in the list below, including each person's own link. A shared link that was never sent or opened is not counted.
- **Portal links** — Each person's link shows its status, when it was sent, and visits. **Send portal links** at the top sends the portal to selected contacts or email addresses you type in.
- **Branding** — Override the portal logo, colors, and banner text for this transaction.
- **Portal sections** — Choose which cards show on this deal's portal. Below them is the **Show earnest money amount to clients** switch (see [Showing the earnest money amount](#showing-the-earnest-money-amount)).
- **Recent activity** — Review recent visitor activity when tracking data is available.
- **Preview** — Select a link and view the portal in mobile or desktop mode before sending it.

![Transaction Portal tab with active-link and visit stats, the Contact privacy card, this deal's portal links with Send portal links, branding, and the live preview](/img/client-portal/transaction-portal-tab.png)

## Branding

The branding panel uses your organization defaults unless you set a transaction-specific override:

- **Logo** — Upload the logo that appears in the portal header. Supported image types are JPG, PNG, GIF, and WebP, up to 5 MB.
- **Primary color** — Used for the portal's banner bar and highlights.
- **Accent color** — Used with the primary color in the hero area and banner styling.
- **Banner text** — Adds a short colored message bar above the portal header.
- **Reset** — Remove transaction overrides and return to organization defaults.

### What the colors change

- **Primary color** sets the banner bar, the first color of the hero header, and highlights such as the progress bar, the current key date, party role labels and document icons. Most buttons and links on the portal do not change color.
- **Accent color** is the second color in the hero header gradient.

The white cards and light grey page background do not change with either color. There is no setting for the background color.

## Default status note

When **Show a default status note on every client portal** is on, the note appears at the top of the client portal on every deal that doesn't have its own note. To change the note yourself, go to **Settings › Organization**, **Client portal**. If you ask Sofia to change it, her card shows the whole new note before you approve it.

## Who shows as the agent or Transaction Coordinator

Coordinators often ask "why am I showing up as the agent on the portal?" or "how do I show as Transaction Coordinator?" The title next to a team member on the portal's **Agents** card is set by the portal's branding settings and by who the deal's agent is. It is not set by the contact roles on the **Contacts** tab. (Adding yourself to a deal with the **Transaction Coordinator** contact role is covered in [Contact Roles](../contacts/contact-roles.md#show-yourself-as-the-tc-on-a-deal).)

To make the portal list you as **Transaction Coordinator**:

1. Go to **Settings > Advanced > Client Portal** and, under **Portal branding**, choose **My company**. The other choice, **The deal's agent**, presents the whole portal as the deal-side agent and shows no team member at all, so the coordinator appears nowhere.
2. On the same page, under **Display**, turn on **Team Member Card** ("Show a team member's photo and contact card in the portal's Agents section") and keep **Assigned Users** on. **Team Member Card** is hidden while **The deal's agent** is selected.
3. Open the deal, go to the **Portal** tab, find the **Branded agent** card, and pick yourself under **My team**. Left on **Default**, the card shows the team member assigned to the deal.

The card's title follows these rules:

- **Transaction Coordinator** — the team member is not one of the deal's agents.
- **Buyer's Agent** or **Listing Agent** — the team member is that agent. DocJacket compares the team member's email with the email on the deal's Buying Agent or Listing Agent contact, and compares names when either email is missing.
- **Buyer's Agent**, **Listing Agent**, or **Agent** (your side of the deal, or just "Agent" when the side isn't set) — the deal has no agent contact on your side yet. Add the real agent on the **Contacts** tab with the **Buying Agent** or **Listing Agent** role and the title changes to **Transaction Coordinator**.

If you still see yourself as the agent, check three things: **Portal branding** is **My company**, your sign-in email isn't the email on the deal's Buying Agent or Listing Agent contact, and the deal's agent contact is filled in. The **Portal** tab preview shows the result for a given link.

## Language choice

You can let clients and agents read their portal in another language. Spanish is available today.

1. Go to **Settings > Advanced > Client Portal**.
2. Under **Language choice**, turn on **Let clients and agents read their portal in another language.** **Español** is ticked with it.

Every client portal and agent portal of your organization then shows a language menu in its header. The choice is off until you turn it on, and only someone who can change your organization's settings can change it. To stop offering Spanish, turn the switch off or untick **Español**; the portals show English again the next time they are opened.

The translation is automatic. Some text may stay in English for a few seconds, or until the next visit. Prices, addresses, names, phone numbers and email addresses stay as written, and the portal says the English text is the official one. PDFs, emails and calendar feeds stay in English. Translation counts toward your organization's AI usage.

## Live preview

The preview panel shows the selected portal link in an embedded mobile or desktop frame. Use it to confirm what that exact recipient will see before you send the link.

You can also refresh the preview or open the portal in a new browser tab. If no link exists yet, create a portal link first so DocJacket has a recipient-specific portal view to preview.

## What's shown on the portal

The public portal is primarily a branded overview page. Depending on the portal type, shared data, and visibility settings, it can show:

- Transaction address, status, and portal type badge
- Key dates and deadlines, with an optional [progress track](./portal-progress-track.md) at the top
- Portal-visible documents grouped by category
- Portal-visible tasks with completion progress
- Buyers, sellers, agents, title, lender, and service providers
- Property reference fields such as escrow number, MLS number, or APN
- Calendar subscription, print, and one-page PDF actions
- A property switcher when the same contact has access to multiple active transactions

You control visibility at the document and task level, so sensitive items stay private unless you specifically share them. Document visibility can also be restricted to selected portal contacts and can allow or withhold portal download controls. Agent portals may also show agent-facing financial details and recent activity that client portals do not show.

## Showing the earnest money amount {#showing-the-earnest-money-amount}

By default the earnest money amount stays off client links. To show it on one deal, open the transaction, go to **Portal**, and turn on **Show earnest money amount to clients** in the **Portal sections** card. The card explains it: "Anyone with a client link, and the other side's agent, will see the amount on the portal. Loan, down payment, concessions and commissions stay hidden."

- The switch is per deal and is **off** until you turn it on. It saves when you flip it.
- When it is on, anyone with a client link to that deal sees the amount, and so does the other side's agent. Your own agents' portals show it either way.
- Loan amount, down payment, seller concessions and commissions stay hidden. Your TC fee stays hidden too.
- A deal with no earnest money amount entered shows no earnest money row, even with the switch on.
- **Reset** on the **Portal sections** card puts the four section toggles back to your defaults. It doesn't change this switch.

### Ask Sofia to change it

You can ask Sofia to show or hide the earnest money amount on a deal. She prepares the change and shows you a card that says who will see the amount. Nothing changes until you approve the card, and you can undo the change from the card afterward. The same change is available through the ChatGPT or Claude connector: the `change_portal` tool takes the kind `earnest_money` (see the [tool catalog](../ai-access/tool-catalog.mdx#change_portal)).

## Contact visibility and private details

Open the transaction's **Contacts** tab and expand the contact. Use the eye button to hide that contact entirely from the portal, portal PDF, and newly generated Transaction Summaries. It does not remove the contact from your internal transaction.

To keep the name and role visible while restricting the email and phone, use **Portal contact details**:

- **Everyone with a portal link** shares the details with all viewers. This is what applies by default.
- **Selected portal viewers** shares them only with the deal contacts you select.
- **No portal viewers** keeps the email and phone out of every portal view.

**What applies by default:** a contact you add to a deal is shown on the portal (its eye button is on), and adding a contact does not save a **Portal contact details** choice. Until you choose one, the contact's email and phone go to **Everyone with a portal link**. That includes the other side's agent, who gets this deal's client view. To keep a contact's email and phone from them, open the contact on the **Contacts** tab and pick **Selected portal viewers** or **No portal viewers**, or hide the whole contact with its eye button.

If you choose **Selected portal viewers** and leave everyone unchecked, no portal viewer can see that contact's email or phone—including the listing agent. The contact's name and role remain visible unless you hide the entire contact with its eye button. An empty selection here does **not** mean everyone; task portal visibility uses a different rule.

Your choice saves as soon as you change it. These detail restrictions also apply to the portal PDF. Generic links and legacy links that cannot identify one viewer show restricted contacts' names and roles only. An agent link does not bypass the selection.

**Transaction Summaries are different:** **Selected portal viewers** and **No portal viewers** do not restrict contact details in Transaction Summaries, including newly generated ones. Transaction Summaries use the contact's overall eye-button visibility instead. To omit the contact from a new Transaction Summary, hide the entire contact with its eye button. No setting changes a Transaction Summary or PDF that someone already downloaded.

Check the exact recipient's link in the **Portal** tab preview. Previously downloaded PDFs cannot be recalled; generate a new copy after changing visibility. Contact merges keep the more restrictive visibility and may require you to select the intended viewers again.

## Link management

From a link's detail drawer, you can copy or open the URL, send it by email, review access counts and last access details, check the calendar feed status, extend expiration by 7 days, revoke access, reactivate a revoked or inactive link, or delete a link you no longer need.

Use revocation when access should stop immediately. Use expiration when you want the link to stop working automatically after a set period.
