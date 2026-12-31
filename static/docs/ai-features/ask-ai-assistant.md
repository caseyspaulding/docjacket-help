---
title: Meet Sofia, Your AI Assistant
sidebar_label: Sofia, Your AI Assistant
sidebar_position: 7
description: Sofia (formerly Ask AI) is the AI assistant in DocJacket. She can open forms already filled in, prepare changes you approve on a card (tasks, key dates, internal notes and more), build, edit, publish and share an Online Form after you say yes, read a deal's notes and email, check a deal for problems, restore an archived deal, write email templates, and help set up your organization. Nothing is saved until you approve it.
---

<!-- Canonical: https://help.docjacket.com/docs/ai-features/ask-ai-assistant -->
<!-- Source: docs/ai-features/ask-ai-assistant.mdx -->

# Meet Sofia, Your AI Assistant

<img src="/img/sofia/sofia-256.png" alt="Sofia's avatar: an illustrated portrait of a woman with long dark hair in a navy blazer, in a blue circle" width="96" height="96" style={{borderRadius: '50%', background: '#078DEE'}} />

Sofia is the AI assistant inside DocJacket. She used to be called **Ask AI**; on November 24, 2026 she got her name. Everything Ask AI did, Sofia does.

Open her with **Ask Sofia** at the bottom of the left sidebar, or from the **Help** menu at the top of the page. She answers questions, and she can also do work for you: fill in a form, complete or skip tasks, add a note, change key dates, check a deal for problems, and help set up your organization.

