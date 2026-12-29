---
sidebar_label: Brokerages & teams
sidebar_position: 5
description: Add brokerages and teams in DocJacket, give each its own members, agents, branding, states, and compliance defaults.
---

<!-- Canonical: https://help.docjacket.com/docs/settings/offices -->
<!-- Source: docs/settings/offices.md -->

# Brokerages & teams

**Brokerages & teams** (the page used to be called Offices) is where you set up the brokerages and teams you work for. Each one has its own members, agents, branding, states, and signing defaults. A team sits under its brokerage, so you can run several brokerages, or a brokerage with teams, in one workspace.

:::note Can't find **Brokerages & teams**?
**Brokerages & teams** is in the **Advanced** group of the Settings menu. Click **Advanced** to open it; the group starts collapsed. Anyone who is not an Owner or Admin sees the Advanced group only when an owner or admin has turned on **Advanced settings** for their role in **Settings > Roles**.
:::

## Adding a brokerage or team

1. Open **Brokerages & teams** from **Settings > Advanced**
2. Click **Add brokerage or team**
3. Enter the **Name** and **Slug**
4. If this is a team, pick its brokerage in **Part of brokerage**. Leave it on **None (this is a brokerage)** for a brokerage
5. Set a **Brand Color** and **Logo URL** if you want them. **Logo URL** takes a link to an image that is already on the web (starting with `https://`), not a file. The form has no file upload. To get a link, copy the image address of your logo from your website (right-click the logo and choose the copy-image-address option in your browser), or use the address of the image from wherever you host it, and paste it into **Logo URL**.
6. Click **Create**

The slug is used for intake URLs, such as `/intake/{slug}`.

**Part of brokerage** appears only for an Owner or Admin, and only once you already have another brokerage to put the team under. A brokerage that already has teams under it cannot itself be part of another brokerage.

Each brokerage or team shows as a card with its Active or Inactive status, a **Team in** line naming its brokerage when it is a team, its intake path, and its state and member counts. The icon buttons on a card open it, edit it, manage its states, deactivate or activate it, or delete it. Editing needs an Owner or Admin, or an owner can switch on **Allow team members to edit Playbooks and settings** under **Settings > Organization**.

## Tabs inside a brokerage or team

Click a card to open it. Its tabs are:

- **Members** — Workspace users who have access to this brokerage or team.
- **Branding** — Display name, logo, accent color, and broker of record.
- **Defaults & compliance** — Signer defaults, reminder settings, broker-approval behavior, and compliance activity.
- **Agents** — The agent contacts that belong to it. See [Adding an agent](#adding-an-agent).

The header summarizes the member count and configured states. With unsaved **Branding** or **Defaults & compliance** edits, DocJacket asks before you switch tabs, open another page, or close or reload the browser tab. If a save is still running, the page waits for it before you leave.

## Office forms

PDF form templates are not on the office itself. They are under **Templates > PDF Forms**. Use the office picker there to see or upload one office's forms.

See [Approved Form Templates](../documents/approved-form-templates.md) for the full template workflow.

## Branding and broker of record

Use **Branding** to control the identity shown in signer emails and signing flows:

- Display name
- Logo
- Accent color
- Designated broker name
- Designated broker license number

The designated broker's name and license number print on signed packet PDFs as the broker footer. You can send packets without them; the PDFs then have no broker footer, and the Certificate of Completion leaves the broker and license out.

To remove the broker's name or license number, empty that box and click **Save**.

## Defaults and compliance

Use **Defaults & compliance** to set:

- Completion CC recipients
- Whether the designated broker must approve after all clients sign
- Default Signature Request expiration
- Default reminder cadence

When broker approval is required, DocJacket adds the designated broker as the final signer on every Signature Request for that brokerage or team. Broker name and license still live on the **Branding** tab.

## Members

Use **Members** to give an existing workspace user access to this brokerage or team, set their role, activate or deactivate their access, or remove them.

Available roles are:

- **OfficeAdmin**
- **Coordinator**
- **Viewer**
- **Leader** — Can view this brokerage's or team's deals, read-only. A brokerage leader also sees its teams' deals.

### Adding a member: "No matching team members" or "not found"

Only people who are already on your team can be added. **Add member** does not create a person and does not send an invitation. If the person you want isn't on your team yet, invite them first (see [User Management](./user-management.mdx)), then come back.

To add someone:

1. Open the brokerage or team and go to the **Members** tab.
2. Click **Add member**. A drawer opens.
3. In **Team member**, start typing a name or email. The search starts after two characters.
4. Click the person, choose their **Role**, and click **Add to brokerage** (or **Add to team**).

If the search says **No matching team members**, check these:

- **They haven't accepted their invitation.** The search lists only active team members. Someone whose invitation is still pending does not appear until they accept it.
- **They are already in this brokerage or team.** People already on the **Members** tab are hidden from the search.
- **The spelling.** The search matches part of the name or the email address, so try the email.

If there is no **Add member** button, the **Members** tab shows a note that adding, changing or removing members needs a workspace Owner or Admin. Ask one of them to add the person.

If a page says **Brokerage or team not found, or you don't have access**, the link isn't one of your organization's brokerages or teams, or you don't have access to it. Click **Back to Brokerages & teams** and open it from the list.

## Adding an agent {#adding-an-agent}

**Add member** and **Add agent** are different. A member is a person who logs in to your workspace. An agent is an agent contact (someone you do deals with) that you place in a brokerage or team, so their new deals match it.

To add an agent:

1. Open the brokerage or team and go to the **Agents** tab.
2. Click **Add agent**. A drawer opens.
3. Start typing in **Agent contact**. It searches your contacts by name or email.
4. Click the contact. If the agent is already in another brokerage or team, a **Moves from** note naming it appears, because an agent belongs to one brokerage or team.
5. Click **Add**.

To take an agent out, open the menu at the end of their row and choose **Remove**.

The **Agents** tab is for Owners and Admins. It appears only when your workspace has two or more active brokerages or teams, or when this one already has agents. A workspace with a single brokerage doesn't show it.

## States

Use the **Manage States** button on a brokerage's or team's card to select the states where it operates and choose a **Primary State**, then click **Save States**.

## Tips

- Create separate brokerages or teams when branding, PDF forms, or compliance defaults differ.
- Keep members current so requests and forms route correctly.
- To have the broker footer on form packets, set the designated broker's name and license number first.
- Publish templates before expecting them to appear in a transaction's **Forms & signatures** flow.
