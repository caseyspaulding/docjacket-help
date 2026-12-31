---
sidebar_label: Portal for Agents
sidebar_position: 4
description: DocJacket's agent portal lets buying and listing agents see their transactions, documents, and deadlines in one place.
---

<!-- Canonical: https://help.docjacket.com/docs/client-portal/portal-for-agents -->
<!-- Source: docs/client-portal/portal-for-agents.mdx -->

# Portal for Agents

Agents can receive two related portal experiences: a transaction portal for a specific deal, and an agent hub that lists all active transactions where that agent has access.

## Agent hub

The agent hub opens from an agent-level portal link. It uses your organization branding and shows cards for that agent's active transactions.

Each transaction card can show:

- **Address and status** — The property address and current transaction status
- **Closing date** — The expected closing date when present
- **Role, type, and side** — The agent's transaction role plus deal type/side context
- **Document count** — How many documents are visible through the portal
- **Pending task count** — How many portal-visible tasks remain open. Select it to open **My Tasks** for that deal
- **Next action** — The next visible task due on the transaction, including overdue status
- **Calendar shortcut** — A quick calendar-subscribe action for that transaction
- **View Details** — Opens the transaction-specific branded portal

![Agent portal hub with active transaction cards, calendar shortcuts, document counts, pending task counts, and View Details actions](/img/client-portal/agent-portal-hub.png)

The cards never show the TC fee or commissions; only a deal's own portal does (see [Commissions and the TC fee](#commissions-and-the-tc-fee)). The hub is meant for quick triage. Agents can see which deals are active, how many visible documents and pending tasks are available, then use **Calendar** for the transaction feed or **View Details** to open the full portal for one deal.

## Reading the agent portal in Spanish