![The bottom of the left sidebar, with the Ask Sofia button showing Sofia's avatar](/img/sofia/ask-sofia-sidebar.png)

![Sofia's panel open on the right, with her avatar, "Hi, I'm Sofia", suggested questions, and the Ask Sofia message box](/img/sofia/sofia-panel.png)

Sofia is an AI, not a person, and she says so if you ask. She never signs an email or text she drafts with her own name: what she writes goes out under your name, after you approve it.

One rule holds for all of it: **Sofia prepares, you approve.** Nothing is saved until you press the form's own button, approve the change on a card, or, for [Online Forms](#online-forms), say yes to the preview in the chat.

This 4-minute video shows Sofia answering a product question and a question about a deal, then preparing a change on a card that you approve, check with **Show me**, and undo.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/U1QhVaeb16k?rel=0"
    title="Meet Sofia, the AI assistant inside DocJacket - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## It opens forms already filled in {#forms-filled-in}

Ask for something you would normally type into a form, and the assistant opens that form with the details filled in. For example:

- *"Add a key date for the home inspection on Nov 20 at 10 AM."*
- *"Invite jane@example.com as a Transaction Coordinator."*
- *"Create a contact for Sam Lee at Example Title, sam@example.com."*

It can fill in these forms:

| Form | Where it opens | The button you press |
|---|---|---|
| The task box | A deal's **Tasks** tab | **Add** |
| **Create New Contact** | A deal's **Contacts** tab | **Create** |
| **Add Key Date** | A deal's **Overview** tab | **Create** |
| **New Contact** | Your contacts | **Create Contact** |
| **Invite Team Member** | **Settings > Team Members** | **Send Invite** |
| **New Email Template** | Your email templates | **Save** |

When the form opens:

- **A note at the top** says how many fields the assistant filled in and which button to press. For example: *"The assistant filled in 4 fields (marked). Check them, then press Send Invite."*
- **Each field it filled is marked** with the words *Filled in by the assistant*. The mark goes away when you change that field.
- **The note says when values may have come from outside your team.** If the assistant had just read something like an email or an uploaded document, the note names it and asks you to check. For example: *"Some values may have come from an email received Nov 9, so check them against the original."* If it read more than three, the note names the first three and adds how many more, such as *"…from a, b, c and 2 more, so check them against the original."*
- **Nothing is saved, sent or invited until you press the form's button.** Change any field first, or close the form to drop it.

### It won't overwrite what you're typing

If the form already has something typed in it, or is still saving, the assistant leaves it as it is. The line under its answer says why the form did not open and shows an **Open it filled in** button. Clear or close the form, or wait for it to save, then press **Open it filled in**.

### A few limits

- **Inviting a teammate** is for owners and admins. The assistant never fills in the Owner role. If your organization is at its team-member limit, it does not open the form; it takes you to **Settings > Team Members**, where you can see and manage your team.
- **A view-only seat** can't open a filled-in form. The assistant tells you so.
- **A form that can't open at all.** If the form never appears, the line under the answer reads "The form did not open, so nothing was filled in." Nothing was changed, so ask again.

## Filling your own form {#filling-your-own-form}

Sofia can fill a form your organization has published under **Templates > PDF Forms**, such as your amendment, addendum, counter offer or listing agreement. Open the deal and ask, for example:

- *"Fill our amendment for this deal."*
- *"Fill our listing agreement for this deal."*
- *"Fill out our form for this deal."* When more than one published form has [boxes for new values](../documents/approved-form-templates.md#boxes-for-new-values), she asks which one you mean.

She fills the form from the deal. Boxes for new values are filled from the deal's open change sheet, which she can make when you tell her what was agreed. Her answer covers:

- What she filled, and where each value came from
- Values to check, such as ones read from an uploaded document that nobody has confirmed
- Blank boxes, including checkboxes, which are yours to complete
- Changes and terms on the change sheet that no box on the form takes

She gives you a link to the deal's **Send for signature** page with that form filled in. Check every box there, type what is missing, and send it yourself. DocJacket does not place those changes and terms on the form: type one into a blank text box if one fits, or use another form or add a box to the template. Asking Sofia to fill a form saves and sends nothing.

A deal needs a brokerage or team chosen first. Members limited to their own deals can't use signing forms.

## It prepares changes for you to approve {#approve-changes}

When you ask for a change, the assistant puts it on a card under its answer. For example, it can prepare:

- Adding tasks with due dates, repeats and other details (see [below](#adding-tasks)), and renaming, rescheduling or reassigning them (see [several at once](#several-tasks))
- Completing, skipping or reopening tasks (see [below](#task-outcomes))
- Moving a key date, or marking it done, waived or not applicable
- Moving a one-time reminder to another date (see [below](#move-a-reminder))
- Adding a key date, changing its details, resetting or recalculating dates, and more (see [Key dates](#key-dates))
- Adding, editing, pinning or removing an internal note (see [Internal notes](#internal-notes))
- Adding someone to a deal, taking them off, or moving them to another role
- Restoring an archived deal (see [below](#restore-archived-deal))
- Emailing an update to the buyer, seller or co-agent, sent from your own connected mailbox (see [below](#client-update-email))
- Deleting tasks. Their subtasks go with them, and their unsent reminders, scheduled follow-up emails and review drafts are cancelled. See [Deleting tasks](#deleting-tasks).

The card's heading reads **Ready to do — nothing happens until you approve**. On the card:

- **Approve all** applies everything on the card.
- **Dismiss** on a row leaves that change out. **Dismiss all** drops the whole card. Nothing changes either way.
- **Edit** appears on a row you can adjust before you approve it. What it changes depends on the card (see [below](#card-edit)).
- After you approve, **Show me** takes you to where the change landed and points at it.
- When a change can be undone, its row shows **Undo** after you approve it. For example, taking someone off a deal can be undone for 7 days.

If your seat is view-only, the card says *"Your seat is view-only, so this can't be applied."*

### What Edit changes on a card {#card-edit}

The **Edit** button on a card in the chat changes only a few things. For example:

| Card | What **Edit** changes |
|---|---|
| Email to someone on a deal | The send time only. Not the wording, the subject or who it goes to |
| Text message | The message |
| One new task | The title and the due date. A task that follows one of the deal's dates has no due date to edit |
| New date for a key date | The date |
| New internal note | The note's text |

To change anything else, tell Sofia in the chat, for example *"Make that email shorter."* She makes a new card for you to approve, and nothing is sent until you do. To send an email to someone else, ask her to write to that person, then dismiss the first card if you don't want it.

This is about cards in the chat. Emails in the [Review Queue](../operations/pending-review.md) open in their own window, where you can edit the subject and the text.

### Adding tasks {#adding-tasks}

Tell Sofia what the task is and anything else you want on it. For example:

- *"Add a task to order the payoff, 10 days before closing."*
- *"Add a weekly task to check in with the lender every Friday."*
- *"Add Order the final walkthrough to the Closing group, waiting on Order title."*

She can set the due date or a rule that counts from one of the deal's dates, a weekly repeat, the task it depends on, the stage, the Playbook group, the key date flag, a condition note, estimated and actual hours, and instructions. The card lists each one before you approve, and shows only the start of long text. She does not put a contact or a role in **Assigned to**, and the card does not set **Show on Portal** or **Notify on Complete**. Set these on the task after you approve.

- **A task with a rule moves with its date.** The card shows the rule and the day it gives now. If Closing Date isn't set yet, the task gets its date when you set it. If the deal has no key date by the name you use, Sofia asks what to do.
- **A new task goes last** in the Playbook group you name. If you don't name one, it goes under **Other tasks**. The card shows the group, so check it before you approve.
- **Some things don't go together.** A task has a date or a rule, not both. A repeating task can't use a rule, and a subtask can't repeat or have its own group. The card shows what will be saved, so check it before you approve. If a name could mean more than one group, she asks which one.

### Moving or reassigning several tasks {#several-tasks}

Ask Sofia to move several task dates on a deal, or to give a set of tasks to a teammate. For example:

- *"Move all the open tasks on this deal 7 days later."*
- *"Give the open tasks on this deal to Dana."*

One card lists every task with its old and new date, or who has it now and who gets it. Nothing changes until you approve it. One card covers up to 200 tasks on one deal.

- Dates move by a number of days, or to one date.
- A task that follows a key date keeps its new date and stops following the key date. The card says so.
- Finished and deleted tasks are left out, and so is a task that someone changed after Sofia made the card. The result names them.
- When you move dates, the card says how many client emails or texts would go out without Review. If more would go out by the time you approve, nothing changes.

There is no **Undo** for this change. You can also ask an assistant you connect, such as ChatGPT or Claude.

### Completing, skipping or reopening tasks {#task-outcomes}

Tell the assistant what happened, and it puts the change on a card. For example:

- *"Mark the inspection tasks done."*
- *"Skip the appraisal tasks. It's a cash deal."*
- *"Reopen the title order task. I closed it by mistake."*

One card can cover up to 25 tasks on one deal. You can say when a task was done if it wasn't today, and add a note or a reason for skipping.

The card says what else happens before you approve, the same things that happen on the **Tasks** tab:

- **Completing** unblocks tasks that were waiting on these, closes a linked key date once its last task is done, runs your task-completion rules, notifies the assignee, and starts any follow-up emails linked to the tasks. Those emails follow your email review setting. Pending reminders for the tasks go out or stop. If your client portal shows completed tasks, a task that shows there will show as done.
- **Skipping** lets waiting tasks start without moving their dates, and sends nothing. Follow-up emails timed to the tasks stop while they're skipped, and any waiting in your review queue are withdrawn.
- **Reopening** puts linked key dates back to open, and tasks dated from these tasks go back to their planned dates. An email already sent stays sent. Reopening a task that was skipped can send a follow-up email that came due while it was skipped. If your team reviews emails first, that email waits as a draft instead.

A task that is already completed can't be skipped (or the other way round) until it is reopened. Tasks that are already the way you asked are left as they are.

If some of the tasks changed after the card was made, the ones that changed are left alone, and the finished card names them. For example: *"Completed 2 of 3. Left as it was: Order title (changed after the card was made)."*

The assistant can see a deal's completed and skipped tasks as well as its open ones, so you can ask about a task that's already closed, or ask to reopen one.

For what Undo does on these cards, see [Undo and what can't be undone](#undo).

### Moving a reminder {#move-a-reminder}

Ask, for example, *"Move my reminder about the walkthrough prep to January 14."* A reminder you set for a picked date moves to the new date. You don't get a second one. If the reminder goes to anyone but you, the card names the old and new date, and nothing changes until you approve. If it goes only to you, she saves it straight away.

A reminder that counts from a key date or a task's due date has no date of its own. She can change how many days before that date it goes (up to 90), but can't set it later than that date.

When you ask for a new reminder a number of days before one of the deal's key dates, for example *"Remind the title company 3 days before closing,"* it follows that date. If closing moves, the reminder moves with it and keeps its time of day. If the date Sofia used is not the one on the deal, the card tells you what the deal's date is. Approve that card and the reminder stays on the day it shows; to have it follow the deal's date, ask her to use that date instead.

There is one exception. If the deal already has a reminder to someone else the same number of days before that date, the new one keeps the day it was made for. Reminders Sofia made for a typed date before December 29, 2026 also keep their day.

### Internal notes {#internal-notes}

Ask Sofia to add a note to a deal, and it shows the note on a card first. For example:

- *"Add a note that the buyer wants a Friday closing."*
- *"Pin the note about the lender call."*

It can add, edit, pin, unpin, remove and bring back a deal's internal notes. The card shows:

- **The note**, which you can edit before you approve.
- **Seen by:** *"Your team only. Clients and agents never see notes on the portal."* Notes are never emailed.
- **Transaction Summary:** *"Included only when its template has Internal Notes."*
- **Written as:** a note the assistant adds shows as *Assistant for* your name.

You can edit, remove or bring back only notes you wrote, including ones the assistant added for you. Removing a note archives it; it isn't deleted.

The assistant can't add or change comments on a task or a document. Add those from the task's drawer or the document's preview.

### Key dates {#key-dates}

Beyond moving a date or marking it done, waived or not applicable, the assistant can:

- **Add key dates**, up to 10 at a time, with or without a date, time or location. *"Add a key date for the final walk-through on Dec 18 at 4 PM."*
- **Change a key date's name, notes, time or location.**
- **Reset a hand-set date** to the date its rule gives.
- **Recalculate the deal's dates** from the dates they are counted from. Hand-set, completed and not-applicable dates stay as they are.
- **Reorder** the key dates on the deal.
- **Link a task to a key date, or unlink it.**
- **Apply or dismiss suggested date changes** that are waiting on the deal. You can choose which dates to move.

It runs the same steps as the deal page's own controls, so dependent dates, linked tasks, reminders and scheduled emails move the way they do there. The card lists the dates and tasks that will move before you approve.

If guests already have a calendar invite for a date that moves, they get an update email. The card says so, and Undo can't take that email back.

The assistant never deletes a key date. To take one off a deal, it marks it not applicable.

If the dates on the deal change after the card was made, approving is refused and nothing changes. Ask again to get a fresh card.

### Deleting tasks {#deleting-tasks}

When the assistant prepares a task deletion, the subtasks of those tasks are deleted with them. Their unsent reminders, scheduled follow-up emails and review drafts are cancelled.

**Undo** on the card works for 7 days. The tasks come back with their subtasks, notes, comments and follow-up email setup, and the card then shows **Undone**. Emails and reminders that were cancelled stay cancelled, and undo sends nothing.

![An approved task deletion card with Sofia, marked Done, with Show me and Undo buttons](/img/ai-features/ask-ai-task-deletion-undo.png)

The **Delete** button on a deal's **Tasks** tab has its own **Undo**, on the message that appears right after you delete.

### Asking what needs your attention {#needs-attention}

Ask **What needs my attention this week?** and Sofia lists what is coming up across your deals, with the time you set on each key date. When a closing or a walkthrough has no time set, she says so.

You can also ask which tasks are due on a day or between two dates, for example *"Which tasks are due Friday across all my deals?"*. She lists them across your deals in date order. With a deal open, say that you mean all your deals.

When you ask what key dates or tasks fall in some days, Sofia is also told how many of the other kind are due then, so she can mention both. Across all your deals, key dates on closed deals and deals **On Hold** are not counted. Ask about one of those deals to see its dates.

### Asking about a task {#ask-about-a-task}

Open a task on a deal's **Tasks** tab and click **Ask Sofia** in the task's drawer. Hover text on the button reads "Ask Sofia about this task. Nothing changes until you approve it." Sofia opens with this in the message box: *Help me get this task done: "[the task name]". Tell me what it needs, and propose anything you can do for me to approve.* Nothing is sent until you press **Send**. View-only seats see the button too, because asking changes nothing.

![A task drawer with the Ask Sofia button, and Sofia open beside it with the message "Help me get this task done" filled in and not yet sent](/img/ai-features/ask-the-assistant-task-drawer.png)

### Emailing an update to someone on the deal {#client-update-email}

Ask Sofia to email the buyer, seller or co-agent where the deal stands, and it puts the email on a card. The card shows who it goes to (a contact already on the deal), who is copied, the subject, the full message, any files from the deal's Documents attached to it (listed by name), and when it sends.

You can ask her to copy (Cc) contacts on the deal, or you. You can't ask her for a Bcc, and she can't copy a typed address.

The email sends only from **your own** connected Gmail or Outlook mailbox. It never goes from DocJacket's email service or from the account owner's mailbox, whatever your organization's **Only send transaction email from a connected mailbox** setting says. Connect a mailbox under **Settings > Integrations** first. With no connected mailbox, approving the card sends nothing: "Connect your Gmail or Outlook account to send this email. Nothing was sent."

After you approve, the card says "Queued to send from your connected mailbox", not "Sent", because the email can still fail in your mailbox. Approving the card is the review, also when your organization reviews automatic emails first. The card says **In your Review Queue** instead when your role can't approve emails, or when a check found something for a person to look at. Whoever approves it there needs their own connected mailbox; if they have none, the email is not sent and the approval fails with the same message.

Sofia can also email the deal's commission statement to the title rep, the closing attorney or the other agent. Ask *"Email the commission statement to the title rep"*. See [Have Sofia email the commission statement](../reports/transaction-reports.mdx#sofia-emails-the-statement).

### Questions about a deal's notes, email and texts {#deal-reads}

If a buyer or seller is typed on the deal under one name and saved as a contact under another, Sofia treats them as one person and knows both names, for example *Ann Jones, on the deal as Ann Smith*. You can ask about them by either name. Where DocJacket can't be sure they are the same person, both names stay.

You can ask who added someone to a deal. If a buyer, seller or agent was typed on the deal or imported, Sofia says who added them is not recorded.

On a deal, Sofia can look up the deal's internal notes, email, text messages, scheduled sends, consistency checks, change history, key-date history, agreements, and TC fees and invoices. Use it for questions like *"What did the lender say in the last email?"* It only reads. It doesn't mark an email as read or change anything on the deal, and it never shows payment links. It reads the deals you can see; if your role is limited to your own deals, that means the deals you are on.

AI apps you connect to DocJacket can read the same parts of a deal. See [AI Access](../ai-access/index.mdx).

### Questions about your website domain {#website-domain}

If you are an Owner or Admin, ask *"Why doesn't my domain work?"* Sofia reads the domain saved in **Front Door > Domain** and tells you its status, what it points to now, and the exact DNS record to set. You set that record at the company where your domain's DNS is managed. If she can't check what the domain points to, she says so and still gives you the record.

She looks up only your organization's own domain, and she changes nothing. The status she reads can be up to an hour old, so click **Check status** on the page after you change the record. See [Branding and Domains](../front-door/branding-and-domains.md#custom-domain).

### Questions about your earlier chats {#earlier-chats}

Sofia can look up what you told her in an earlier chat in the app. Ask, for example, *"Like I explained last week, how do I want the intro emails?"* She says which day you wrote it. She sees what you wrote, not her own answers, and only your own chats, never a teammate's. She leaves out old dates and amounts, and reads the deal again for those.

This is separate from [what she remembers](./what-sofia-remembers.mdx): it works with **Learn from my chats** off too. It doesn't work by text message or in the setup assistant.

### Who still has to sign? {#who-has-signed}

On a deal, ask Sofia about the documents you sent for signature from DocJacket. For example:

- *"Who still has to sign on this deal?"*
- *"Remind them."*

She lists each document and each signer: who signed, who opened it, who has not opened it, and who is waiting for their turn in an in-order request, with the dates. She also says when a signing email bounced or was not sent, a link expired or a signer declined. She never shows a signing link, and she can't see envelopes sent from other e-signature platforms.

When you ask her to remind a signer, she puts the reminder on a card. **Nothing is emailed until you approve the card.** She won't prepare a reminder for someone who has signed or declined, is waiting for their turn, or has an expired link. If anyone has declined a packet, she won't prepare a reminder for anyone else in it. This is separate from the one reminder DocJacket emails on its own after 3 days. See [Signature Requests](../documents/signature-requests.mdx).

## Building, publishing and sharing an Online Form {#online-forms}

Ask Sofia to build an [Online Form](../templates/online-forms.md) and it can do the work in the chat. This section is about Sofia building forms. She can also read what was sent: on the deal, ask *"What did the agent send on the form for this deal?"* Her answer says which answers were emptied or changed in review. For example:

- *"Build a buyer intake form: name, email, phone, price range, and whether they're pre-approved. Each submission should start a new deal."*
- *"Copy the Seller Intake starter form and add a question about occupancy."*
- *"Publish it and give me a link that stops after 100 submissions."*
- *"On my buyer intake form, rename 'Text 1' to 'Preferred move-in date' and make it required."*

It can:

- Create a form from your description, or copy one of the **DocJacket Forms** starters into **My Forms**.
- Add fields to a form your organization owns.
- Change fields already on the form: rename a label, make a field required or optional, edit its help text, placeholder, width, section or choices, change which deal field an answer is saved to, and set when a field shows.
- Remove fields from the form.
- Reorder fields and move them between sections.
- Publish a form.
- Create a share link, with an expiry date or a limit on submissions if you ask for one.
- List a form's share links, with each one's name, channel, submission count and status.
- Switch a share link off, and switch a paused one back on.
- Rename a share link or set its channel (Zillow, Website, Open House, Email, Print / QR or Direct), the same label and source the **Share** step shows.
- Change the form's settings: name, description, purpose, who fills it in, the emailed receipt, the welcome and completion messages, the page people go to after they submit, section styles, Playbook Binding, and embedding on a website. When embedding is on, it gives you the embed code.
- Set the theme: a brand preset, your organization's brand, or a custom theme with your own primary, accent, background and text colours (as `#RRGGBB`), a heading font and a body font from the builder's seven fonts, and the header image switched off or set to short, medium or tall.
- List, create, change, switch off and delete the form's **When answered** rules that add a Playbook to the deal a submission creates.
- Build a form from a blank PDF you attach in Sofia's panel, with the same import as **Import from PDF**. See [Import a form from a PDF with Sofia](../templates/online-forms.md#import-a-form-from-a-pdf).
- Switch a form on or off.
- Delete a form, published or not, after a preview that counts its submissions and share links. The submissions it already received stay in your inbox.
- Delete a draft that was never published and has no submissions.

Forms the assistant builds are normal Online Forms. They appear under **My Forms**, and you can open them in the form builder and change anything afterwards.

### It shows you a preview and waits for your yes

The assistant never creates, publishes or shares a form on its first reply. It shows a preview and asks. With Sofia, nothing is created, copied, changed, published or shared until you answer **yes** in your next message. (A connected AI works differently: see [Connect your AI](../ai-access/use-from-your-assistant.mdx).) The preview lists:

- What the form is for, and what each submission does. A submission always waits in your inbox for review first.
- Every field, in order, with its section. A field that shows only when another answer matches says so in words, for example *Show 'Lender name' only when 'Pre-approved' equals 'yes'*.
- Which answers are saved onto the deal and which are **captured only** on the submission. If an answer is captured only, the preview says so.
- For a share link: who can fill it in (anyone who has the link), when it expires, and how many submissions it takes. If you didn't set an expiry or a limit, the preview says **it never expires** and **there is no cap on submissions**, so you can ask for one before you say yes.
- For a share link on a form with file upload, **Contact Picker**, **Organization Picker** or **Participant** fields: what someone with the link can see or do through each one. The preview states it in words, and you answer yes to it like the rest. See [What the preview says about upload and picker fields](#link-exposure).
- Anything that looks wrong, such as a form where no field would be saved as the property address, a buyer or a seller.

Change your mind or want an edit? Say so instead of yes, and the assistant previews again. Your yes applies only to the exact preview you were shown. If the preview is more than 30 minutes old, or you ask for something different, the assistant shows a new preview first.

When it's done, the assistant gives you the share link in the chat. The link uses your organization's own web address.

:::note A published form is not the same as a shared form
Publishing saves the form's fields as its live version. It's the share link that lets people open the form, and a form with a link can be filled in whether or not it is published. Publishing can't be undone, so the assistant says that in its preview.
:::

### What the preview says about upload and picker fields {#link-exposure}

When a form has any of these fields, the preview for a share link (creating one, or switching an existing one back on) says what people with the link can see or do through each:

- **File upload:** they can upload files, up to 100 MB each, into their own submission.
- **Contact Picker:** they can see the names, companies, office addresses and tags of the contacts the picker offers, never their email or phone. The preview names which contacts those are: a search across all of your contacts (or one contact type), the members of a saved contact group, or a list you chose in the form builder. They can also add a new contact. It is added to your contacts straight away and marked for your review, and other people with the link are not shown it until you verify it. If they type an email that already belongs to one of your contacts, they are not shown that contact's name; they get back only what they typed.
- **Organization Picker:** they can see the names and types of your active organizations (or one type), and can add a new one. It is added straight away and marked for your review, and other people with the link are not shown it until you verify it.
- **Participant:** they type a name and an email. No data from your organization is shown through it.

If you'd rather not expose that, say no and change the form first. To release a contact or organization someone added through a link, see [Review contacts added through a form link](../contacts/managing-contacts.mdx#unverified-contacts).

### Changing, removing and reordering fields {#editing-fields}

The assistant previews these like everything else, and waits for your yes.

- **On a published form, the change is live straight away.** The public form shows it as soon as you say yes, and a new version is recorded.
- **A field's type can't be changed.** To turn a text field into a dropdown, for example, ask the assistant to remove it and add a new one.
- **A field's key can't be changed.** The key is fixed when the field is created, and it is the label that you rename. The builder's Field Key box is read-only too. To end up with a different key, the assistant adds a new field and removes the old one. Answers already submitted stay under the old key, and a **When answered** rule that tests the old field keeps pointing at it. Ask the assistant to check the form's rules and point any that use the old field at the new one before the old field is removed.
- **Removing a field can't be undone by the assistant.** The field stops collecting answers, but answers already submitted under it stay on those submissions. The preview says how many submissions hold answers to it. If other fields only show based on the one you're removing, the preview says so and asks before clearing those rules, so the other fields stay visible.
- **To restore a removed field,** add it again, through the assistant or in the form builder.

### What it won't do with forms

- **Upload a header image or a logo.** She can set a custom theme's colours, fonts and header image height, but uploading an image is done in the form builder. She can switch the header image on only when the form already has one.
- **Change rules other than Playbook rules.** **When answered** rules that flag an answer for review, add a task or add a TC fee are set up by DocJacket. She can list them, but not change or delete them. Change those in the form builder.
- **Edit a DocJacket starter form.** Starters are read-only. The assistant copies one into **My Forms** and works on the copy.
- **Work for everyone.** Changing forms takes the same permission as changing them yourself: an Owner or Admin, or any other team member when an Owner has turned on **Allow team members to edit Playbooks and settings**. A view-only seat can't. A member limited to their own deals can't use the assistant for forms.
- **Run without limits.** Each organization can have the assistant create up to 20 forms and 20 share links in 24 hours. A form has no limit on sections or fields. Past the daily limits, build in the form builder or try again later.

### Undoing it

- **Switch a share link off.** Ask Sofia to turn off the link. People who have it can no longer open the form. To turn it back on, ask Sofia to switch the link back on: she shows a preview and waits for your yes, and the link and its web address are the same as before. You can also do it in the form builder's **Share** step: hover the link's button and choose **Activate**. If the form itself is switched off, or the link has expired or reached its submission limit, switching the link on doesn't open it, and Sofia says which it is.
- **Switch a form off or delete it.** Ask the assistant to switch a form off, or to delete it. A delete works on a published form too, after a preview that counts its submissions and share links; the links stop working and the submissions stay in your inbox. Only the separate draft delete is limited to a draft that was never published and has no submissions.
- **Anything else.** Open the form under **Templates > Online Forms** and edit, deactivate or delete it there. See [Online Forms](../templates/online-forms.md).

## "Is anything wrong with this deal?" {#deal-check}

Open a deal and ask *"Is anything wrong with this deal?"*, or say what looks off (*"Why is the appraisal showing overdue?"*). The assistant checks the deal's key dates, its open tasks, its side and agents, and the people on it. Then it tells you what it found and shows you where. If it finds nothing wrong, it says so.

Things it looks for include:

- **An overdue key date.** It asks whether it was done, waived or doesn't apply, then puts that on a card for you to approve.
- **A contract-start date**, such as the Effective Date. These record when something happened. They are never overdue, and nothing needs doing.
- **Key dates that look like duplicates.** You decide which to keep.
- **A key date waiting on open tasks.** It completes by itself once every task linked to it is completed or skipped.
- **A deal with no side set, or no agent on your side.**
- **Why a person is on the deal**, or why someone shows as the agent.

**An archived deal is named first.** If the deal is archived, the answer starts by saying *"This deal is archived"* instead of reporting that nothing is wrong, and it offers a Restore card.

## Restoring an archived deal {#restore-archived-deal}

Ask Sofia to bring an archived deal back, and it puts up a Restore card for you to approve. Nothing on an archived deal can be changed until it is restored. So if you ask for another change on an archived deal, the assistant offers the Restore card first; approve it, then ask again.

Restoring with Sofia does the same thing as the **Restore transaction** button. See [Restoring an Archived Transaction](../transactions/restoring-an-archived-transaction.mdx).

**What comes back:**

- The deal returns to your transaction list with its documents, text threads and Review queue drafts.
- Client portal links that archiving turned off work again. The card reminds you: *"This gives people outside your team access to the deal again."*

**What does not come back:**

- **Tasks stay skipped.** Tasks that archiving skipped stay skipped until you reopen them.
- **Key dates stay Not applicable.** Dates that archiving marked Not applicable stay that way until you change them.
- **Scheduled emails stay cancelled.** Emails that were scheduled when the deal was archived were cancelled and are not sent. To send one, schedule it again on the deal's Email tab.

**Undo:** after you approve, **Undo** on the card archives the deal again for 7 days, unless a task is reopened or an email is scheduled on the deal first.

Restoring is not limited by your plan.

## Filing a deal in your compliance system {#compliance-filing}

In the early-access pilot, Sofia can file a deal in dotloop, SkySlope or KW Command in a browser you watch, and can bring a dotloop loop's documents into the deal. You sign in yourself, and you press Submit yourself. See [Send a Deal to Your Compliance System](../documents/send-to-compliance.mdx).

## Email templates {#email-templates}

**In any conversation**, ask the assistant to write an email template and it opens the **New Email Template** page with the name, category, subject and body filled in. Read every field, fix what you want, then press **Save**. This is for owners, admins, and teammates allowed to edit Playbooks and settings.

**The setup assistant** (see [Set up with Sofia](#set-up-with-the-assistant)) can also write a new template, change one of yours, or install DocJacket's starter email packs, and save it from a card:

- **You see the email before anything is saved.** The card shows it filled in on one of your deals (**Previewed on**), or with sample values. **Open in editor** opens it in the template editor.
- **DocJacket's own emails are never changed.** Asking to change one gets you your own copy, and DocJacket's original stays as it is. If you already have a copy, the assistant changes your copy instead of making a second one.
- **Starter packs skip what you already have.** A template you already have by the same name is skipped, never replaced.
- **The next automatic email waits once in your Review Queue.** When the assistant creates a template, copies a DocJacket email, or rewrites a template's subject or body, that template's next automatic email waits in your Review Queue so you can check it. Installing a starter pack adds no such wait.
- **A new template is Active as soon as it is saved.**
- **Undo for 7 days.** A saved change can be undone from its card for 7 days, unless the template was edited since. Undo never changes emails already sent. Undoing a new or copied template turns it off (it then shows as Draft) instead of deleting it. Undoing a rewrite brings back the old text.

### Draft templates are found, not duplicated

The assistant searches your Draft (turned-off) templates as well as your Active ones. If a Draft template already has the name you want, the assistant tells you it's a Draft and offers to change its text or use another name. It won't make a second template with that name.

Changing a Draft template's text keeps it a Draft. The assistant can't turn a template on; use the Active/Draft switch at the top of the template editor when you're ready.

### Your saved templates in a Playbook {#saved-templates-in-playbooks}

When you ask Sofia in chat to add an email to a Playbook, she checks your saved email templates before she writes a new one. She uses one that fits, and can ask you which you mean. For example:

- *"In my Georgia buyer Playbook, email the buyer's agent 3 days before Due Diligence End. Ask if we're submitting an Amendment to Address Concerns, moving forward as-is, or terminating."*

If you want a new email, say so or give her the wording.

See [Email Templates](../templates/email-templates.md) for building templates by hand.

## Set up with Sofia {#set-up-with-the-assistant}

The setup assistant helps you get your organization set up, one step at a time, with each change shown on a card for you to approve.

### Starting it

- **From an answer.** Ask Sofia for setup help, such as *"Help me get set up"* or *"Set my default TC fee to $350"*. The answer carries a **Set up with Sofia** button just above it. Press it and the setup assistant picks up your request in the same conversation.
- **From Settings > Organization.** Click **Set up with Sofia** at the top of the page.
- **From your dashboard.** In your first 14 days, while required setup steps are still open, your dashboard shows a card called **Set up DocJacket**. Click **Set up with Sofia**. After that, the card offering Sofia may still show on a dashboard that has deals; click **Start**.

While it is running, the Sofia panel's header shows **Setup assistant**.

### What it does

- **It starts with your Primary State.** If your organization doesn't have one yet, the setup assistant asks which state you mainly work in.
  - **When most of your deals are in one state**, it offers that state as a button with the number of deals, such as **Florida (431 deals)**, beside **Another state**. It does this when at least 80% of your deals that have a state are in that one state. Pick the state and the change appears on a card marked "nothing happens until you approve". Approve it, and use **Undo** on the card if you change your mind.
  - **Another state, or no state with a clear majority:** Sofia asks which state you work in most. Type it in the chat, such as *"Virginia"* or *"VA"*, and the change appears on the same kind of card. If your answer isn't one clear state, she asks once more. You can also ask her to open the page, or skip the step for now.
  - It never offers a state taken from a single address, contract, Playbook or client agent.
- **With no deals yet, it focuses on your first contract.** You can upload it, or email it to your new-deal intake address.
- **It can prepare these changes:** your Primary State, your default TC fee, a client agent's fee or coordinator, any of [your organization's lists](#setup-lists), your email templates, and your own [email signature](#setup-signature). It never makes up a fee: it proposes your default TC fee only when you state the amount, and a client agent's fee only when you state it or your deals suggest one.
- **It doesn't ask whether someone is your client agent.** Once you have a real deal, its first card proposes you as coordinator for the client agent with the most deals, plus a fee only when your deals suggest one. Approve it to say yes, or Dismiss it if that person isn't one of your agents.
- **Archiving a contact role or document category hides it; it never deletes it.** Deals that already use it keep it. DocJacket's own roles can't be changed; the assistant offers your own copy instead.
- **It can change your deal field options:** the choices in a deal's Type, Side, Financing Type and Property Type pickers. For example, ask *"Add Auction as a transaction type"*. She can add, hide and show options, and choose which one new deals start on. If deals already use an option, she changes the name the picker shows and those deals keep what they have. DocJacket's own options can't be renamed: hide one and add your own. You approve each change on a card, and you can undo it for 7 days.
- **It can change your contingency types.** She can add, rename, hide and show them. The card says what changes on your deals, and hiding a type keeps the statuses already set.
- **It can change the order of your lists:** deal statuses, Waiting On options, document sections, contingency types, transaction types, sides, financing types, financing programs and property types. She can also set whether a deal status has a Pipeline column or counts as still on the market.
- **For things it can't change itself**, such as connecting your email account or your email safety settings, it takes you to the right page and points at the control. If you connect your email this way, you come back to Sofia's conversation after you sign in. She says "Email connection is done." and names the next step. Press **Continue** to go on.
- **It shows the next step.** Once a card is approved, a line under Sofia's newest answer names what comes next, such as **Next: Email signature**, with a **Continue** button. If the step isn't done, the line says **Still open:** and the step's name. There is no line while a card or question is waiting for you.

### Your organization's lists {#setup-lists}

In setup or in any chat, ask Sofia to add or change an item in one of these lists:

- Contact roles, contact fields and custom fields
- Deal statuses, and key date statuses and their order
- The deal status new tasks start in for each Playbook phase
- Waiting On options
- Contingency types
- Transaction types, sides, financing types, financing programs and property types
- Document categories and document sections
- Vendor categories
- Brokerages and teams
- [Holidays](../settings/calendar-and-holidays.md#sofia-holidays)

For example, ask *"Add Waiting on HOA documents to the Waiting On list, under Closing"*. Sofia shows the change on a card, and nothing is saved until you approve it.

If you have the Settings page open for Statuses, Waiting On, Transaction Fields, Contingencies, Documents, Custom Fields, Key Date Statuses, Vendor Categories, Transaction Roles or Brokerages and teams, it updates as soon as you approve or undo the change.

### Your email signature {#setup-signature}

Ask the setup assistant, for example, *"Set up my email signature with my name and phone number"*. Sofia uses only what you type and what is on your profile, and asks once for anything missing. The card shows how the signature will look, and nothing is saved until you approve it.

She can also change a signature you have, make it your default, or use it on the deals of agents you name. When a change takes a signature away from an agent, the card says so. If an agent already has another of your signatures, she tells you. Add a logo or photo yourself in **Templates > Email Signatures**. See [Email Signatures](../templates/email-signatures.md).

### Coming from another system {#coming-from-another-system}

If you're moving to DocJacket from another system, tell the setup assistant where you're coming from. It asks one thing at a time. Your old checklist goes to the Playbook builder's **Start from my checklist and emails**, where it becomes a draft that keeps your own task names, and nothing is created until you press **Create Playbook**. Your old emails and summary sheet columns go on one card in the Sofia panel for you to approve.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://app.supademo.com/embed/cmxvzc4xq0798q70jegexfp0d?embed_v=2"
    title="Coming from another system - walkthrough"
    allow="fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### A Playbook you left half built {#unfinished-playbook}

When you come back to a Playbook you left half built, ask *"Where did we leave off with my Playbook?"* in any chat or in setup. Sofia names the draft and asks whether to go on with it. With two drafts open, she asks which one. This is for people who can edit your organization's Playbooks and settings. She doesn't mention a draft with nothing added to it, or one you haven't worked on in more than 30 days. See [Drafts](../templates/build-a-playbook-with-ai.md#drafts).

### What is left of what you asked for {#asked-for}

Ask for several Playbooks or email templates at once, such as *"I need buyer and seller Playbooks for Virginia, Maryland and DC"*, and Sofia keeps a list of them. When you come back and say *"Help me get set up"*, or ask *"What is left of the Playbooks I asked for?"*, she names the ones still to make and offers the next one.

If you don't want the others, say *"leave the rest"*. She names them and asks whether to stop offering them. Only a plain *"yes"* to that question takes them off the list. Any other answer changes nothing.

She keeps no list while **Learn from my chats** is off, and deleting what she learned deletes the list too. See [What Sofia Remembers](./what-sofia-remembers.mdx).

### One agent's TC fee or coordinator {#agent-fee-or-coordinator}

You can ask for this in any chat. Name the agent, and the amount or the person. For example:

- *"Set Dana Whitfield's default TC fee to $400"*
- *"Morgan handles Dana's deals from now on"*

Sofia shows the change on a card, and nothing is saved until you approve it. It changes that agent only, not your organization's default fee. Changing a fee takes an Owner or Admin. Changing a coordinator is also open to teammates allowed to edit Playbooks and settings.

### Who can use it

Setup is for an owner or admin, or a teammate the owner has allowed to edit Playbooks and settings. A member whose account is limited to their own deals can't use it.

If you ask for setup and can't use it, the answer says why and who can, naming up to three of your organization's owners and admins.

The setup assistant works for an organization on a paid plan, including while the paid plan is in its free trial, and on a complimentary plan. On the Free plan, it is included in an organization's first 30 days while its required setup steps are still open, up to the included usage.

### Leaving setup

Press **Leave setup** at the top of the Sofia panel. This clears the setup conversation, and Sofia goes back to answering as usual. Leaving does not undo changes you already approved.

## When a search finds nothing {#empty-results}

When the assistant looks something up and finds nothing, it tells you that nothing matched that search, not that the thing doesn't exist. It also says when part of your account was left out:

- **Team members:** a search of your team covers active members unless the assistant searches again to include inactive ones.
- **Contacts:** deleted contacts are not searched.
- **Email templates:** searches include both Active and Draft (turned-off) templates.

## Undo and what can't be undone {#undo}

After you approve a card, most changes show **Undo** on the card for 7 days.

| Change | Undo on the card |
|---|---|
| Completing tasks | Yes, for 7 days. It reopens them. Emails already sent stay sent, and tasks, reminders or notifications the completion created stay. If completing closed a key date early and that moved other key dates, Undo doesn't move them back. |
| Skipping tasks | Yes, for 7 days. It reopens them. Withdrawn review emails don't come back. |
| Reopening tasks that were skipped | Yes, for 7 days. It skips them again. |
| Reopening tasks that were completed | No. To close one again, complete it, which runs the completion steps again. The card says so. |
| Deleting tasks | Yes, for 7 days. See [Deleting tasks](#deleting-tasks). |
| Changing or removing one task's due date, or its rule | Yes, for 7 days. It also puts back the tasks that moved with it and the reminders and emails not yet sent. Sent emails and texts stay sent. It puts nothing back if one of those tasks was changed or deleted since, or if a reminder or email it would put back was changed since or is waiting in Review. It tells you which one, and you set the date yourself. Ask: "Move the inspection task to Friday." |
| Adding, editing, pinning, removing or bringing back a note | Yes, for 7 days. |
| Moving or reassigning [several tasks](#several-tasks) on one card | No. |
| Adding, changing or turning off a holiday | Yes, for 7 days. |
| Adding key dates | Yes, for 7 days. Undo marks them not applicable; they aren't deleted. |
| Creating, publishing or sharing an online form | No Undo button on a card, because there is no card. Switch the share link off, or delete a draft that was never published and has no submissions. See [Undoing it](#undoing-it). |
| Changing a key date's name, notes, time or location | Yes, for 7 days. |
| Resetting a hand-set date | Yes, for 7 days, when the key date had a date before. It puts that date back as a hand-set date. |
| Reordering key dates, or linking or unlinking a task | Yes, for 7 days. |
| Recalculating the deal's dates | No. Each date can still be changed by hand. The card says so. |
| Applying or dismissing suggested date changes | No. The card says so. |

Undo never unsends an email or a calendar update that already went out.

When **Undo** on a task list under **Review > Done** removes tasks, the message that appears has its own **Undo** button, which puts them back while the message is on screen.

## What the assistant won't do {#what-it-wont-do}

Some things stay with you, even if you ask and would approve:

- **Billing and seats.** It never buys a seat or changes your plan. If an invite is blocked because you're at your team-member limit, it takes you to **Settings > Team Members**.
- **Copying your private reminder note.** Sofia won't copy the wording of the note on your own **My Reminders** reminder into an email, signature or template. She asks what the message should say.
- **Passwords and connections.** It doesn't connect your email account or handle sign-in details. It takes you to the page where you do it.
- **Deleting your account without the owner's approval.** Sofia can start your workspace's deletion after you type the workspace name, and only the workspace owner can approve it. See [Delete your account and data](../settings/delete-your-account-and-data.md).
- **Changing what clients see on the portal without your approval.** Sofia can prepare a change to what shows on a deal's client portal, including the earnest money amount, and shows you a card first that says who will see it. Nothing changes until you approve the card. See [Showing the earnest money amount](../client-portal/setting-up-the-portal.mdx#showing-the-earnest-money-amount).
- **Permanently deleting deals, contacts, key dates, notes or email templates.** Taking someone off a deal can be undone for 7 days, and their contact record is kept. Removing a note archives it. To take a key date off a deal, it marks it not applicable. Undoing a new template turns it off instead of deleting it.

## Related

- [AI Features overview](./index.mdx)
- [What Sofia Remembers](./what-sofia-remembers.mdx)
- [Text the Assistant (SMS)](./text-the-assistant.mdx)
- [Restoring an Archived Transaction](../transactions/restoring-an-archived-transaction.mdx)
- [Send a Deal to Your Compliance System](../documents/send-to-compliance.mdx)
- [Online Forms](../templates/online-forms.md)
- [Email Templates](../templates/email-templates.md)
- [User Management](../settings/user-management.mdx)
- [Organization Settings](../settings/organization-settings.mdx)
