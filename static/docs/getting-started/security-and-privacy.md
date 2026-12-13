---
sidebar_label: Security & Privacy
sidebar_position: 7
description: How DocJacket protects your transactions, documents, and client data — encryption, hosting, access controls, backups, and your privacy rights.
---

<!-- Canonical: https://help.docjacket.com/docs/getting-started/security-and-privacy -->
<!-- Source: docs/getting-started/security-and-privacy.md -->

# Security & Privacy

**Is DocJacket secure? Are my documents safe?** Yes. Real estate transactions carry sensitive client, document, and financial information, so keeping your documents and client data secure is core to how DocJacket is built. Your documents are encrypted, access is controlled, and your data stays private — DocJacket is a secure system for storing and sharing transaction documents.

This page summarizes how DocJacket keeps your documents and data secure and private; the full, authoritative details live on the [Security](https://www.docjacket.com/security) and [Privacy Policy](https://www.docjacket.com/privacy) pages.

## How DocJacket keeps your documents and data secure

- **Encryption everywhere.** All data is encrypted **in transit with TLS 1.3** and **at rest with AES-256**.
- **Enterprise-grade hosting.** Servers are located in the **United States** on enterprise-grade cloud infrastructure.
- **Isolated per organization.** Each organization's data is separated at the database level — your data is never mixed with another org's.
- **Role-based access.** A team member's role controls what they can change, such as settings, billing, and the team; Viewers are read-only. By default everyone on your team can see every deal in your organization, and Owners and Admins can limit chosen roles (Transaction Coordinator, Agent, Assistant, Viewer, Broker) to only the deals those members are on. See [Understanding Roles](./understanding-roles.mdx).
- **Automatic backups.** The database is backed up every night to a provider separate from the application server. Daily backups are kept for **30 days**, weekly backups for **90 days**, and monthly backups for **12 months**. Backups are full nightly copies, not minute-by-minute (point-in-time) recovery.
- **Archive copies.** When your office has compliance archival on, closing a deal writes a copy of it and its documents with a content hash, so DocJacket can show the copy has not changed. DocJacket will not delete a sealed deal or its documents. See [Audit Mode](../documents/audit-mode.mdx).
- **Secure billing.** Payments are handled by a **PCI DSS Level 1** certified payment provider — DocJacket never stores full card numbers.
- **Ongoing testing.** DocJacket performs annual penetration testing and commits to breach notification within 24 hours to affected users.

## Signing in and two-step verification

DocJacket has no password of its own. You sign in one of three ways: with your Google account, with your Microsoft account, or with a one-time sign-in link sent to your email address. A sign-in link works once and expires after 15 minutes.

**Does DocJacket have two-factor authentication (MFA)?** DocJacket does not add its own second sign-in step, and it does not require one. When you sign in with Google or Microsoft, the two-step verification you have turned on for that account applies. A sign-in link can be sent to your email address whichever way you usually sign in, so turn on two-step verification for your email account as well.

## What DocJacket does *not* do

DocJacket does **not** sell your data, share it with third parties for their own marketing, use it to train AI models, or access your account without authorization.

DocJacket's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## Your data and your clients' data

- **Document sharing is controlled by you.** Client and agent access happens through [portal links](../client-portal/index.mdx) you send — recipients see only what you share, without needing a DocJacket account.
- **Sharing with transaction participants** (brokers, escrow/title) happens only with your explicit permission.

## Data retention

- **Active transactions** are retained while the deal is in process.
- **Archived transactions**, including copies of their documents, are kept for **3 years by default**, or the period set in your organization's settings. DocJacket does not delete them automatically when that period ends.
- **If you cancel your subscription**, nothing is deleted. Your deals, documents and contacts stay in your account, and you can resubscribe whenever you're ready.
- **If the workspace owner deletes the workspace**, it is paused for **7 days** so they can change their mind, then your account and its data are permanently deleted. Encrypted backup copies are removed on a rolling schedule, so the data leaves our backups within **12 months**. See the [Privacy Policy](https://www.docjacket.com/privacy) for details.

## Your privacy rights

You can request to **access, correct, delete, or export** your data at any time, and opt out of marketing. DocJacket responds to requests within **30 days**, and supports **GDPR** (access, rectification, erasure, restriction, objection, portability) and **CCPA** (disclosure, deletion, do-not-sell) rights.

For privacy requests or questions, contact **privacy@docjacket.com** or **(407) 201-9147**, and review the full [Privacy Policy](https://www.docjacket.com/privacy).

To delete your account and the data in it, see [Delete your account and data](../settings/delete-your-account-and-data.md).

:::note Sharing this with a client
If a client or agent asks whether DocJacket is secure, you can point them to the public [Security](https://www.docjacket.com/security) and [Privacy](https://www.docjacket.com/privacy) pages — they don't need an account to read them.
:::
