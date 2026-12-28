---
sidebar_label: Connect Grok
sidebar_position: 6.5
description: Connect Grok to DocJacket as a custom connector, step by step. Covers Grok on the web, the Grok Bot desktop app, and Grok Business or Enterprise teams.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/grok -->
<!-- Source: docs/ai-access/grok.mdx -->

# Connect Grok

Connect Grok to DocJacket as a **custom connector**. Then Grok can look up your deals, deadlines and documents when you ask about them.

You need the DocJacket address:

```
https://mcp.docjacket.com/mcp
```

xAI says connectors are available to all Grok users. On a **Grok Business or Enterprise** team, an admin adds the connector first; see [Grok Business and Enterprise](#business) below. Using the **Grok Bot** app? See [Grok Bot](#grok-bot).

## Quick start (Grok on the web)

1. Go to **grok.com/connectors**.
2. Click **New Connector**, then **Custom**.
3. Enter the DocJacket address as the MCP server URL and continue.
4. Grok opens DocJacket to finish the sign-in. Sign in to DocJacket if asked.
5. On the DocJacket screen, check the access listed and click **Allow**. See [The consent screen](/docs/ai-access/use-from-your-assistant#the-consent-screen).
6. Start a new chat and ask:

   > "Use DocJacket to summarize what needs my attention today."

Grok uses DocJacket on its own when your question is about your deals. You don't need to pick it first.

## Grok Bot (desktop app) {#grok-bot}

Grok Bot is a separate app from Grok on the web. Add DocJacket to it by its address:

1. In the Grok Bot desktop app, open **Connect apps** from the sidebar.
2. At the bottom, choose **Add a custom connector**.
3. For **Name**, enter `DocJacket`. For **Type**, pick **Remote HTTPS**.
4. For **Server URL**, enter `https://mcp.docjacket.com/mcp`. Then choose **Add plugin**.
5. When Grok Bot asks you to **Authenticate** or **Authorize**, continue in your browser. Sign in to DocJacket if asked.
6. Check the access listed and click **Allow**.

DocJacket should now be under **Installed** in **Connect apps**. If it shows **Needs auth** or **Disconnected**, choose **Authenticate**.

:::note Grok Bot shows up as "Cursor"
Grok Bot signs in to DocJacket under the name **Cursor**. You see that name on the DocJacket screen where you click **Allow**, and in DocJacket's list of connected agents.
:::

Things to ask:

- "Use DocJacket to tell me what needs my attention today."
- "Use DocJacket to list my deadlines in the next 14 days."
- "Use DocJacket to add a task to the Main St deal to call the lender tomorrow." Then, when it's done: "Mark that task complete."

### Get a list every Monday and Friday {#grok-bot-routine}

Grok Bot can ask DocJacket the same thing on a schedule. It calls this a **routine**. To get your upcoming closings and missing documents twice a week, send your Bot this message:

> "Every Monday and Friday at 8am, use DocJacket to list my deals closing in the next 7 days, and which deals are missing required documents. Don't change anything in DocJacket."

The Bot creates the routine and posts each list in the same chat. It may run up to 15 minutes before or after the time you asked for.

- **Check it.** Click the Bot's name at the top of the chat. Under **Routines**, open the new one to see when it runs next.
- **Change or stop it.** Use the switch to pause it, **Edit** to change it, or **Delete** to remove it.
- **Missing documents** come from each deal's [Documents Needed](/docs/documents/audit-mode) list. A deal with no list shows nothing missing, so check that your deals have one.
- **On the Free plan**, this can use up your month. Each run makes several AI tool calls, and may add one or more for each deal with missing documents. Two runs a week can go past the 50 calls a month the Free plan includes. See [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

## Making changes

xAI's help pages don't say whether Grok asks you before it makes a change in a connected app, such as moving a task.

For **Grok Bot**, xAI says most actions run on their own, and the Bot shows an approval card when one needs your OK. To be asked every time, add an **Ask first** rule under **Custom rules** in Grok Bot's **Settings**, **General**.

Emails follow DocJacket's own rule either way: [your AI shows you every email first](/docs/ai-access/use-from-your-assistant#emails-are-always-shown-to-you-first).

On DocJacket's Free plan, your organization gets 50 AI tool calls a month, and Grok's calls count. Paid plans have no monthly limit. Details: [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

## Grok Business and Enterprise {#business}

On a Grok Business or Enterprise team, a team admin adds DocJacket once for the team in the xAI console. The admin needs the **Team Read-Write** role.

1. Sign in to **console.x.ai** and select your team.
2. Under **Grok Business**, open **Connectors**.
3. Click **Add Connector**, then **Other**.
4. Enter the DocJacket address and finish the sign-in.

The admin can change or take away the connector later with **Configure** or **Remove**. Each person still signs in to their own DocJacket account and clicks **Allow**.

## Remove DocJacket from Grok

To cut Grok's access, an Owner or Admin can revoke the connection in DocJacket. See [See or remove a connection](/docs/ai-access/use-from-your-assistant#see-or-remove-a-connection). Grok Bot is listed there as **Cursor**. If you also use the Cursor app, it has the same name, so check the **Connected** and **Last used** dates before you revoke one.

## Troubleshooting

**Grok didn't use DocJacket.** Name it in your question, for example "Use DocJacket to …".

## Read more

- [Connect your AI](/docs/ai-access/use-from-your-assistant): which AI to pick and how connecting works
- [Permissions & Scopes](/docs/ai-access/permissions): what read, draft and actions allow
- [How the OAuth flow works](/docs/ai-access/oauth)
