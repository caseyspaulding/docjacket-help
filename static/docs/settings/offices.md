---
sidebar_label: Offices
sidebar_position: 5
description: Manage DocJacket office locations, states, members, approved forms, branding, and compliance defaults.
---

<!-- Canonical: https://help.docjacket.com/docs/settings/offices -->
<!-- Source: docs/settings/offices.md -->

# Offices

Offices let brokerages and teams manage location-specific configuration. Set up an office for each brokerage location, then give each office its own states, members, branding, approved forms, and signing defaults. This is where you add an office, manage office members, and set per-office defaults.

:::note Can't find **Offices**?
**Offices** is in the **Advanced** group of the Settings menu. Click **Advanced** to open it; the group starts collapsed. Anyone who is not an Owner or Admin sees the Advanced group only when an owner or admin has turned on **Advanced settings** for their role in **Settings > Roles**.
:::

## Creating an office

1. Open **Offices** from the sidebar or from **Settings > Offices**
2. Click **Add Office**
3. Enter the office name and slug
4. Add branding details if needed
5. Save the office

The slug is used for office-specific intake URLs, such as `/intake/{slug}`. The Offices page shows each office as a card with active/inactive status, branding status, state count, member count, and quick actions for opening, editing, managing states, activating/deactivating, or deleting the office.

## Office detail tabs

Inside an office, you can manage:

- **Approved forms** — Office-owned blank PDF templates used for reusable e-signature packets.
- **Members** — Users associated with that office.
- **Branding** — Office-specific display name, logo, accent color, and broker of record.
- **Defaults & compliance** — Signer defaults, reminder settings, broker-approval behavior, and compliance activity.

The office detail header also summarizes approved form count, member count, and configured states. Leaving the **Branding** or **Defaults & compliance** tabs with unsaved edits prompts you before discarding changes.

## Approved forms

The **Approved forms** tab is where an office manages its reusable signing library.

Use it to:

- Upload blank PDF form templates
- Open the field editor
- Save drafts and publish locked versions
- Duplicate similar forms
- Archive forms that should no longer be used for new Signature Requests

See [Approved Form Templates](../documents/approved-form-templates.md) for the full template workflow.

## Branding and broker of record

Use **Branding** to control the office identity shown in signer emails and signing flows:

- Display name
- Logo URL
- Accent color
- Designated broker name
- Designated broker license number

The designated broker fields are required before office-approved e-sign packets can be sent. They also print on signed packet PDFs as the broker footer. If a transaction packet cannot advance because the office is missing its designated broker, fix it on this tab.

## Defaults and compliance

Use **Defaults & compliance** to set:

- Completion CC recipients
- Whether the designated broker must approve after all clients sign
- Default Signature Request expiration
- Default reminder cadence

When broker approval is required, DocJacket adds the designated broker as the final signer on every Signature Request for that office. Broker name and license still live on the **Branding** tab.

## Members

Use **Members** to add existing team members to the office, assign their office role, activate or deactivate their access, or remove them from the office.

Available office roles are:

- **OfficeAdmin**
- **Coordinator**
- **Viewer**

### Adding a member: "No matching team members" or "not found"

Only people who are already on your team can be added to an office. **Add member** does not create a person and does not send an invitation. If the person you want isn't on your team yet, invite them first (see [User Management](./user-management.mdx)), then come back to the office.

To add someone to an office:

1. Open the office and go to the **Members** tab.
2. Click **Add member**. A drawer opens.
3. In **Team member**, start typing a name or email. The search starts after two characters.
4. Click the person, choose their office role, and click **Add to office**.

If the search says **No matching team members**, check these:

- **They haven't accepted their invitation.** The search lists only active team members. Someone whose invitation is still pending does not appear until they accept it.
- **They are already in this office.** People already on the office's **Members** tab are hidden from the search.
- **The spelling.** The search matches part of the name or the email address, so try the email.

If there is no **Add member** button, the **Members** tab shows a note that adding, changing or removing members needs a workspace Owner or Admin. Ask one of them to add the person.

If a page says **Office not found or you don't have access**, the office link isn't one of your organization's offices, or you don't have access to it. Go back to **Offices** and open it from the list.

## States

Use **Manage States** to select the states where an office operates and choose a primary state when applicable.

## Tips

- Create separate offices when branding, approved forms, or compliance defaults differ.
- Keep office members current so requests and forms route correctly.
- Set the designated broker before testing form packets.
- Publish templates before expecting them to appear in a transaction's **Forms & signatures** flow.
