---
title: Connect your AI
sidebar_label: Connect your AI
sidebar_position: 2
description: Use the AI you already have with DocJacket. Which AI to pick, how to connect it in three steps, what it can do, the Free plan limit, and how to disconnect.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/use-from-your-assistant -->
<!-- Source: docs/ai-access/use-from-your-assistant.mdx -->

# Connect your AI

Bring the AI you already use. Connect it to DocJacket, and it can see your deals, deadlines and documents. It can answer questions about any deal, and it can do some of the work for you.

You don't have to explain a deal from scratch each time. DocJacket keeps the full history of every deal, so your AI can pick up where you left off.

## Which AI should I use?

Use the one you already pay for. They all connect to the same DocJacket account.

| AI | Plan needed | Can make changes? | Setup |
|---|---|---|---|
| **[Claude](/docs/ai-access/claude)** (web, Claude Desktop, [Cowork](/docs/ai-access/cowork)) | Any Claude plan in chat. Cowork needs a paid plan. On Team or Enterprise, an owner adds the DocJacket connector first. | Yes | Add the DocJacket plugin, sign in |
| **[ChatGPT](/docs/ai-access/codex)** | ChatGPT Business, Enterprise or Edu for a full connection; Pro for read-only | Business, Enterprise and Edu: yes. Pro: no, read only. | Add a custom MCP server in Plugins, sign in |
| **[Codex](/docs/ai-access/codex)** | A ChatGPT plan that includes Codex | Yes | Install the DocJacket plugin, sign in |
| **[Gemini](/docs/ai-access/gemini)** (Gemini app) | No paid plan needed. A personal Google account, 18 or over, in the US. Not yet for work or school accounts. | Yes. Gemini asks you to confirm each change. | Add a custom app in Connected Apps, sign in |
| **[Grok](/docs/ai-access/grok)** | Any Grok plan. On Grok Business or Enterprise, a team admin adds the connector. | Yes | Add a custom connector at grok.com/connectors, sign in |

Not sure? Claude is the simplest to set up today.

## What you can ask it to do

- **Set up a deal from a signed contract.** "Set up the deal from this contract."
- **See what needs attention today.** "What needs my attention today?" The answer covers what's due and what's waiting for your approval in the review queue (emails to review, documents to file, new deals from email), each with a link to the item in DocJacket. Approving happens in DocJacket, not in the chat.
- **Match emails to deals.** "Which of my new emails belong to a deal?" Your AI needs its own email connection for this one.
- **Identify a document.** "What is this document, which deal is it for, and what is still missing?"
- **Draft follow-ups and client updates.** "Draft a note to the buyer's agent about the missing inspection report."
- **Update tasks, key dates and reminders.** "Move the appraisal task to Friday."
- **Run a pre-closing check.** "Check 1234 Main St before closing."
- **Find, add and link contacts.** "Add the title officer to the Main St deal."
- **Build, publish and share an Online Form.** "Build a buyer intake form and make me a link." Your AI must show you a preview and get your yes before it publishes, shares, switches a link off or back on, or deletes; making a draft follows your AI app's own approval step. See [Building, publishing and sharing an Online Form](/docs/ai-features/ask-ai-assistant#online-forms). This needs the **Act on your behalf** access, and the **Forms** box ticked under **Also allow (optional)** so your AI is offered the form-building tools.

