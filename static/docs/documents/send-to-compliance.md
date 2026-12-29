---
title: Send a Deal to Your Compliance System
sidebar_label: Send to Compliance
sidebar_position: 12
description: Have Sofia file a deal in dotloop, SkySlope, KW Command or another website you sign in to while you watch, bring documents from a dotloop loop into the deal, or download or email a labeled document bundle.
---

<!-- Canonical: https://help.docjacket.com/docs/documents/send-to-compliance -->
<!-- Source: docs/documents/send-to-compliance.mdx -->

# Send a Deal to Your Compliance System

If your brokerage files every deal in dotloop, SkySlope or KW Command, the **Send to compliance** button on a deal's **Documents** tab handles it. It has two choices:

- **Have Sofia file it.** Sofia opens your compliance system in a browser you can watch, and enters the deal, its people and its documents. She can also work on another website you sign in to, such as BoldTrail, with limits: see [What works today](#what-works).
- **Download or email a bundle.** DocJacket relabels the deal's documents to match the system's checklist and gives you a ZIP, or opens an email with it.

## Who can use it {#availability}

**Have Sofia file it** is a pilot. It is available to organizations in the early-access pilot, and only on a paid plan. If it isn't turned on for your organization, you won't see it in the menu. Contact support to ask about joining the pilot.

**Download or email a bundle** doesn't depend on the pilot. If your organization has no export destinations turned on, the drawer says so.

You need permission to edit the deal. Read-only seats don't see the **Send to compliance** button.

## What works today {#what-works}

- **dotloop** is the furthest along. Sofia's steps for it have been tested from start to finish.
- **SkySlope** is early. Sofia has worked on real files there, and she often leaves details for you to finish.
- **KW Command** is early. Sofia's steps for it haven't been tried on a real file.
- **BoldTrail and other websites.** If your system isn't one of these three, Sofia can still work on the website you sign in to, such as BoldTrail BackOffice (formerly Brokermint). The first time, she asks for its address. She enters the deal's details and people. She doesn't upload documents, and you confirm the record before she writes. When she creates a BoldTrail transaction, she types the names, phone numbers and emails of the lender, title contacts, agents and clients into its form; in a transaction that is already open, she adds people by name and role only. In BoldTrail she fills in part of the new transaction and leaves the rest for you: she hasn't completed a BoldTrail file from start to finish. <!-- until: docjacket-v3#10262 -->
- For every system except dotloop, the drawer tells you the steps are new and asks you to watch closely and take control if anything looks off.
- **Bring documents** works with dotloop only.

## Have Sofia file a deal {#file-a-deal}

1. Open the deal and go to the **Documents** tab.
2. Click **Send to compliance**, then **Have Sofia file it**. A drawer opens.
3. **Pick the system, if asked.** If DocJacket doesn't know which system this deal files in, it asks. Choose the system, then choose the agent or brokerage to save it on, so you aren't asked next time. You can type an account name if that agent or brokerage uses more than one (for example, a team account). Leave it empty for your main account. Click **Save and continue**.
4. **Say yes once.** The first time you use a system, DocJacket explains that your sign-in is kept in a browser DocJacket runs for you, so you don't sign in every time. Click **Accept and start**. You can disconnect anytime.
5. Click **File this deal in** your system (for example, **File this deal in dotloop**).
6. **Watch and sign in.** The browser shows live in the drawer, with a colored border. Blue means Sofia is working, amber means it's your turn, and green means she's finished. The first time, the system asks you to sign in. Sofia never types your password. She asks you to, and waits. If the site shows an "are you human" check, complete it too, then click **I'm done, give control back**.
7. Sofia finds this deal's loop (or file, or transaction) in your system, or asks before creating one. She enters the details, people and documents. On a website other than dotloop, SkySlope or KW Command, she doesn't upload documents.
8. When she's done, **review it in your system and press Submit yourself.** Sofia never presses Submit.

### Stay in control {#control}

- **Take control** hands the browser to you. Click **I'm done, give control back** when you're finished.
- **Stop** ends the run.
- Type into the box under the chat to message Sofia. When she asks a question, the box reads **Answer Sofia**.
- **Pop out** opens the live browser in its own window.
- Closing the drawer while Sofia is working asks whether to stop her.

### Disconnecting {#disconnect}

On the first screen of the drawer, click **Disconnect** your system (for example, **Disconnect dotloop**) and confirm. The saved sign-in is deleted and you sign in again next time.

## Bring documents from dotloop {#bring-documents}

Use this to pull a loop's documents into the deal.

1. Open the deal's **Documents** tab, click **Send to compliance**, then **Have Sofia file it**.
2. Click **Bring documents from dotloop**.
3. Sofia opens the loop and downloads each document that isn't on the deal yet. Nothing in dotloop changes.
4. When the run finishes, the drawer says how many documents she brought and how many she skipped. Click **See them on the Documents tab**.

The documents arrive:

- **Uncategorized**, so you can file them yourself.
- **Not on the client portal.**
- With a note that starts **Brought from dotloop by Sofia**.

Run it again later and Sofia skips documents that are already on the deal. One run brings at most 60 documents. If any can't be brought, the drawer says how many, and the chat says why.

## Download or email a bundle {#bundle}

This was the **Export bundle** button. It now lives under **Send to compliance**. The bundle is for dotloop, SkySlope and KW Command only. KW Command is a ZIP download only.

1. On the **Documents** tab, click **Send to compliance**, then **Download or email a bundle**.
2. Choose where the documents are going and click **Continue**.
3. Review the list. Each file has a label for that system's checklist. Fix any that say **needs a label**, and untick files you don't want to send.
4. Click **Download ZIP**. For systems that take documents by email, click **Open email…** instead. **Download ZIP** is still there as a backup.

This 36-second video builds a bundle for SkySlope, checks each file's label, and downloads or emails it.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/oUNSuaI9qdY?rel=0"
    title="Compliance: download or email a bundle - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Other toolbar actions {#toolbar}

The **⋯** menu (**More document actions**) next to **Send to compliance** holds **Batch Rename** and **Refresh**. See [Renaming all documents at once](./uploading-documents.mdx#renaming-all-documents-at-once-batch-rename).

## Related

- [Meet Sofia, Your AI Assistant](../ai-features/ask-ai-assistant.mdx)
- [Uploading Documents](./uploading-documents.mdx)
- [Importing deals from SkySlope](../getting-started/importing-deals-from-skyslope.mdx)
