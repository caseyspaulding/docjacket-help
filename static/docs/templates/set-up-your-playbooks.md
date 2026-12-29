---
sidebar_label: Set up your Playbooks
sidebar_position: 1.5
description: Start here to set up your DocJacket Playbooks — copy a starter for your state, set key dates, tasks, emails and documents, trim what you don't need, and test it before a real deal uses it.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/set-up-your-playbooks -->
<!-- Source: docs/templates/set-up-your-playbooks.md -->

# Set up your Playbooks

A **Playbook** sets up every deal of one kind: its key dates, tasks, emails and documents. Set it up once, and every new deal of that kind starts with the right work. Playbooks were called Checklists before August 2026.

This page is the place to start. The other Playbook pages go deeper:

- [What a Playbook Is](./transaction-playbooks.md) explains the idea and how a deal picks one.
- [Playbook builder reference](./timeline-templates.md) covers every setting in the builder.
- [Build a Playbook with AI](./build-a-playbook-with-ai.md) has Sofia draft one from how you work.
- [Add a Playbook to a deal](../tasks/task-templates.mdx) covers applying one to a deal that's already open.

New to Playbooks? This 80-second video shows how a Playbook's key dates, tasks and documents fit together, before you build one.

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

Then build your own, step by step:

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx3px6750001p9239d76e5q9?embed_v=2"
    title="Build a deal Playbook - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

Rather have Sofia draft them? In this video she asks which states, sides and kinds of deals you handle, then puts one Playbook on each card for you to approve (2 minutes).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/oYW2vSznuuM?rel=0"
    title="Tell Sofia how you work: set up your Playbooks from a short interview - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## 1. Start from a DocJacket starter

You don't need to build a Playbook from scratch.

1. Open **Templates > Playbooks**.
2. Open the **DocJacket Playbooks** tab. These are ready-made starters, and they're read-only.
3. Search for your state and side, for example *Florida Sale*.
4. Click **Copy to My Playbooks**. Tick several to copy them at once.

![DocJacket Playbooks tab with a Florida Sale - Buyer Side starter and its Copy to My Playbooks button](/img/templates/playbook-starters.jpg)

No starter fits? Click **New Playbook** to draft one with AI or start blank, or answer a few questions and let Sofia draft it. See [Build a Playbook with AI](./build-a-playbook-with-ai.md).

Set up one Playbook for each kind of deal you handle most, usually buyer side, seller side and listings in your main state.

## 2. Pick which deals get it

On **My Playbooks**, the **star** makes a Playbook the default for its state and side. New deals of that state and side start with it.

Click the pencil to open the builder, then **Edit template settings**:

- **State** and **side** decide which new deals get this Playbook.
- **Applies to** can limit it to certain agents.

If two of your Playbooks match the same state and side equally, a new deal can't pick between them. Keep one default for each state and side, and archive copies you don't use. You're also warned about a tie when no state is set, and when two seller Playbooks with no transaction type both fit a seller sale.

## 3. Check the key dates

The **Key dates** tab lists each key date with its **date rule**. A date rule works out the key date from a contract date. For example, Earnest Money Due lands 3 days after the Effective Date. On each deal, DocJacket works the date out from that deal's own contract.

Click a key date to read its rule in plain words, and change the days, before or after, calendar or business days, and what happens on a weekend so they match your state's contract.

## 4. Check the tasks

In **Combined View**, tasks sit under the key date they belong to. A key date completes once every task under it is done.

![Playbook builder Combined View with tasks under Inspection Period End, some showing Needs timing](/img/templates/playbook-builder-tasks.jpg)

- **Needs timing** means a task has no due date rule yet, or has a date to count from but nothing in **Days**, so it gets no due date on your deals. The count at the top filters the list down to just those. Open each one and set **Due date is based on**: count from a key date, a deal date or another task, then set the days (0 for the day itself) and before or after. The **Preview** reads the rule back.
- **Lives under** links a task to a key date. It counts toward that key date being done but sets no due date. The **phase** tag only labels the stage of the deal.
- To add a task, click **Add task here** under its key date, name it and set its priority.

## 5. Trim what you don't need

Starters cover a lot. If a starter has more than you use, cut it down now rather than on every deal:

- **Delete** tasks you never do.
- Untick **Add to every deal** to make a task optional.
- Turn on **Conditional Task** so a task is added only when the deal calls for it, for example only when there's a radon contingency. A short **If** label then shows on the row. See [Playbooks: add a task only when it applies](./timeline-templates.md#conditional-tasks).

## 6. Attach the emails

A task can prepare an email when you complete it. Recipients are roles, such as the buyer or the listing agent, so they fill in on every deal. The **Automations** tab lists every email rule in the Playbook. Click **Edit** to change one.

You'll need email templates first. Install a starter pack under **Templates > Email Templates**. See [Email Templates](./email-templates.md).

## 7. Add the documents

The **Documents** tab sets the paperwork each deal needs. Some documents are always required, and some only when they apply, like a lead paint disclosure for homes built before 1978. See [Required Documents Lists](./required-documents-lists.md).

## 8. Test it, then save

Click **Test template** and pick a sample **Effective Date**. DocJacket lays out every key date and task so you can check them before a real deal uses the Playbook.

![Test template panel laying out a Playbook's key dates and tasks against a sample Effective Date](/img/templates/playbook-test-template.jpg)

When it looks right, click **Save**. Changes apply to new deals. Deals already set up don't change.

## Due dates, Needs timing and stacking

This walkthrough covers date rules, fixing tasks that need timing, and adding a second Playbook to a deal.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmx3b5dqg06e9ry22fkq62c1l?embed_v=2"
    title="Playbooks that work: date rules, Needs timing and stacking - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Next

- [Your First Transaction](../getting-started/your-first-transaction.mdx) — use your Playbook on a real deal
- [Playbook builder reference](./timeline-templates.md) — every builder setting in detail
