---
sidebar_label: What a Playbook Is
sidebar_position: 3
description: What Playbooks are in DocJacket — reusable, per-deal-type setups of key dates, tasks, required documents, and automations that you apply to a transaction in one click.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/transaction-playbooks -->
<!-- Source: docs/templates/transaction-playbooks.md -->

# What a Playbook Is

A **Playbook** is a reusable, ready-to-go setup for a **deal type**: the key dates, tasks, automations, and required documents a transaction of that type needs, applied in a single click. Set it up once, reuse it on every deal.

:::tip Ready to set one up?
See [Set up your Playbooks](./set-up-your-playbooks.md) for the step-by-step path.
:::

A Playbook is what DocJacket used to call a **checklist**. It's the same feature under a new name, not a second object that contains a checklist.

## What's in a Playbook

A Playbook covers everything a deal of that type needs:

- **Key dates and tasks** — the deadlines and work for that deal type, with due-date offsets and assignments.
- **[Required documents](./required-documents-lists.md)** — which documents are required, including conditional "required if…" rules.
- **Automations** — the rules and reminders that run for that deal type, by email, text message (SMS), or both. You author them in the Playbook builder: each task automation has a **Deliver by** choice, and every key date has its own **Reminders** panel (see below).

So instead of hand-adding tasks, key dates, and a document list to every new deal, the Playbook stamps all of it on at once.

This 80-second video shows the three parts together, how to copy a Playbook safely, and how to add a key date only when it applies.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/Pb3pbp_uVL0?rel=0"
    title="How Playbooks, key dates and documents fit together - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Where to find them

Open **Templates** → **Playbooks** — the card at the top of the page. The reusable
pieces a Playbook draws on — **Required Documents Lists**, the **Key Date Library**,
and **Smart Fields** — are in the same Templates area under **Library**.

:::info Playbooks were previously called Checklists
If you're following older notes, **Templates → Playbooks** is where your checklists
live. Your existing ones are all under the **My Playbooks** tab. Full guide:
[Playbooks](./timeline-templates.md).
:::

## Creating a Playbook

1. Go to **Templates → Playbooks** and click **New Playbook**.
2. Add the key dates and tasks for the deal type, and attach the **Required Documents List** that applies.
3. Save it — it's now reusable across deals.

See [Playbooks](./timeline-templates.md) for the full builder walkthrough.

To have the Playbook assistant draft one for you from a description or your existing checklist, choose **New Playbook → ✦ Create with AI**. See [Build a Playbook with AI](./build-a-playbook-with-ai.md).

## Delete a task

Open the task, then click **Delete task** at the bottom of the task panel. You can also hover over the task's row and click the trash icon. DocJacket asks you to confirm first.

- A DocJacket Playbook is read-only, so copy it with **Copy to My Playbooks** or **Duplicate** first and delete from your copy; the button is turned off on the original.
- Deleting a task that has subtasks deletes its subtasks too. The confirmation says how many.
- Tasks due after the deleted one lose their due date. The confirmation says how many.

## How do I edit several tasks at once? {#edit-tasks-in-bulk}

1. Open your Playbook in the builder and go to its tasks.
2. Tick the box on each task you want. In the flat task list, the box in the header selects all the tasks shown.
3. In the bar at the bottom, use **Set phase...**, **Set role...** or **Set priority...**, or click **Delete**. **Clear** unticks everything.

