---
sidebar_label: Connect Gemini
sidebar_position: 6
description: Connect the Gemini app to DocJacket as a custom app, step by step. Also covers Gemini in Google Workspace, Gemini Enterprise and the Gemini CLI for developers.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/gemini -->
<!-- Source: docs/ai-access/gemini.mdx -->

# Connect Gemini

Connect the Gemini app to DocJacket as a **custom app**. Then Gemini can look up your deals, deadlines and documents, and make changes you confirm.

## Before you start

Google offers custom apps in the Gemini app when you:

- Are 18 or over and in the US.
- Use a **personal** Google account. Work and school Google accounts can't add custom apps yet (see [Gemini in Google Workspace](#workspace) below).
- Have Gemini's **History** setting on. Custom apps don't work while it is off.
- Use Gemini in English.

You add the app in the Gemini web app at **gemini.google.com**. Once it is connected, it also works in the Gemini mobile app.

You need the DocJacket address:

```
https://mcp.docjacket.com/mcp
```

## Quick start (Gemini app)

1. On a computer, go to **gemini.google.com**. At the bottom, click **Settings**, then **Connected Apps**. If you don't see **Connected Apps**, click **Personal Intelligence** first, then **Connected Apps**.
2. Under **Custom apps**, click **Add a custom app**. (If this is your first custom app, use the **Add a custom app** link to get started.)
3. Paste the DocJacket address and click **Next**.
4. Gemini opens DocJacket. Sign in to DocJacket if asked.
5. On the DocJacket screen, check the access listed and click **Allow**. See [The consent screen](/docs/ai-access/use-from-your-assistant#the-consent-screen).
6. Start a new chat, type **@**, pick **DocJacket**, and ask:

   > "Use DocJacket to summarize what needs my attention today."

You don't need to fill in anything under **Advanced features**. DocJacket registers Gemini for you when you click **Next**.

## Making changes

Gemini asks you to confirm each change before it makes it, such as moving a task or adding a key date. Emails also follow DocJacket's own rule: [your AI shows you every email first](/docs/ai-access/use-from-your-assistant#emails-are-always-shown-to-you-first).

On DocJacket's Free plan, your organization gets 50 AI tool calls a month, and Gemini's calls count. Paid plans have no monthly limit. Details: [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

## Turn off or remove DocJacket in Gemini

In Gemini, open **Settings**, then **Connected Apps**. Under **Custom apps**:

- **Turn off** the DocJacket switch to pause it.
- Click **More details**, then **Disconnect** to sign out. DocJacket stays in your list.
- Click **More details**, then **Remove app** to take it away completely.

To cut access from the DocJacket side too, see [See or remove a connection](/docs/ai-access/use-from-your-assistant#see-or-remove-a-connection).

## Troubleshooting

**I don't see Connected Apps or Custom apps.** Check that you're signed in with a personal Google account, in the US, with **History** on, and using gemini.google.com in English.

**Gemini didn't use DocJacket.** Type **@** and pick **DocJacket** at the start of your question.

## Gemini in Google Workspace and Gemini Enterprise {#workspace}

- **Gemini inside Google Workspace** (a work or school Google account). You can't add your own connector here yet. Gemini only offers connectors from Google's partner list.
- **Gemini Enterprise.** Admins can add custom MCP servers for their organization. Ask your Gemini admin to add the DocJacket address.

## For developers: Gemini CLI

The Gemini CLI is a command-line tool for developers. It connects to DocJacket with a personal token.

1. **Create a token.** An Owner or Admin opens [app.docjacket.com/settings/api-access](https://app.docjacket.com/settings/api-access) (**Settings**, then **API & AI Access**). Create a new token, label it `Gemini`, and pick the access it needs. Start with `read`.
2. **Copy the token right away.** It is shown only once.
3. **Add DocJacket to the Gemini CLI.** In the Gemini CLI's settings file, add a DocJacket server entry like this:

   ```json
   {
     "mcpServers": {
       "docjacket": {
         "httpUrl": "https://mcp.docjacket.com/mcp",
         "headers": {
           "Authorization": "Bearer YOUR_TOKEN_HERE"
         }
       }
     }
   }
   ```

   Replace `YOUR_TOKEN_HERE` with your token. Check the Gemini CLI's own documentation for where its settings file lives on your computer.

4. **Restart the Gemini CLI** and ask:

   > "Use DocJacket to show me what needs my attention today."

To see what your token can reach, ask it to use DocJacket's `mcp_catalog` tool. The full list is in the [Tool Catalog](/docs/ai-access/tool-catalog).

On DocJacket's Free plan, your organization gets 50 AI tool calls a month, and Gemini CLI calls count. Paid plans have no monthly limit. Details: [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

### Revoke the token

An Owner or Admin can revoke the token under **Settings**, then **API & AI Access**. The next call from the Gemini CLI fails.

### Troubleshooting

**"Authorization failed".** The token is wrong or was revoked. Create a new one and update the Gemini CLI settings.

**DocJacket tools don't appear.** Check the settings file for a missing comma or extra brace. A broken file makes the Gemini CLI skip the server.

## Read more

- [Connect your AI](/docs/ai-access/use-from-your-assistant): which AI to pick and how connecting works
- [Permissions & Scopes](/docs/ai-access/permissions): what read, draft and actions allow
- [How the OAuth flow works](/docs/ai-access/oauth)