When your coordinator offers it, a globe button in the header lists **English** and **Español**. The choice applies to the agent portal and to the deals you open from it on that device. See [Language choice](./setting-up-the-portal.mdx#language-choice).

## The other side's agent

Each of your own agents has one agent portal that covers all their deals with you. The other side's agent isn't on your side, so they don't get that. They get this deal's client view instead, without commissions or fees. That includes the earnest money amount only when the deal's **Show earnest money amount to clients** switch is on (see [Showing the earnest money amount](./setting-up-the-portal.mdx#showing-the-earnest-money-amount)).

Their view shows each contact's email and phone unless you have restricted that contact; see [what applies by default](./setting-up-the-portal.mdx#contact-visibility-and-private-details).

On the deal's **Portal** tab, the **Agent portal** card lists the agents on the deal. For the other side's agent, click **Send this deal's link**. It opens the send window with only that agent ticked. It is the same link **Send portal links** gives them, so you don't need to create anything for them first.

## Cards or a table

Agents can switch the deal list between **Cards** and **Table** with the toggle above the list. The choice is remembered in that browser, so an agent who prefers the table sees it next time.

The table lists one deal per row with these columns:

- **Address** and **Unit**
- **Status**
- **Side** — the deal type and side
- **Details** — property details, when any deal has them
- **Price** — the purchase price, or the list price marked *list* when there's no purchase price yet
- **Contract** — the contract date
- **P&S** — the purchase & sale (P&S) agreement deadline. This column only appears when at least one deal in the list has a P&S date
- **Mortgage Commitment** — the mortgage commitment (financing) deadline. This column only appears when at least one deal in the list has a Mortgage Commitment date
- **Closing** — the closing date

The P&S and Mortgage Commitment dates come from the deal's key dates (the purchase & sale deadline and the financing deadline). If a column you expect is missing, none of the deals in the list has that key date filled in yet.

The bottom row totals the number of deals and their prices. An agent can open any of their own deals by clicking its row.

## My deals and Whole team (team view)

By default an agent's portal lists only the deals they are on. If you want agents to see your team's other deals too — like a shared board — turn on the team view:

1. Go to **Settings > Organization** and scroll to **Client portal**
2. Tick **Agents see the team's deals**
3. Under **Statuses the team list may show**, tick the statuses team deals may appear in
4. Optionally tick **Show price & property details on team deals** (price, property type, beds, baths, sq ft, and monthly HOA/condo fee — only the ones filled in on the deal)
5. Click **Save agent portal filters**

Agents then see a **My deals** / **Whole team** switch on their portal. **Whole team** lists the team's deals in the statuses you ticked, showing the address, unit, status, side, and dates (plus price and details if you allowed them). It never shows contacts, documents, tasks, messages, the TC fee, or commissions, and an agent can't open a deal they aren't on — their own deals are marked **Yours** and are the only ones they can open.

The team view is off until you turn it on, and it applies to every agent portal in your organization. If no statuses are ticked, the team list is empty.

## Status buttons on the agent portal

Status buttons are one-click filters above the agent's deal list — for example **Active**, **Coming Soon**, **On Market**, **Off Market**, **Closed**. Each button shows the deals in the statuses you choose, in whichever list the agent is looking at (**My deals**, or **Whole team** when the team view is on).

To set them up:

1. Go to **Settings > Organization** and scroll to **Client portal**
2. Find **Status buttons on the agent portal**
3. Click **Start from the suggested set** to begin with Active, Closed, Coming Soon, On Market, and Off Market, or click **Add button** to make your own
4. Give each button a label (up to 40 characters) and tick the transaction statuses it should show. Suggested buttons are matched to your statuses with the same name; tick statuses for any button that shows **Pick at least one status**
5. Click **Save agent portal filters**

You can have up to 12 buttons. Use **Remove** to delete one.

On the portal, clicking a button filters the list to deals in those statuses — including closed deals, so a **Closed** button works even though the default view shows active deals. Clicking the same button again clears the filter.

These settings have their own **Save agent portal filters** button, separate from the page's **Save Changes**. Only Owners and Admins can change them.

## My Tasks

The hub has a third view alongside **Active** and **All Deals**. **My Tasks** collects every portal-visible task from every deal the agent is on into one list, grouped by when it is due:

- **Overdue**
- **Today**
- **This week**
- **Later**
- **No due date**

Each row names its property, so an agent working five deals can see everything on their plate in one place instead of opening each portal in turn. Agents can also reach it by selecting the pending count on any transaction card, which opens the list for that deal.

![Agent portal My Tasks list grouped into Overdue, Today, This week, and Later, each row showing its property address, priority, and due date, with a collapsed Completed group at the bottom](/img/client-portal/agent-portal-my-tasks.png)

In this example the agent added **Chase HOA docs from the seller** themselves — their own tasks are marked **Yours** and carry edit and delete controls. Everything else came from the coordinator, so the agent can complete it but not change it.

A task appears here on the same terms it appears anywhere else in the portal: it must be portal-visible (the eye icon on the task), and if you scoped it to specific portal contacts, only those contacts see it. Tasks you assign to the agent also appear here marked **For you**, even when the eye is off. The agent selects **Mark done**, and you confirm it. See [Assign a task to a buyer, seller or agent](../tasks/assign-tasks-to-parties.md). Completed work shows in a collapsed **Completed** group when you have turned on **Show completed tasks in the portal**.

## Letting agents manage tasks

By default, agents read the list and you check things off. You can let agents act on it instead.

Go to **Settings → Organization → Client portal** and turn on **Let agents manage tasks from their portal**. It is off until you turn it on, and it applies to your whole organization.

With it on, an agent can:

- **Check off the tasks you gave them**, and reopen one they ticked by mistake
- **Keep their own to-do list on the deal** — add, edit, and delete tasks they created themselves. A task an agent deletes is deleted for good: its unsent reminders and scheduled emails are cancelled, and it doesn't come back if the deal is later archived and restored. An agent can edit or delete their own tasks only while the deal is active and they are still on it

An agent can never:

- **Edit or delete your tasks.** Your checklist is yours; they can only complete or reopen those items
- **Reopen a task you skipped.** Skipping is a decision you made, and it stays made
- **Expose their own notes to your client.** Tasks an agent adds for themselves never appear on the client portal

### What you see

Tasks an agent adds show up in the deal's **Tasks** tab and on your **Tasks** page, marked **Added by** their name, so outside work never reads as part of your own checklist.

They stay out of your Morning Brief, your calendar, and your overdue counts. An agent's personal reminder is not work you owe, and it will not push your real work out of your morning email.

### Before you turn it on

A portal link is designed to be bookmarked, which also means it can be forwarded. Anyone holding an agent's link can do the things listed above. If a link reaches someone it should not have, revoke it from the contact's portal-link controls — that cuts off access for that agent immediately, reading included.

Agents are limited to 50 of their own tasks per deal.

## Transaction detail portal

From the agent hub, an agent can open a transaction card to see the full branded portal view for that deal: key dates, shared documents, visible tasks, contacts, service providers, print/download actions, and the live calendar subscription.

![Agent portal transaction overview](/img/client-portal/agent-portal-overview.png)

Agent transaction portals can show more deal detail than client portals, including:

- Agent-facing financial fields on the Summary card: loan amount, earnest money, down payment, seller concession, and the deal's commissions and TC fee (see below). Financing type shows on both agent and client portals. The earnest money amount also shows on client links, and to the other side's agent, when the deal's **Show earnest money amount to clients** switch is on; the other fields never do.
- Title and lender details
- Service-provider information that has been exposed to the portal
- A recent activity card when activity is available
- The same print, calendar, and branded one-page PDF tools clients can use

### Documents needed from you

When you set a Documents Needed row's **Needed from** to an agent, the agent's portal shows a **Documents needed from you** card at the top of the overview. It lists each open row's name and due date, and marks a past-due date **Overdue**. A row leaves the card once you receive it or mark it **N/A**. The agent sees nothing else about the row: not your internal note, the side, the category or the date you asked.

The card also shows the deal's email address with a copy button and the line "Email them to this address and they are filed on the deal." The agent portal has no upload button, so the agent sends files as email attachments to that address. See [DocDrop](../documents/docdrop.mdx). The card appears only on a link that identifies that one agent; a general link shows none. To set it up, see [Say who a document is needed from](../documents/audit-mode.mdx#needed-from).

### The agent's photo and brokerage logo

When **Portal branding** is **The deal's agent** (**Settings > Advanced > Client Portal**), the portal header shows the agent's photo, name, phone, email, and the brokerage name and logo. See [Setting Up the Portal](./setting-up-the-portal.mdx).

- **Photo** - the image uploaded for that deal's portal comes first (the **Logo** in the branding panel of the deal's **Portal** tab); if there is none, the photo on the agent's contact page. With neither, the header shows the agent's initials. On the contact page, **Add photo** or **Change photo** sets it, and the page says "A square photo, at least 400 px, shows best."
- **Brokerage logo** - **Upload logo** or **Change logo** under **Agent brokerage logo** on the agent's contact page. The page says "Wide logos work best, at least 400 px across. JPG, PNG, GIF or WebP, under 5 MB."

