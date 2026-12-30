---
sidebar_label: Documents Needed
sidebar_position: 4
description: Track required transaction documents, link received uploads, apply document templates, and spot overdue or blocking items.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/audit-mode -->
<!-- Source: docs/documents/audit-mode.mdx -->

# Documents Needed

The **Documents Needed** checklist shows which files are required for a transaction and whether each one has been received.

You will find it on the transaction's **Documents** tab, above the document file list (**All Documents**). The header can be collapsed or expanded, and it shows summary chips when required documents exist.

![Documents Needed checklist above the document file list](/img/documents/transaction-documents-tab.png)

## What the checklist shows

The checklist can show:

- Required document name
- Received checkbox
- Due date
- Blocking status
- Received count
- Overdue count
- Blocking-missing count
- Linked uploaded file, when one exists

Open the checklist's options menu (the button in the header titled "Documents Needed options") and choose **Sort A-Z** or **Custom order** to switch between alphabetical sorting and your own order. Custom order is saved, while alphabetical mode is best when you just need to scan by name.

## Add or apply requirements

You can build the list in two ways:

- **Apply a document list** - in the same options menu, choose a reusable required-documents list. See [Required Documents Lists](../templates/required-documents-lists.md)
- **Add required document** - add one required document directly on the transaction

Required documents also appear in Transaction Summaries, so keeping this checklist current improves status reporting.

## Link or upload received files

For each required document, you can:

- Check it off as received
- Link it to an existing upload
- Upload a file directly into that required-document row
- Review linked upload history when more than one file has been attached, with the newest file marked as the latest version
- Remove the requirement if it no longer applies

Uploading from the checklist is best when a file satisfies a specific placeholder, because DocJacket links the new file to that requirement immediately. If the transaction has a linked Google Drive folder, linked uploads can also show an **Open in Drive** shortcut.

## Row details

Click the chevron at the end of a required-document row (its tooltip reads "Details - received file, request, due date, note") to open the row's details panel. Only one row's details are open at a time. It has these parts:

- **Received file** - the linked file, with **Change...** to link a different one. When no file is linked it shows **No file linked** and **Link existing upload**.
- **Needed from** - the person the row is needed from, with a **Date requested** field under it (see below).
- **Due date & side** - when the document is due and which side it belongs to.
- **Fully executed** - whether the received copy has been confirmed as fully signed.
- **Internal note** - a note for your team that is never shown to clients. For example: "Sent to escrow 6/28 - waiting on buyer signature".

At the bottom of the panel, **Track revisions** starts a revision counter and **Remove requirement** deletes the row after asking you to confirm.

## What each control on a row does {#row-controls}

Who sees what: everything in this list is visible only to your team, except **Needed from**, which also puts the row (its name and due date, nothing else) on that one person's portal. The sent date, the note, the side and the category are never shown on a portal.

