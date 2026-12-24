---
title: Add the agents you coordinate for
sidebar_label: Your client agents
sidebar_position: 3
description: Transaction coordinators add the agents they manage transactions for as contacts, not team members. Add one agent, import many, and set each agent's default TC fee and coordinator.
---

<!-- Canonical: https://help.docjacket.com/docs/contacts/add-your-client-agents -->
<!-- Source: docs/contacts/add-your-client-agents.mdx -->

# Add the agents you coordinate for

If you're a transaction coordinator, the agents whose deals you manage (your client agents, or "my agents") are added as **contacts**, not team members. Team members are the people who log in to your account; the agents you coordinate for don't need a login or a seat.

This page covers adding the agents you manage transactions for, and where each agent's own settings live: a default TC fee, an assigned TC, and a fallback coordinator for agents you haven't assigned.

## Add one agent

1. Click **Contacts** in the sidebar.
2. Click **New Contact**. If you don't see it, ask your account owner for edit access.
3. Open the **Contact Type** dropdown (it starts on **Other**) and choose **Agent** (or your own agent type, if your account renamed the types).
4. Enter the name, email, phone, brokerage (in **Organization**), and **License #**.
5. Click **Create Contact**.

## Add many agents at once

1. On the **Contacts** page, click **Import**.
2. Upload a CSV file (up to 5 MB). Coming from Google Contacts? Export them as a Google CSV first (see [Managing Contacts](./managing-contacts.mdx#importing-contacts)).
3. In the column-mapping step, map your type column to **Contact Type** and use the value `Agent` for your agents.

See [Managing Contacts](./managing-contacts.mdx) for the rest of the import flow.

## Add an agent while working on a deal

1. Open the deal and click the **Contacts** tab.
2. Click **Add Contact**.
3. Pick the agent, or click **Create New Contact** to add someone new.
4. Choose their role, such as **Buying Agent** or **Listing Agent**.
5. Click **Add Contact**.

An agent shows up as one of your client agents once they are your side's agent on a deal, or once you've saved a fee or a coordinator for them.

## Set a default TC fee for one agent

A client agent's default TC fee replaces your standard [default TC fee](../settings/transaction-configuration.md#default-fees-your-default-tc-fee) on new deals where that agent is on your side. Leave it blank to use your default.

There are two places to set it:

- **On the contact:** open the agent from **Contacts**, stay on the **Overview** tab, and edit **Default TC fee for new deals ($)** in the **Custom Fields** card. Owners and admins can edit it.
- **On a deal:** open the deal, click **Calculators**, then **Agent Net**. Pick the agent in the **Agent** dropdown, enter **Default TC fee for new deals ($)**, and click **Save fee structure to agent**.

Existing deals stay as they are. A fee you typed, edited, invoiced, or got paid on is never changed.

## Choose who coordinates an agent's deals

**For one agent:** open the agent's contact page and click the **Agent Portal** tab. This tab appears once the contact's type is Agent. In the **Assigned TC** card, pick a team member. Intake form submissions from this agent then create deals assigned to that person.

**For every agent you haven't assigned:** go to **Settings > Default Contacts** and pick someone under **Coordinator for agents you haven't assigned**. When a deal comes in from an intake form or email and none of its agents has a coordinator, it's assigned to this person. An agent's own coordinator always comes first.

This 73-second video covers an agent's brokerage logo, assigned coordinator and send-from mailbox, plus the default coordinator.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/zJt8_zcYNOg?rel=0"
    title="Set up your agents, brokerages and coordinator defaults - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Let Sofia set it up

The setup assistant (**Set up with Sofia**) can set an agent's default TC fee or coordinator for you, and you approve each change. It doesn't add contacts, so add your agents first using the steps above.