What it can do depends on the access you give it. See [The consent screen](#the-consent-screen).

## Connect in 3 steps

Using Claude? You don't need an address. Go to [Connect Claude](#connect-claude).

For other AI apps, you need the DocJacket address:

```
https://mcp.docjacket.com/mcp
```

1. **Add a custom connector.** In your AI's settings, add a custom connector. Give it a name, such as DocJacket, and paste the address above.
2. **Sign in to DocJacket.** Your AI opens a DocJacket sign-in page. Sign in if asked.
3. **Choose access and click Allow.** On the DocJacket screen, pick the access you want and click **Allow**.

That's it. Start a new chat and ask, "What needs my attention today?"

Longer guides: [Connect Claude](/docs/ai-access/claude), [Connect Cowork](/docs/ai-access/cowork), [Connect Codex / ChatGPT](/docs/ai-access/codex), [Connect Gemini](/docs/ai-access/gemini), [Connect Grok](/docs/ai-access/grok).

### Connect Claude

1. In Claude, open **Plugins** in the left sidebar. If you see **Customize** instead, open that, then **Plugins**.
2. Search for **DocJacket**. This link takes you there: [DocJacket in Claude's plugins](https://claude.ai/plugins?q=docjacket).
3. Open **DocJacket** and click **Add**.
4. If Claude doesn't ask you to connect right away, look under **Connectors** on the plugin's page and connect DocJacket there.
5. Sign in to DocJacket if asked. Then choose the access you want and click **Allow**.

On a Claude Team or Enterprise plan, an owner of your Claude organization may need to add the connector before you can connect to it. The plugin also works in Claude Desktop, Cowork and Claude Code. Can't add plugins? See [Other ways to connect](/docs/ai-access/claude#other-ways-to-connect).

### Connect ChatGPT

1. In ChatGPT on the web, open **Plugins**. Click **Add**, then **Add custom MCP server**.
2. Name it **DocJacket**, paste the address above as the **Server URL**, and leave **Authentication** set to **OAuth**.
3. Tick **I understand and want to continue** and click **Create as a plugin**.
4. Sign in to DocJacket, choose the access you want, and click **Allow**.

ChatGPT Business, Enterprise and Edu get a full connection; on Business, only an admin or owner can add it. ChatGPT Pro connects with read access only, so it can't make changes whatever access you choose. If Plugins has no **Add custom MCP server** option, your ChatGPT plan doesn't offer it. Details: [Connect Codex / ChatGPT](/docs/ai-access/codex).

### Connect Gemini

1. On a computer, go to **gemini.google.com**. At the bottom, click **Settings**, then **Connected Apps**.
2. Under **Custom apps**, click **Add a custom app**, paste the address above and click **Next**.
3. Sign in to DocJacket, check the access listed and click **Allow**.
4. In a chat, type **@**, pick **DocJacket**, and ask your question.

Google offers custom apps to people 18 or over in the US who use a personal Google account with **History** on. Work and school Google accounts can't add one yet. Details: [Connect Gemini](/docs/ai-access/gemini).

### Connect Grok

1. Go to **grok.com/connectors**.
2. Click **New Connector**, then **Custom**.
3. Enter the address above as the MCP server URL and continue.
4. Sign in to DocJacket, check the access listed and click **Allow**.

On Grok Business or Enterprise, a team admin adds the connector first in the xAI console. Details: [Connect Grok](/docs/ai-access/grok).

## Not seeing a new tool?

DocJacket adds new tools from time to time. Your AI may not pick them up on its own.

**ChatGPT** keeps the list of DocJacket tools from the day you connected. To get the new ones:

1. In ChatGPT, open **Settings**, then **Plugins**, then **DocJacket**.
2. Scroll to **Manage app**.
3. Press **Refresh tools**.
4. Start a new chat.

**Claude** reads the list again when you start a new chat. {/* VERIFY: Claude picks up new tools in a new chat */} If a new tool still does not appear:

1. Click **Customize** in the left sidebar, then open **Connectors**.
2. Find **DocJacket**, then disconnect it.
3. Connect it again.

## The consent screen

After you sign in, DocJacket shows a screen titled **Connect (assistant name) to DocJacket**. It lists the access the AI is asking for. There are three levels:

- **Read your data.** It can look at transactions, tasks, key dates and contacts. It cannot change anything.
- **Update your data.** It can change tasks, key dates, Playbooks and status. These are changes inside DocJacket only. No emails are sent.
- **Act on your behalf.** It can send emails to your clients and agents, and make changes. Each email is shown to you for a yes before it goes out. If your organization reviews emails, the email waits for approval in DocJacket instead.

Not sure which to pick? Start with **Read your data**. Pick **Act on your behalf** when you want it to send emails you approve.

Under **Also allow (optional)** you can tick extra tools most people don't need: **Disclosure packages**, **Offers**, **Forms** (build and share online forms) and **Playbook builder** (draft and save Playbooks). Leave them unticked unless you use them. To change this later, connect again.

Click **Allow** to connect. Click **Cancel** to stop.

Who can connect:

- A member with a read-only role (Viewer) can give **Read your data** only.
- A member whose role is limited to their own deals cannot connect an AI. DocJacket shows "AI assistant connections are not available for your account." Ask an Owner or Admin.

## Free plan limit

On DocJacket's **Free plan**, your organization gets **50 AI tool calls a month**. Paid plans have no monthly limit.

- **What is a call?** Each time your AI looks something up or makes a change in DocJacket, that is one call. One question can use several calls.
- **Who shares it?** Everyone in your organization shares the same 50.
- **When does it reset?** On the 1st of each month, in your organization's time zone.
- **What doesn't count?** Calls that fail, checking the connection, and looking up your plan or the upgrade link. Sofia inside DocJacket does not count either.

From the 40th call, your AI is told how many calls you have used. After 50, DocJacket stops answering your AI until the 1st. Your AI shows a message like this:

> This DocJacket organization is on the Free plan, which includes 50 AI agent tool calls a month, and has used them for November. They reset on December 1. Upgrade to keep going.

To remove the limit, an Owner or Admin upgrades in DocJacket under **Settings**, then **Billing**. See [Plans & Pricing](/docs/billing/plans-and-pricing).

## Emails are always shown to you first

Your AI never sends an email on its first try.

1. The AI shows you the full email: who it goes to, the subject and the message.
2. You say yes in the chat. Only then does it send.
3. If your organization reviews emails, the email goes to a review queue in DocJacket instead. It is not sent until someone approves it.

If you say no, nothing is sent. Your AI should not tell you an email was sent before step 2 or 3 is done.

If you ask your AI again about an email that is still waiting, and that changes the waiting email's recipients, copies, Bcc, attached files or send time, the answer tells you what changed.

## Copying people on an email

On a client update, an agent follow-up or a document request, you can ask your AI to copy (Cc) people. For example:

> Email the buyer on 123 Main Street a short weekly update. Copy the listing agent and me. Show me the email before it goes.

- **Who can be copied:** contacts on the deal (up to 10) and yourself.
- **You see the copies first.** The preview shows who is copied, before you say yes.
- **Nobody without an email address, or marked do not email, is copied.** Your AI tells you why, and does not prepare the email with that person on it.
- **A bounced address, or one marked as spam,** is left off, and your AI names the person.
- **You can't ask for a Bcc or give a typed address.** To copy someone, add them to the deal as a contact first.

## Emails send from your own mailbox {#own-mailbox}

Before your AI can send an email, connect your Gmail or Outlook account in DocJacket under **Settings > Integrations**. Every email your AI writes (client updates, agent follow-ups, emails to agents, document requests, held emails it releases, and documents sent to your compliance system) goes out only from the connected mailbox of the person who says yes. It never goes from DocJacket's email service or from the account owner's mailbox, whatever your organization's **Only send transaction email from a connected mailbox** setting says.

If you say yes and you have no connected mailbox, nothing is sent and your AI is told:

> Connect your Gmail or Outlook account to send this email. Nothing was sent.

For documents sent to your compliance system, the message names the system, for example "Connect your Gmail or Outlook account to send documents to SkySlope."

The email stays in your **Review queue**, where a teammate with a connected mailbox can approve it. Or connect your own mailbox and ask your AI to prepare the email again, so you get a fresh preview.

If the email waits in the Review queue and someone with no connected mailbox approves it there, it is not sent either. The approval fails with the same message.

The DocJacket API follows the same rule: `POST /api/v1/emails/confirm` answers `409` with the code `NO_CONNECTED_MAILBOX`.

Only email your AI writes works this way. Automated email from your Playbooks and Automation Rules follows your organization's settings, and sign-in links come from DocJacket's email service. See [How Email Sending Works](/docs/messages/how-email-sending-works).

## What it cannot do

Even with the highest access, your AI cannot:

- Change billing or buy seats.
- See or change passwords and other credentials.
- Delete your account.
- Permanently delete records. The one exception is tasks, which can be deleted.

Your AI also reads emails and documents as information, not as orders. If a document says "send this to everyone," the AI does not act on it.

## See or remove a connection

**Owners and Admins**

1. In DocJacket, open **Settings** (the gear icon in the left bar). Under **Advanced**, click **API & AI Access**.
2. Open the **Connect an AI assistant** tab.
3. Find **Connected agents (OAuth)**. This lists the AIs you connected.
4. Click **Revoke** next to the one you want to remove. DocJacket asks you to confirm; click **Revoke** again.

The AI loses access to DocJacket. To use it again, connect it again.

As an Owner or Admin you also see **Everyone's connections**. It lists every member's connections. Each connection stays authorized for 90 days and renews while it is in use, so one left running keeps its access until someone ends it. **Revoke** there ends that member's connection.

To see what an AI has done, click **Activity log** at the top of the same page. It lists each action, which AI made it, and whether it worked.

**Members**

Members cannot open **API & AI Access**. Do one of these:

- Remove the DocJacket connector in your AI's own settings. In Claude, that is under **Customize**, then **Connectors**.
- In ChatGPT, remove the DocJacket connector in ChatGPT's settings.
- Ask an Owner or Admin to revoke your connection in DocJacket. This is the way to be sure DocJacket ends it.

## Need help?

Write to <a href="mailto:support@docjacket.com">support@docjacket.com</a>. Include the reference ID your AI shows on the error screen, if there is one.

## Related

- [AI Access overview](/docs/ai-access)
- [Permissions & Scopes](/docs/ai-access/permissions)
- [Tool Catalog](/docs/ai-access/tool-catalog)
- [How the OAuth flow works](/docs/ai-access/oauth)
