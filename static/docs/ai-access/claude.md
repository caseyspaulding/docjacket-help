---
sidebar_label: Connect Claude
sidebar_position: 3
description: Connect DocJacket to Claude by adding the DocJacket plugin. Find it in Claude's plugins, click Add, sign in and click Allow. Works in Claude on the web, Claude Desktop, Cowork and Claude Code.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/claude -->
<!-- Source: docs/ai-access/claude.mdx -->

# Connect Claude

DocJacket works with every Claude surface:

- **Claude.ai** — the web app sidebar
- **Claude Desktop** — the Mac / Windows native app
- **Claude Code** — Anthropic's CLI for developers
- **Cowork** — Anthropic's collaboration surface for teams

The easiest way to connect is the **DocJacket plugin**. You add it once to your Claude account. There is no address to paste.

New to this? Start with [Connect your AI](/docs/ai-access/use-from-your-assistant).

## Quick start: add the DocJacket plugin {#quick-start}

1. In Claude, open **Plugins** in the left sidebar. If you see **Customize** instead, open that, then **Plugins**.
2. Search for **DocJacket**. This link takes you there: [DocJacket in Claude's plugins](https://claude.ai/plugins?q=docjacket).
3. Open **DocJacket** and click **Add**.
4. If Claude doesn't ask you to connect right away, look under **Connectors** on the plugin's page and connect DocJacket there.
5. Sign in to DocJacket if asked. Then choose the access you want and click **Allow**.
6. Start a new chat and ask, "What needs my attention today?"

You can choose read only, update your data, or act on your behalf. DocJacket enforces the level you pick, so a read-only connection cannot make changes, whatever the assistant tries.

Which Claude plan you need:

- **In chat:** any plan, including Free.
- **In Cowork:** a paid Claude plan.
- **Team or Enterprise:** an owner of your Claude organization adds the DocJacket connector first. Then each person connects with their own DocJacket login. If you can't find DocJacket in the list, ask the owner whether your organization allows plugins from Claude's directory.

Can't use plugins? See [Other ways to connect](#other-ways-to-connect).

## Try it

Start a new conversation and ask:

> "What needs my attention today across DocJacket?"

Claude will call `get_next_required_actions` and come back with a ranked list of transactions sorted overdue-first, with rationales like "inspection deadline passed 2 days ago, listing agent hasn't been emailed in 5 days."

Other good prompts:

- "Search DocJacket for any deals at 123 Main."
- "What deadlines are coming up this week?"
- "Show me open tasks across all transactions, sorted by due date."
- "Which deals are missing inspection reports?"
- "Look up the listing agent on [property]."

## What Claude can do

DocJacket's tools come in three permission tiers:

| Tier | What it allows | For example |
|---|---|---|
| `read` | Look things up. Changes nothing. | `search_transactions`, `get_upcoming_key_dates`, `get_next_required_actions` |
| `draft` | Change tasks, key dates, Playbooks and status inside DocJacket. Sends no email. | `create_tasks`, `update_key_date`, `apply_checklist` |
| `actions` | Send emails you approve, and make other changes | `send_client_update`, `apply_extraction`, `create_reminder` |

An email sent from the `actions` tier goes out only from your own connected Gmail or Outlook account, never from DocJacket's email service. Connect one in DocJacket under **Settings > Integrations** first. See [Emails send from your own mailbox](/docs/ai-access/use-from-your-assistant#own-mailbox).

**[Browse every tool →](/docs/ai-access/tool-catalog)**: the complete catalog with descriptions, gotchas, and example calls.

You don't need to remember tool names; Claude picks the right tool from your question. To see the inventory *your* connection can reach, ask Claude to use `mcp_catalog`.

## What the plugin adds {#the-docjacket-plugin}

The plugin connects Claude to DocJacket and teaches it how a transaction coordinator works. It has fourteen skills, ten commands and a read-only Status Reporter.

**Skills** (Claude picks the right one from what you ask): `daily-triage`, `email-triage`, `contract-intake`, `email-intake`, `document-filing`, `closing-prep`, `follow-up-drafting`, `deal-updates`, `contact-management`, `playbook-builder`, `workspace-setup`, `compliance-filing`, `execution-workflow` and `tc-context`. What each one does: [Connect Cowork](/docs/ai-access/cowork#skills).

**Commands:** in chat, just ask for what you want, such as "Give me my morning briefing." In Cowork and Claude Code you can also type the command:

```
/docjacket:morning-briefing      /docjacket:whats-next
/docjacket:daily-triage          /docjacket:email-triage
/docjacket:doc-check             /docjacket:weekly-report
/docjacket:share-portal          /docjacket:send-template
/docjacket:intake-contract       /docjacket:check-submissions
```

**Status Reporter** (Cowork and Claude Code): mention `@status-reporter` for a weekly briefing across your active deals.

To use the plugin in Cowork, see [Connect Cowork](/docs/ai-access/cowork).

## Claude Code: install the plugin

If you added the plugin in Claude and use the same account in Claude Code, it is there the next time you start a session. You don't need to install it again.

To install it from the command line instead, run:

```
/plugin marketplace add docjacket-inc/claude-plugin
/plugin install docjacket@docjacket
```

On the first tool call, your browser opens the DocJacket sign-in and consent screen. Then type `/docjacket:` to see the commands. Most people start with `/docjacket:morning-briefing` or `/docjacket:whats-next`.

## Claude Desktop

Claude Desktop (the Mac / Windows app) uses the plugins and connectors from your Claude account. If you added DocJacket in Claude on the web, it is already there. If not, add it the same way from **Plugins**.

## Other ways to connect

Use a **custom connector** if you can't add plugins. It gives Claude the same DocJacket tools, without the plugin's skills and commands.

1. In Claude, click **Customize** in the left sidebar, then open the **Connectors** tab. If you see **Plugins** instead, open that.
2. Click **Add** at the top right, then **Add custom connector**.
3. Paste `https://mcp.docjacket.com/mcp`. If Claude asks for a name, type DocJacket. Then add the connector.
4. Sign in to DocJacket if asked, choose your access and click **Allow**.

Claude's Free plan allows one custom connector. On a Claude Team or Enterprise plan, an owner of your Claude organization adds connectors.

<div style={{position: 'relative', paddingBottom: '62.5%', height: 0, margin: '1.5rem 0', borderRadius: '8px', overflow: 'hidden'}}>
  <iframe
    src="https://www.loom.com/embed/5731759ff555447c9b627b4a9c31dae4?hideEmbedTopBar=true"
    title="Connect Claude to DocJacket with a custom connector, a 30-second walkthrough"
    frameBorder="0"
    allowFullScreen
    style={{position: 'absolute', top: 0, left: 0, width: '100%', height: '100%'}}
  />
</div>

## Permissions, audit, and revocation

Every connector gets its own `client_id`. Inside Claude, you can:

- **Toggle individual tools** off if you don't want Claude to be able to call them.
- **Set "Needs approval"** (the default) to require manual confirmation on every call.

Inside DocJacket:

- **Settings → API & AI Access** lists every connected client with last-used timestamp.
- **Activity log** shows every tool call: who, what, when, what arguments, what result.
- **Revoke** any client with one click. The next request from that client returns HTTP 401 — Claude will fall back to re-consent if you want to reconnect.

## Troubleshooting

**"Authorization with the MCP server failed"** — Disconnect the connector and re-add it. This clears any stale state on Claude's side. If it still fails, send the reference ID Claude shows on the error screen to <a href="mailto:support@docjacket.com">support@docjacket.com</a>.

**The plugin is added but Claude can't see your deals** — Open DocJacket on Claude's **Plugins** page and look under **Connectors**. If it says **Not connected** or **Not added**, connect it there.

**Tools don't appear after connecting** — Refresh the Claude page or restart Claude Desktop. The tool list is cached client-side and sometimes needs a manual refresh.

**"Token is invalid, expired, or revoked"** — Your token has been revoked (from DocJacket → Settings → API & AI Access) or your assistant has been disconnected for more than 90 days. Re-consent to reconnect.

**Which DocJacket plan do I need?** — Any. AI Access is included with every DocJacket plan. On the Free plan, your organization gets 50 AI tool calls a month; paid plans have no monthly limit. See [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

## Read more

- [Contract Intake](/docs/ai-access/contract-intake) — external PDF intake when action tools are enabled; otherwise use the in-app Upload Documents wizard
- [Slash Commands](/docs/ai-access/slash-commands) — what each `/docjacket:` command in the plugin does
- [Tool Catalog (`mcp_catalog`)](/docs/ai-access/tool-catalog) — the self-discovery tool that returns DocJacket's live inventory
- [How the OAuth flow works](/docs/ai-access/oauth) — the underlying protocol
- [AI Access overview](/docs/ai-access) — section index
- [Connect Codex / ChatGPT](/docs/ai-access/codex) — sister guide for the OpenAI surfaces
