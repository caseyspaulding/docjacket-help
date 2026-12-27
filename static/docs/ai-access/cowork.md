---
sidebar_label: Connect Cowork
sidebar_position: 5
description: Use DocJacket in Claude Cowork. Add the DocJacket plugin, sign in and click Allow. You get your deals plus fourteen skills and ten slash commands.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-access/cowork -->
<!-- Source: docs/ai-access/cowork.mdx -->

# Connect Cowork

[Cowork](https://www.anthropic.com/cowork) is Claude's workspace for longer tasks. You add the DocJacket plugin and sign in. It gives Cowork your deals, deadlines and documents, plus ready-made skills and `/docjacket:` slash commands.

## Add the DocJacket plugin {#add-the-docjacket-plugin}

Already added DocJacket in Claude with the same account? It is in Cowork too. Skip to [Check it works](#check-it-works).

1. In Claude, open **Plugins** in the left sidebar. If you see **Customize** instead, open that, then **Plugins**.
2. Search for **DocJacket**. This link takes you there: [DocJacket in Claude's plugins](https://claude.ai/plugins?q=docjacket).
3. Open **DocJacket** and click **Add**.
4. If Claude doesn't ask you to connect right away, look under **Connectors** on the plugin's page and connect DocJacket there.
5. Sign in to DocJacket if asked. Then choose the access you want and click **Allow**.
6. Start a new Cowork task.

Things to know:

- Finding the plugin in Cowork needs a **paid Claude plan**.
- **Claude Team or Enterprise:** an owner of your Claude organization adds the DocJacket connector. Then each person connects with their own DocJacket login.
- Not sure which access to pick? See [The consent screen](/docs/ai-access/use-from-your-assistant#the-consent-screen).
- Can't add plugins? Use a [custom connector](/docs/ai-access/claude#other-ways-to-connect) instead.

## Check it works

Open a Cowork task and type:

> "What needs my attention today?"

Cowork should come back with a list of your deals that need attention, most overdue first.

## What you get

The plugin teaches Cowork how a transaction coordinator works. It does not change what DocJacket lets the AI see or do. That is set by the access you chose when you clicked **Allow**.

It includes:

- **Fourteen skills.** Cowork picks the right one from what you ask.
- **Ten slash commands.** Type `/docjacket:` to see them.
- **Status Reporter.** A read-only helper for a weekly briefing across your active deals.

### Skills

| Skill | What it helps with |
|---|---|
| `daily-triage` | "What needs attention today?" |
| `email-triage` | Matching email threads to your active deals |
| `contract-intake` | Getting a signed contract into DocJacket and setting up the deal |
| `email-intake` | Starting a deal by emailing the contract PDF to your new-deal address, when Cowork can use your email |
| `document-filing` | Working out what a document is and which deal it belongs to |
| `closing-prep` | Checking a deal before closing |
| `follow-up-drafting` | Drafting a chase email with the deal's details filled in |
| `deal-updates` | Changing a live deal: key dates, tasks, notes and contacts |
| `contact-management` | Finding, adding and linking contacts |
| `playbook-builder` | Building or changing a Playbook |
| `workspace-setup` | Setting up your organization: agents, fees, templates and forms |
| `compliance-filing` | Sending a deal's documents to your compliance system and checking signatures |
| `execution-workflow` | Showing you each change and email before it happens |
| `tc-context` | Real estate terms and safety rules, used in every conversation |

### Slash commands

```
/docjacket:morning-briefing      /docjacket:whats-next
/docjacket:daily-triage          /docjacket:email-triage
/docjacket:doc-check             /docjacket:weekly-report
/docjacket:share-portal          /docjacket:send-template
/docjacket:intake-contract       /docjacket:check-submissions
```

What each one does: [Slash Commands](/docs/ai-access/slash-commands).

### Status Reporter

Ask for a weekly report across every active deal:

> "@status-reporter brief me on this week"

It only reads. It doesn't send emails or change your deals.

## Free plan limit

On DocJacket's Free plan, your organization gets 50 AI tool calls a month. Paid plans have no monthly limit. Details: [Free plan limit](/docs/ai-access/use-from-your-assistant#free-plan-limit).

## See or remove a connection

Each person's Cowork connection shows up in DocJacket like any other AI connection. An Owner or Admin can see and revoke it under **Settings**, then **API & AI Access**. See [See or remove a connection](/docs/ai-access/use-from-your-assistant#see-or-remove-a-connection).

## Troubleshooting

**DocJacket doesn't show up in Cowork.** Open DocJacket on Claude's **Plugins** page and look under **Connectors**. If it says **Not connected** or **Not added**, connect it there, then start a new task.

**"Authorization failed".** Disconnect the DocJacket connector and connect it again. If it still fails, send the reference ID on the error screen to <a href="mailto:support@docjacket.com">support@docjacket.com</a>.

**A skill or slash command is missing.** Update the plugin to the latest version, then start a new task.

## Read more

- [Connect your AI](/docs/ai-access/use-from-your-assistant): which AI to pick, the consent screen and the Free plan limit
- [Connect Claude](/docs/ai-access/claude): Claude on the web, Claude Desktop and Claude Code
- [Slash Commands](/docs/ai-access/slash-commands): what each `/docjacket:` command does
- [Tool Catalog](/docs/ai-access/tool-catalog): every DocJacket tool your AI can use
- [DocJacket plugin on GitHub](https://github.com/docjacket-inc/claude-plugin)
