---
title: Connect Codex / ChatGPT
sidebar_label: Connect Codex / ChatGPT
sidebar_position: 4
description: Connect DocJacket to OpenAI Codex (CLI, Codex for Work) and ChatGPT using the official Codex plugin. Paste-URL-and-go via OAuth 2.1.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/codex -->
<!-- Source: docs/ai-access/codex.mdx -->

# Connect Codex / ChatGPT

DocJacket works with every OpenAI surface that speaks MCP:

- **Codex CLI** — the open-source command-line tool for developers
- **Codex for Work** — OpenAI's hosted Codex for teams
- **ChatGPT** — as a custom MCP server plugin, on the plans listed below

The same DocJacket MCP server backs all three. Connect once per surface.

## Before you start

- **A DocJacket account on any plan.** On DocJacket's Free plan, your organization gets 50 AI tool calls a month; paid plans have no monthly limit. See [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).
- **For ChatGPT, check your plan.** From [OpenAI's help article on custom MCP servers](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt), as of December 2026:
  - **Business, Enterprise and Edu** get full connections, so DocJacket can draft and make changes at the access you choose. On Business, only an admin or owner can add a custom server; on Enterprise and Edu, admins can let selected members add one.
  - **Pro** can connect with read access only. ChatGPT can answer from your deals but can't change anything, whatever access you pick in DocJacket.
  - **Free, Go and Plus** aren't covered by that article. If ChatGPT's Plugins page has no **Add custom MCP server** option, your plan doesn't offer it. DocJacket also works in [Claude](/docs/ai-access/claude), including Claude's free plan.

## Quick start (Codex)

Install the DocJacket plugin for Codex:

```bash
codex plugin marketplace add docjacket-inc/codex-plugin
codex plugin install docjacket
```

On the first DocJacket tool call, your browser opens the DocJacket sign-in and consent screen. Choose the access you want and click **Allow**. Codex keeps the sign-in in your computer's keychain. You don't paste a token.

The plugin is on GitHub at [docjacket-inc/codex-plugin](https://github.com/docjacket-inc/codex-plugin).

## Quick start (ChatGPT)

1. In ChatGPT on the web, open **Plugins** (chatgpt.com/plugins). Click **Add**, then **Add custom MCP server**.
2. Name it **DocJacket**. Under **Connection**, keep **Server URL** and paste `https://mcp.docjacket.com/mcp`. Leave **Authentication** set to **OAuth**.
3. Read OpenAI's risk notice, tick **I understand and want to continue**, and click **Create as a plugin**.
4. ChatGPT opens DocJacket. Sign in, choose the access you want, and click **Allow**.
5. Start a new chat, type **@**, pick **DocJacket**, and ask your question.

## Try it

Ask Codex or ChatGPT:

> "Use DocJacket to summarize what needs my attention today."

The assistant will call `get_next_required_actions` and come back with a ranked list of transactions, overdue-first, with rationales explaining why each one matters.

Other good prompts:

- "Use DocJacket to search for any deals at 123 Main."
- "Use DocJacket to list deadlines this week."
- "Use DocJacket to show open tasks on the [property] deal."
- "Use DocJacket to look up the listing agent on [property]."
- "Use DocJacket to check what documents are missing for [property]."

The "Use DocJacket to…" prefix is the convention OpenAI's surfaces follow when invoking a specific MCP connector. You can drop it once the assistant gets used to your patterns.

## What Codex and ChatGPT can do

DocJacket's tools come in three permission tiers. You pick one when you consent, and DocJacket enforces it. A read-only connection cannot call a write tool even if the assistant tries.

| Tier | What it allows | For example |
|---|---|---|
| `read` | Look things up. Changes nothing. | `search_transactions`, `get_upcoming_key_dates`, `get_next_required_actions` |
| `draft` | Change tasks, key dates, Playbooks and status inside DocJacket. Sends no email. | `create_tasks`, `update_key_date`, `apply_checklist` |
| `actions` | Send emails you approve, and make other changes | `send_client_update`, `apply_extraction`, `create_reminder` |

An email sent from the `actions` tier goes out only from your own connected Gmail or Outlook account, never from DocJacket's email service. Connect one in DocJacket under **Settings > Integrations** first. See [Emails send from your own mailbox](/docs/ai-access/use-from-your-assistant#own-mailbox).

**[Browse every tool →](/docs/ai-access/tool-catalog)**: the complete catalog with descriptions, gotchas, and example calls.

You don't need to remember tool names; Codex and ChatGPT pick the right tool from your question. To see the inventory *your* connection can reach, ask:

> "Use DocJacket's `mcp_catalog` to list the tools by category."

## Skills shipped with the plugin

The Codex plugin (version 0.9.0) ships fourteen workflow skills the assistant picks from automatically:

`daily-triage` · `email-triage` · `contract-intake` · `document-filing` · `closing-prep` · `follow-up-drafting` · `deal-updates` · `contact-management` · `playbook-builder` · `workspace-setup` · `compliance-filing` · `execution-workflow` · `tc-context` · `dj-cli`

What each one does: [Connect Cowork](/docs/ai-access/cowork#skills) (the Claude and Codex plugins share these skills). The Codex plugin also has `dj-cli`, the DocJacket command-line tool, for technical users.

Each is a recipe the assistant follows when you ask the corresponding question. Example invocations:

In Codex CLI:

```
$docjacket-daily-triage
```

In ChatGPT, just ask in plain English:

> "Use DocJacket to do a daily triage of my pipeline."
> "Use DocJacket to find the listing agent on 1234 Main and summarize the deal context."
> "Use DocJacket to review extraction results for this PDF." Action tools are required to create the transaction from chat.

Either way you get a ranked, structured response — the skill carries the formatting and the recipe.

## Permissions, audit, and revocation

Same as the Claude side. Each Codex or ChatGPT install gets its own `client_id`.

Inside DocJacket:

- **Settings → API & AI Access** lists every connected client with last-used timestamp.
- **Activity log** shows every tool call: who, what, when, what arguments, what result.
- **Revoke** any client with one click. The next request returns HTTP 401 — the assistant will fall back to re-consent if you want to reconnect.

## Not seeing a new tool?

DocJacket adds new tools from time to time. ChatGPT keeps the list of DocJacket tools from the day you connected, so it may not show the new ones. To get them:

1. In ChatGPT, open **Settings**, then **Plugins**, then **DocJacket**.
2. Scroll to **Manage app**.
3. Press **Refresh tools**.
4. Start a new chat.

## Troubleshooting

**"Authorization with the MCP server failed"** — Remove DocJacket from Codex, or from ChatGPT's **Plugins** page, and add it again to clear stale state. If the problem persists, send the reference ID the assistant shows to <a href="mailto:support@docjacket.com">support@docjacket.com</a>.

**Codex CLI auth keeps re-prompting** — Running several Codex processes against one saved credential no longer causes this; simultaneous refreshes are handled ([how rotation works](/docs/ai-access/oauth#refresh--rotation)). If you are still being asked to reconnect, the saved credential is stale or was revoked — delete the entry from `~/.codex/credentials` and re-consent.

**"Token is invalid, expired, or revoked"** — Either you revoked the client in DocJacket → Settings → API & AI Access, or the refresh token expired after 90 days of inactivity. Re-consent to reconnect.

## Read more

- [Contract Intake](/docs/ai-access/contract-intake) — external PDF intake when action tools are enabled; otherwise use the in-app Upload Documents wizard
- [Tool catalog](/docs/ai-access/tool-catalog) — every tool, grouped by scope, with gotchas and example calls
- [How the OAuth flow works](/docs/ai-access/oauth) — the underlying protocol
- [AI Access overview](/docs/ai-access) — section index
- [Connect Claude](/docs/ai-access/claude) — sister guide for Anthropic surfaces
