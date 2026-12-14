---
sidebar_label: "Workspace admins: trust DocJacket"
sidebar_position: 2.2
description: For Google Workspace administrators. How to mark DocJacket as a trusted app in the Admin console so your team can use Gmail reading and other DocJacket Google features.
---

<!-- Canonical: https://help.docjacket.com/docs/integrations/google-workspace-trust-docjacket -->
<!-- Source: docs/integrations/google-workspace-trust-docjacket.mdx -->

# Ask your Google Workspace admin to trust DocJacket

This page is for the person who administers a Google Workspace organization. It is also the page to send them if you were asked to contact your admin.

## Who this is for

People whose email is on a company domain managed by Google Workspace. Personal @gmail.com and @googlemail.com accounts have no admin, so this page does not apply to them. They continue past Google's warning; see [Let Sofia read your Gmail (beta)](./gmail-reading-beta.mdx).

## What trusting changes

Trusting an app is an Admin console setting that decides what the app may access for your organization's users. See Google's [Control which apps access Google Workspace data](https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data).

- DocJacket can use the Gmail permission even if your organization restricts which apps may reach Gmail and other restricted Google services. Google's page says a Trusted app can access all Google services, both restricted and unrestricted.
- Google also treats a Trusted app as an internal application for your organization. See Google's [OAuth app state overview](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview). That page also says trusting an unverified external app is generally discouraged, so decide whether it fits your organization's policy.

Trusting DocJacket does not make anyone's mail readable. DocJacket reads a mailbox only after its owner turns on **Let Sofia read this inbox**.

## Steps for the admin

You need the **Service Settings** administrator privilege.

1. Sign in to the [Google Admin console](https://admin.google.com).
2. Go to **Menu > Security > Access and data control > API controls**.
3. Click **Manage App Access**.
4. Next to **Configured apps**, click **Configure new app**.
5. Enter DocJacket's OAuth client ID, then click **Search**:

   ```
   DOCJACKET_GOOGLE_CLIENT_ID_PLACEHOLDER
   ```

6. Click DocJacket in the search results.
7. For **Scope**, leave the top organizational unit selected to cover everyone, or choose the organizational units that should have access. Click **Continue**.
8. For **Access to Google data**, choose **Trusted**. Click **Continue**.
9. Review the settings and click **Finish**.

Google says changes can take up to 24 hours but typically happen more quickly. Google may change the wording on its pages; its [Admin console instructions](https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data) are the current version.

## A note to send your admin

> DocJacket is the transaction-coordination app our team uses. We would like you to mark it as a trusted app in the Google Admin console. Its OAuth client ID is `DOCJACKET_GOOGLE_CLIENT_ID_PLACEHOLDER`. The steps are at https://help.docjacket.com/docs/integrations/google-workspace-trust-docjacket

## Sources

- [Control which apps access Google Workspace data](https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data) (Google Workspace Admin Help)
- [OAuth app state overview](https://developers.google.com/identity/protocols/oauth2/production-readiness/overview) (Google for Developers)
- [Unverified apps](https://support.google.com/cloud/answer/7454865) (Google Cloud Help)