### Commissions and the TC fee

An agent's portal for a deal shows **Listing Side Commission**, **Buyer Side Commission** and **TC Fee** on the Summary card, along with the loan amount, earnest money, down payment and seller concession. This is how an agent sees the TC fee per file: there is nothing to turn on.

- **TC Fee** is the total of that deal's fee lines on its **Payments** tab, so it is per deal. Your default TC fee is added to every new deal, so it usually shows without any step from you. See [Add a TC fee to a deal](../transactions/adding-a-tc-fee-to-a-deal.mdx).
- Each of the three rows shows only when it has an amount. A deal with no fee lines, or a commission left empty or at $0, shows no row for it.
- Clients never see the commissions or the TC fee. The other side's agent gets the client view, so they never see them either. Turning on **Show earnest money amount to clients** doesn't change this: loan, down payment, concessions and commissions stay hidden.
- There is no setting to hide the TC fee or the commissions from an agent. To keep a fee off one deal's agent portal, the deal needs no fee line.
- To check what an agent sees, open the agent's contact page (on the deal's **Portal** tab, click **Manage** next to the agent), go to the **Agent Portal** tab and click **Open Portal**.

Visible tasks appear in the portal with progress, priority, and due-date context so agents can quickly see what still needs attention.

![Agent portal tasks card](/img/client-portal/agent-portal-tasks-card.png)

## Agent vs. client portal

The main difference is scope and detail. Clients usually open a single transaction overview. Agents may open an agent hub with multiple transaction cards, then drill into a transaction-specific portal.

You still control access through the portal link and visibility settings. Documents and tasks only appear when they are portal-visible, and link status, expiration, revocation, and access tracking are managed from the transaction **Portal** tab or the contact's portal-link controls.
