---
sidebar_label: Follow Up Boss
sidebar_position: 4
description: Connect Follow Up Boss to DocJacket, choose what syncs, map stages to deal statuses, push updates back to Follow Up Boss, and show the DocJacket panel inside Follow Up Boss.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/follow-up-boss -->
<!-- Source: docs/integrations/follow-up-boss.md -->

# Follow Up Boss

Connect Follow Up Boss to bring people and deals into DocJacket, send updates from DocJacket back to Follow Up Boss, and show a DocJacket panel on a lead's profile inside Follow Up Boss.

## Where to find it

Open **Settings**, expand **Advanced**, and choose **Follow Up Boss**. You can also open **Settings > Integrations** and use the **Follow Up Boss** card: it starts the connection when there is none, and shows **Manage** once there is one.

Owners and admins see these pages, and so do members who have been given access to advanced settings. Adding a connection or pasting an API key needs an owner or admin. Other members see the settings but cannot change them, unless an owner has switched on **Allow team members to edit Playbooks and settings** under **Settings > Organization**.

The page has five tabs: **Connections**, **Stages**, **Mappings**, **Automations** and **Activity**.

## Add a connection

You need a Follow Up Boss API key. In Follow Up Boss, you find it under **Admin > API**.

1. Go to **Settings > Advanced > Follow Up Boss**.
2. On the **Connections** tab, click **Add Connection**.
3. Paste your **Follow Up Boss API key**.
4. Optional: link the connection to a DocJacket agent. Leave it empty for a shared team account. When you link an agent, you can also pick the default role that agent gets on imported deals: **Buyer Agent**, **Listing Agent** or **Always ask**.
5. Optional: give the connection a **Label**. If you leave it empty, DocJacket fills one in.
6. Click **Add connection**.

A new connection does not pull anything yet. Right after you add it, a **Set up Follow Up Boss sync** window opens, where you choose what to pull (see the next section). Click **Skip — set up later** to come back to it with **Sync settings** on the connection's row.

If Follow Up Boss rejects the key later, the connection shows a disconnected banner and syncing pauses in both directions. Click **Replace API key**, paste a current key and click **Save key**. Your stage mappings, field mappings, automations and sync settings stay as they were.

## Choose what syncs in

In **Sync settings** (or in the setup window right after you connect) there are two switches:

