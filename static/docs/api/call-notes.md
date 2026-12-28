---
sidebar_label: Save call notes
sidebar_position: 3.5
description: Save a call transcript or summary to a transaction with POST /api/v1/transactions/{id}/call-notes. Add only, up to 60,000 characters, with the call date; follow-up tasks are proposed for approval. Off until DocJacket turns it on for a workspace.
---

<!-- Canonical: https://help.docjacket.com/docs/api/call-notes -->
<!-- Source: docs/api/call-notes.mdx -->

# Save call notes

`POST /api/v1/transactions/{transactionId}/call-notes` saves a call transcript or summary as a note on a transaction. DocJacket then reads the note and proposes the follow-ups it finds as task cards, which a person approves before any task exists.

:::caution Off until DocJacket turns it on
This feature is **off for every workspace until DocJacket turns it on for that workspace**. Until then, every call returns `not_enabled` (HTTP 422) and nothing is saved. You can't switch it on yourself with an API key or a setting.
:::

It runs the same rules as the `manage_note` tool with kind `call_notes` in the [MCP connector](/docs/ai-access/use-from-your-assistant), so the API and the connector accept and refuse the same things.

## What it does

- **Add only.** Each call saves one new note. To change or remove a saved call note afterwards, use the ordinary note tools on that note.
- **Up to 60,000 characters** of text. An ordinary deal note takes 4,000.
- **Proposes tasks, never creates them.** Follow-ups found in the note appear as task cards in Review, shortly after the note is saved. Nothing becomes a task until someone approves the card.
- **Scope:** `draft`. A key with only `read` gets `403 insufficient_scope`.
- **Retries:** send an `Idempotency-Key` header and a retry with the same key returns the original result (with an `Idempotency-Replayed: true` response header) instead of saving the note twice.

## Request

```bash
curl -X POST "https://api.docjacket.com/api/v1/transactions/TRANSACTION_ID/call-notes" \
  -H "Authorization: Bearer mcp_at_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: 6f1c2a9e-call-2025-12-08" \
  -d '{
    "text": "Call with the buyer'"'"'s agent. Lisa will send the HOA documents by Friday.",
    "title": "Call with buyer'"'"'s agent",
    "callDate": "2025-12-08"
  }'
```

| Field | Type | Required | Meaning |
|---|---|---|---|
| `text` | string | Yes | The transcript or summary, plain text, up to 60,000 characters. |
| `title` | string | No | A short title for the note, up to 200 characters. |
| `callDate` | string | No | The day the call took place, `yyyy-MM-dd`. Never the day you send it. It can't be in the future or more than 2 years ago. |
| `callDateUnknown` | boolean | No | Send `true` when you don't know what day the call was. The note is saved, and its tasks come without due dates. |

### Why the call date matters

Words like "Friday" or "next week" count from the day of the call, not the day the note is saved. DocJacket takes that day from `callDate`, or from a full date the text itself states for the call. If neither is there and the text uses days like "Friday", the request is refused with `call_date_needed` so you can supply the date. Text that has only written dates such as "12/18" needs no `callDate`. If `callDate` and `callDateUnknown` are both sent, `callDate` is used.

## Response

`201 Created` when the note is saved:

```json
{
  "transactionId": "…",
  "noteId": "…",
  "undoUntil": "…"
}
```

| Field | Meaning |
|---|---|
| `transactionId` | The transaction the note was saved to. |
| `noteId` | The saved note. |
| `undoUntil` | Until when the save can be undone, when it can. |

## Errors

Errors use the standard [error envelope](./making-requests.mdx#errors). The three refusals specific to this operation also carry a `nextStep`:

```json
{
  "error": {
    "code": "call_date_needed",
    "message": "The text uses days like \"Friday\" but doesn't say what day the call was, so its due dates can't be worked out.",
    "nextStep": "Ask the user what day the call took place, then call again with callDate. …"
  }
}
```

| Status | `code` | Meaning | What to do |
|---|---|---|---|
| 422 | `not_enabled` | The feature isn't turned on for this workspace. Nothing was saved. | Contact DocJacket to have it turned on. Meanwhile, `PATCH /api/v1/transactions/{transactionId}/notes` or an ordinary deal note still works, without task proposals. |
| 422 | `call_date_needed` | The text uses days like "Friday" and nothing says when the call was. Nothing was saved. | Send `callDate`, or `callDateUnknown: true` if the call's day really isn't known. |
| 409 | `already_saved` | The same text, ignoring spacing and capitalization, is already saved as a call note on this transaction. The message gives the day it was saved and the note id. Nothing was added. | Don't resend. The same text on a different transaction is accepted. |

Other refusals follow the standard envelope: a `callDate` that isn't `yyyy-MM-dd`, is in the future, or is more than 2 years ago; blank text; text over 60,000 characters; `403 insufficient_scope`; and `404 not_found` for a transaction that is missing, belongs to another organization, or isn't one your credential can see.

Writes are limited to 60 per key per minute; see [Rate limits](./making-requests.mdx#rate-limits).
