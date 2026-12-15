---
sidebar_label: "Microsoft 365 admins: approve DocJacket"
sidebar_position: 3.2
description: For Microsoft 365 administrators. What DocJacket asks Microsoft for, and how to approve it for your organization or through the admin consent workflow.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/microsoft-365-admin-approval -->
<!-- Source: docs/integrations/microsoft-365-admin-approval.mdx -->

# Approve DocJacket for your Microsoft 365 organization

This page is for the person who administers a work or school Microsoft 365 tenant. Personal Microsoft accounts such as outlook.com have no admin and do not need this page.

## Why your user was asked to contact you

DocJacket shows "Need admin consent. Please ask your admin." when Microsoft tells a user their organization does not let them approve the app themselves. In Microsoft Entra that is a user consent setting: either user consent is not allowed, or it is allowed only for apps from verified publishers and for permissions you classified as low impact. See Microsoft's [Configure how users consent to applications](https://learn.microsoft.com/entra/identity/enterprise-apps/configure-user-consent).

## What DocJacket asks for

The app is called **DocJacket** and is publisher-verified by Microsoft. Its client ID is `401fc9d0-7b0c-48d8-8691-992b8340fff2`. These are delegated permissions, so DocJacket acts only as the signed-in user. DocJacket asks Microsoft for each permission at the moment a person connects that feature (incremental consent), so what a person sees depends on what they connect. The list below is what DocJacket's code requests; the permissions listed on the app's registration in your admin center may differ. Microsoft's [permissions reference](https://learn.microsoft.com/graph/permissions-reference) lists each as not requiring admin consent, but your organization's own consent settings can still require an administrator, which is why this page exists.

| When | Permission | Microsoft's description | Admin consent required (Microsoft's reference) |
|---|---|---|---|
| Sign in with Microsoft | `User.Read` | Sign in and read user profile | No |
| Connect Outlook Mail | `Mail.Send` | Send mail as a user | No |
| Connect Outlook Mail | `User.Read` | Sign in and read user profile | No |
| Let Sofia read this inbox (one mailbox, the owner approves) | `Mail.Read`, plus the Outlook Mail permissions above | Read user mail | No |
| Connect Outlook Calendar | `Calendars.ReadWrite` | Have full access to user calendars | No |
| Connect OneDrive | `Files.ReadWrite` | Have full access to user files | No |
| Any connection except sign-in | `offline_access` | Maintain access to data you have given it access to | No |

DocJacket never asks for permission to change or delete mail (`Mail.ReadWrite`).

**DocJacket reads a mailbox only after its owner approves Microsoft's permission screen.** If your organization needs an administrator to approve the app first, the mailbox still connects for sending, and reading waits until the owner clicks **Let Sofia read this inbox** and approves that screen. Each person can turn reading off for their own mailbox. For what is read and kept, see [Let Sofia read your Outlook inbox](./outlook-mail-reading.mdx).

## Option 1: approve for your organization

Roles that can do this for delegated Microsoft Graph permissions: Cloud Application Administrator, Application Administrator or AI Administrator (a Privileged Role Administrator can too).

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Go to **Entra ID > Enterprise apps > All applications** and open **DocJacket**.
3. Go to **Security > Permissions** and click **Grant admin consent**.

DocJacket appears in Enterprise apps only after someone in your tenant has connected it. If it is not listed, an admin can open this address in a browser, replacing `your-domain.com` with your tenant's domain:

```
https://login.microsoftonline.com/your-domain.com/adminconsent?client_id=401fc9d0-7b0c-48d8-8691-992b8340fff2
```

Granting consent for the organization lets all users in it use the app, unless you require user assignment. See Microsoft's [Grant tenant-wide admin consent](https://learn.microsoft.com/entra/identity/enterprise-apps/grant-admin-consent).

## Option 2: approve requests in the admin consent workflow

If you would rather review each request, turn on the workflow once:

1. A Global Administrator opens **Entra ID > Enterprise apps > Consent and permissions > Admin consent settings**.
2. Turn on **Users can request admin consent to apps they are unable to consent to** and choose the reviewers.

After that, a blocked user can send a request. Reviewers open **Enterprise apps > Activity > Admin consent requests > My Pending**, choose **DocJacket**, and select **Review permissions and consent**. See Microsoft's [Configure the admin consent workflow](https://learn.microsoft.com/entra/identity/enterprise-apps/configure-admin-consent-workflow) and [Review admin consent requests](https://learn.microsoft.com/entra/identity/enterprise-apps/review-admin-consent-requests).

## Remove the approval

Open **Enterprise apps > DocJacket** in the Entra admin center and review or remove its permissions. Users can also remove their own access at [myapps.microsoft.com](https://myapps.microsoft.com). Removing it stops DocJacket sending from, and reading, Outlook mailboxes in your tenant.