- **Pull contacts from FUB** imports Follow Up Boss people into DocJacket Contacts and skips ones that match an existing email.
- **Pull deals from FUB** creates a DocJacket transaction for each Follow Up Boss deal that sits in a stage you have mapped. See [Turn Follow Up Boss deals into transactions](#turn-follow-up-boss-deals-into-transactions).

Each switch has a **Scope**. **All FUB contacts (whole team)** and **All FUB deals (whole team)** bring in everything the API key can see, which on a team account means every team member's records. Pick **Only** one Follow Up Boss user to limit it to that person's.

On the **Connections** tab, the row also has **Import**, **Sync deals** and **Sync people** buttons. Use them to bring in your existing records the first time or to run a sync on demand.

## Turn Follow Up Boss deals into transactions

Open the **Stages** tab, pick the connection, and click **Sync stages from FUB** to load your Follow Up Boss pipeline stages. Each stage has a menu next to it with the DocJacket statuses.

- Map a Follow Up Boss stage to a DocJacket status. When a deal enters that stage, DocJacket creates a transaction at that status.
- Leave a stage on **Unmapped (silent)** and deals in it do nothing.
- A status marked pre-contract does not create transactions. Map the stage to an under-contract status to import deals from it.

Use **Sync deals** the first time to review and import the deals you already have in those stages.

The **Mappings** tab controls how Follow Up Boss fields translate into DocJacket contact fields during import.

## Send updates back to Follow Up Boss

The **Push to FUB** switch on the connection's row sends changes from DocJacket to the matching Follow Up Boss deal. It updates the key dates DocJacket owns on that deal: closing, mutual acceptance, earnest money, due diligence and possession. If a value is unchanged, nothing is sent.

The **Automations** tab adds rules that act in Follow Up Boss when something happens in DocJacket. Each rule has a trigger and an action.

- **Triggers:** a milestone is completed, a transaction status changes, a transaction closes, a key date changes, or a document is signed.
- **Actions:** post a note in Follow Up Boss, create a task in Follow Up Boss, or move the deal to a stage in Follow Up Boss.

A few rules come with each connection. Switch on the ones you want, or click **New rule** to build your own. If you cleared them, **Restore default rules** brings them back. The **Last Fired** column shows when a rule last ran and whether it succeeded.

## More than one Follow Up Boss account

You can connect more than one. Each connection has its own API key, stages and switches. Each deal in DocJacket holds one of them, or none.

To add another, follow [Add a connection](#add-a-connection). Give each one a **Label** you will recognize, such as the agent's name. You can link each agent to only one connection. Linking an agent does not choose the account for that agent's new deals.

### Which account a deal gets

- **A deal that comes in from Follow Up Boss** gets the connection that brought it in. A later sync leaves that choice alone.
- **A deal you create on the transaction form** gets the one you pick under **FUB Account**, in the **Workflow** section.
- **If you pick none** and only one account is connected, the deal gets that one. With two or more connected, the deal has no account until someone picks it.
- **A deal you duplicate** starts with the original's account already picked. Check it before you save.

### See or change the account on a deal

1. Open the deal and stay on the **Overview** tab.
2. Find the **Integrations** card.
3. Pick an account under **FUB ACCOUNT**, or **— None —**. It saves as soon as you pick.

To see the account for many deals at once, turn on the **FUB Account** column under **Columns** on the transaction list.

Anyone on your team who can edit deals can change it. People with read-only access cannot.

### What changing it does

- When **Push to FUB** is on for a connection, a deal's [key dates](#send-updates-back-to-follow-up-boss) go to the account on the deal. With **— None —**, they are not sent.
- Key dates go only to deals that came from Follow Up Boss. Picking an account on a deal you created yourself does not create a deal in Follow Up Boss.
- Changing the account does not move the deal in Follow Up Boss. On a deal that came from Follow Up Boss, the new account may not have that deal, so keep the one that brought it in unless you know it does.
- If you set a deal that came from Follow Up Boss to **— None —**, a later sync can set an account on it again.
- **Automations** do not follow this choice. They run from the first account you connected, using that account's rules.

## Show DocJacket inside Follow Up Boss

The Embedded App puts a DocJacket panel on a lead's profile in Follow Up Boss. For the person you open, it shows their deal: property address, status, side, contact name, closing date and price, with an **Open in DocJacket** button.

You set it up once for each Follow Up Boss account, after the connection exists. DocJacket is not in Follow Up Boss's app directory, so you add it yourself with the URL below.

1. In DocJacket, open **Settings > Advanced > Follow Up Boss**. On the **Connections** tab, find the **Embedded App** row under your connection. It shows the app URL with a **Copy** button.
2. Click **Copy**.
3. In Follow Up Boss, go to **Admin > Developers > Embedded Apps** and add DocJacket with that URL.
4. Follow Up Boss gives you a secret. Copy it.
5. Back in DocJacket, paste it into **Paste the Embedded App secret** on the same row and click **Save**.

The row then shows **Secret set**. Until you save a secret it shows **No secret yet**. DocJacket stores the secret encrypted and never shows it again. If Follow Up Boss gives you a new one, click **Replace secret** and paste it.

Only owners and admins can save or replace the secret. Other people see a note that it is admin-only.

## Activity

The **Activity** tab is a placeholder for sync history and does not list events. To check what happened, look at the **Last Fired** column on the **Automations** tab, and at the **Connections** tab for a disconnected banner.