A read-only Playbook has no boxes; copy it to **My Playbooks** first. You can also ask the Playbook assistant; see [Change many tasks at once](./build-a-playbook-with-ai.md#change-many-tasks-at-once).

## How do I change which deals a Playbook is for? {#change-deal-type}

Open the Playbook in the builder and click **Edit template settings**. Change **Transaction Type**, **Property Category**, **State** or **Side**, then save the Playbook.

That changes the Playbook, not a deal. To change one deal, open it and click **Edit**, change **Type**, **Side**, **Property Type** or **New construction**, and save. To swap the Playbook already on the deal, see [Wrong Playbook on a deal?](#wrong-playbook-on-a-deal).

## Can I print or export a Playbook?

Yes, as a CSV file that you can open and print from a spreadsheet: in the builder, click **Export** in the **Key Dates** panel. It includes key dates and tasks. See [Print or export a Playbook's key dates and tasks](./timeline-templates.md#print-or-export-a-playbooks-key-dates-and-tasks).

## If I change a Playbook, what happens to my deals? {#playbook-changes-and-deals}

Nothing on a deal changes until you sync it. A deal that is behind its Playbook shows **to sync** on the Playbook chip in its **Overview** header. Click the chip to see what would change. See ["N to sync"](./timeline-templates.md#n-to-sync-when-a-deal-is-behind-its-playbook).

## Applying a Playbook to a deal

Apply a Playbook to a transaction and DocJacket sets up the whole deal at once — its tasks, key dates, and required documents — in a **single click**.

When a deal is created, whether DocJacket applies a Playbook for you depends on where it came from:

- **On the contract review screen, and for a deal started by email:** DocJacket suggests a matching Playbook and you choose whether to apply it.
- **Through the assistant, the public API or a connected assistant:** a deal created this way gets an unambiguous Playbook applied; anything less is only suggested.

Two conveniences:

- **Save what you built:** when you add a key date or task checklist and a document checklist to a deal yourself, the deal's Overview asks **Save this combo as a Playbook for next time?** Click **Save as Playbook** and the two checklists become one Playbook. To save the deal itself, with your changes, see [Saving a transaction as a Playbook](./timeline-templates.md#saving-a-transaction-as-a-playbook).

**Automated texts are set up in the builder, the same way as emails.** On a task, open its automation and use **Deliver by** to choose **Email**, **SMS**, or **Email + SMS** — an automated SMS on a task works just like an automated email. On a key date, open the **Reminders** panel and click **Add reminder**: choose when it goes out (**Days before the key date** — add one or several, e.g. 7 and 3 — **On the key date**, or **When it's marked complete**), who gets it (**Recipients by role**, plus any direct addresses under **Also email**), the **Email template**, **Deliver by**, and whether it should **Require review before sending**. Each reminder shows **Waits for review** or **Sends automatically**, and you can edit or remove it in place; removing one doesn't touch deals you've already created. If SMS isn't on your plan yet, or you haven't set up a business number, the picker says so (**SMS isn't on your plan** / **No SMS number yet**) and the save tells you why — email reminders are never affected. The text itself uses the reminder wording under **Settings › SMS › Message wording**; it is not a template you write per task the way an email is.

You can still build a text reminder on a live deal instead (open the task, expand **My Reminders**, and use **Remind someone…**; key dates have the same composer in their drawer) and then click **Save as Template** on the deal's Key Dates tab — the saved Playbook keeps those reminders, text messages included.

**Text messages are shown before they're scheduled.** If a Playbook includes SMS reminders, the apply confirmation lists every text it's about to set up — who it goes to and how many days before its date — and you can untick any of them. Unticking a text keeps its key date or task; it only skips the message. If your organization can't send SMS yet (no texting plan or no business number), DocJacket sets up everything else and skips the texts.

## Wrong Playbook on a deal? {#wrong-playbook-on-a-deal}

If a deal has the wrong checklist, open the deal, then **Ask Sofia** in the left sidebar, and ask why it got that Playbook. Sofia reads the deal's history and your Playbooks and tells you what happened: for example, that the Playbook was changed by hand, or that two of your Playbooks match the deal equally, so neither counts as the right one.

To fix the deal, tell Sofia which Playbook it should have and ask her to replace the current one in one step. She puts the swap on one card that lists the tasks it removes, the tasks and documents it adds, and that key dates you entered keep their dates. Nothing changes until you press **Approve all**, and **Dismiss** leaves the deal as it is.

Then ask Sofia which Playbook your new deals will get. When two Playbooks tie, DocJacket doesn't apply either one on its own, so keep only one Playbook that matches each kind of deal. Sofia can prepare archiving the extra copy for your approval.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxw1g3f30912q70jtl0hwjz8?embed_v=2"
    title="Wrong checklist on a deal? Ask Sofia why and fix it - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Not the same as AI "playbooks"

If you use DocJacket's [AI Access](../ai-access/index.mdx) features, you may see the AI **slash commands** (e.g. `/docjacket:morning-briefing`) referred to as "playbooks." Those are a separate, developer/power-user thing — pre-written AI command recipes. **Playbooks** on this page are the reusable deal setups under Templates, and are what most people mean by "playbooks" in DocJacket.