- **Received tick** (the checkbox at the left of the row) - marks the row received without a file, or unticks it. A received row leaves the **Documents needed from you** card on the agent's portal.
- **Upload** (the icon at the right of the row, titled "Upload file for" and the document's name) - sends a file straight into this row and counts it received.
- **Link** (shown when you point at the row) and **Link existing upload** (in the details) - attach a file that is already on the deal, chosen from **Select document...**.
- **+ sent** and **Sent** with a date - the date you asked the other side for it. Click the date to change it. The same date is the **Date requested** field in the details.
- **+ due date** and **Due** with a date - when you need it by. An overdue date shows in red. If the row is needed from someone, the due date also shows on their portal.
- **Needed from** (in the details) - who you are waiting on. The name then shows on the row as "from" and the name. See [Say who a document is needed from](#needed-from).
- **+ fully executed** and the **Fully executed** chip - your confirmation, on a received row, that every required signature, initial and date is in place. Click the chip to undo it. When a file arrives as a completed DocuSign envelope, the row offers **Mark fully executed** for you to confirm; it does not set it by itself.
- **Internal note** (in the details) - what you want to remember about the row. Never shown to clients or agents.
- **N/A** - the row doesn't apply to this deal. It keeps the row but takes it out of the progress count; you can undo it from the **Doesn't apply** list at the bottom of the checklist.
- **#** counter with minus and plus buttons - revision number for a document that gets amended. Use the minus button at #1 to stop tracking revisions.
- **For: ...** (on the **Documents** tab, next to a file in the file list) - the Documents Needed row that file is filed against. A file not filed against any row shows no label.

## Say who a document is needed from {#needed-from}

Open the row's details and choose a person in **Needed from**. The choices are the people on the deal, each as a name and role, and **Not assigned** clears it. When the deal has no named people, the panel says "Add people to the deal to pick who it's needed from".

What it does:

- The row shows "from" and the person's name for your team.
- Sofia names that person when she tells you what is missing.
- If the person has a portal link that identifies them, their portal shows a **Documents needed from you** card listing the row's name and due date (marked **Overdue** when it is past). A general link that does not identify one person shows no card. The card drops the row once it is received or marked **N/A**.
- On an agent's portal the card also shows the deal's email address with a copy button and the line "Email them to this address and they are filed on the deal." Anyone else sees "Send them to your coordinator."

Setting **Needed from** does not send an email. To ask for the document, see below.

## Request a document so it tracks

DocJacket tracks a request by the date you record. To request a document from the other side and have it show on the checklist:

1. Send the request. Email it from the deal's **Email** tab or use an email template.
2. On the requirement's row, click **+ sent** and pick the date you sent it.
3. The row now reads **Sent** with that date. Click it any time to change the date.
4. Open the row's details panel. **Needed from** shows the same date in **Date requested**.

An email you send yourself does not fill the date in. When Sofia or a connected assistant requests documents for rows on the list, each row shows **Last requested** with the date once the email has been sent.

Two more tracking tools sit on the row and header:

- A revision counter (shown as `#` and a number, with minus and plus buttons) for documents that get amended, such as an addendum or counter offer. Use the minus button at #1 to stop tracking revisions.
- **Copy waiting-on list** in the checklist's options menu, which copies a "still waiting on" list, with the dates sent, so you can paste it into a message to the other side.

## Assign a missing document to an agent {#assign-missing-document}

To get a missing document from an agent on their file and keep track of it:

1. **Say who it is needed from.** On the missing document's row, open the details and choose the agent in **Needed from**. The row now reads "from" and the agent's name, and the agent's portal shows it under **Documents needed from you** with the deal's email address.
2. **Ask for it.** Email the agent from the deal's **Email** tab, or choose **Copy waiting-on list** in the checklist's options menu and paste the "still waiting on" list into your email. Then click **+ sent** on the row and pick the date.
3. **Put it on the agent's to-do list (optional).** The task route is for anything that is not a document, or when you want a to-do on the agent's list as well. On the deal's **Tasks** tab, add a task such as "Send the MLS Detail Sheet", open it, and choose the agent in **Assigned to**. The task appears on the agent's own portal link marked **For you**, and they can mark it done. See [Assign a task to a buyer, seller or agent](../tasks/assign-tasks-to-parties.md).
4. **Let the agent send the file.** The agent portal has no upload button. The agent emails the file to the deal's address shown on the card (or under **Email documents to this deal** when nothing is needed from them); attachments emailed there are filed on the deal. See [DocDrop](./docdrop.mdx).
5. **Check it off.** When the file arrives, upload it into the row, link it with **Change...** or **Link existing upload**, or tick the received checkbox.

The task and the Documents Needed row aren't linked: completing the task doesn't mark the document received, and receiving the document doesn't complete the task. A task assigned to the agent shows on that agent's own portal link; **Internal note** is never shown to them.

## When a received document is wrong

A document can arrive with missing signatures, a wrong address, or the wrong version. To record the problem and ask for a corrected copy:

1. In the document file list on the **Documents** tab, set the file's status to **Rejected** or **Revision Requested**. See [Document Settings](../settings/document-settings.md#set-a-status-on-a-document).
2. On the requirement's row in Documents Needed, untick **Received**. This unlinks the file and moves the requirement back to Not Started. The file itself stays in the file list.
3. Write what is wrong in the requirement's **Internal note**, for example "Lead-based paint disclosure missing buyer signatures".
4. Email the other side to request a corrected copy, then click **+ sent** and record the date.
5. When the corrected copy arrives, upload it into the same row. Linked upload history keeps the earlier versions.

DocJacket does not have a "flag" button that writes a note to the deal. Setting a status to Rejected does not note the deal, email the other party, or reopen the requirement either, so the **Internal note** is where you record what is wrong. The review screens that show warnings about an uploaded document are described in [AI Data Extraction](./ai-data-extraction.mdx#warnings-on-the-review-screen).

## Does uploading check items off automatically?

A required document counts as received when a file is uploaded into its row, when a file is linked to it, or when you tick its received checkbox. Sofia can also put a file you upload on its row.

When a file's name plainly matches one open row, and no other file or row fits, Sofia puts it on that row within a few minutes and notes it in the deal's Activity. She does not do this when the names only partly match, when the file looks like another kind of document, or when the row already has a file, was ticked by hand or doesn't apply. Those files stay off the checklist until you confirm a suggested match or link them yourself. [Which files this covers, and when she only offers](./uploading-documents.mdx#does-uploading-a-document-check-off-documents-needed).

If she put a file on the wrong row, untick **Received** on that row. The file stays on the deal and she will not put it back.

When DocJacket classifies other uploads and some look like they belong to open checklist rows, a banner appears above the checklist: it says how many uploaded documents look like they belong to this checklist, with **Review & file** and **Skip for now** buttons.

There is no setting that marks a task complete when a file is uploaded. To complete a task, complete it on the task.

## Why this matters

For TCs managing dozens of files per transaction, it's easy to lose track of what's been collected and what's still outstanding. Documents Needed gives you a clear picture so you can:

- Follow up on missing documents before they hold up closing
- Verify everything is in order before the closing date
- Generate a document status report for your team or clients
