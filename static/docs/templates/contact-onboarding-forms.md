---
sidebar_label: Contact Onboarding Forms
sidebar_position: 10
description: Build an Online Form that saves the person who fills it in as a contact, such as an agent you are onboarding. Choose the contact type, map each answer to a contact field, and send the form after an e-signature.
keywords: [onboarding form, contact onboarding, save as contact, save as contact type, contact type, agent onboarding, after the MSA is signed, send a form after e-signature, Saves to contact field]
---

<!-- Canonical: https://help.docjacket.com/docs/templates/contact-onboarding-forms -->
<!-- Source: docs/templates/contact-onboarding-forms.md -->

# Contact Onboarding Forms

A **contact onboarding form** is an Online Form that saves the person who fills it in as a contact, instead of starting a deal. Use it to onboard a new agent: they sign your agreement, then fill in their phone, license number and brokerage, and the answers land on their contact card.

Each submission updates the contact card if the person already exists, or creates a new card of the contact type you choose. **No deal is created.**

## Build a contact onboarding form

1. Go to **Templates > Online Forms** and click **New Form**
2. On the **Setup** step, under **Purpose**, choose **Contact onboarding** ("Saves answers to a contact card")
3. In **Save as contact type**, choose the type the saved contact gets, such as Agent. This is required, and the choices come from your organization's own contact types
4. Go to the **Fields** step and add your questions
5. Open each question that should land on the contact's card and set **Saves to contact field** (next section)
6. Go to the **Share** step to share the form

## Choose where each answer is saved

In a question's settings, **Saves to contact field** controls where that answer goes on the contact's card. The list has three groups: **Contact card** (the built-in fields below), **Your contact fields** (your organization's own contact fields), and **Create** (**New contact field…**).

The built-in **Contact card** fields:

- **Phone**
- **Email**
- **License #**
- **Brokerage / Company**
- **Street address**
- **City**
- **State**
- **ZIP**
- **Notes**

A few rules:

- A **multi-select** (checkbox list) question can only save to **Notes**.
- Address, contact picker, participant, file upload, checkbox-style and signature questions cannot be saved to the card. Use text, text area, number, email, phone, dropdown, radio, date or currency questions for anything that should land on the card.
- Phone answers are checked on the public form. An invalid phone number is not saved to the contact card.

## Extra questions that aren't on the contact card {#extra-fields}

If your intake or onboarding form asks for things the contact card has no built-in field for, such as a service area, a preferred title company or a birthday, give each of those questions a home on the card. Otherwise the answer isn't kept on the card.

- **Save it to your own contact field.** In the question's **Saves to contact field**, pick the field under **Your contact fields**. To make one on the spot, choose **New contact field…**, check the **Field name** and **Type**, and click **Save**. The new field is created for your whole organization and the question is linked to it. Creating a field needs permission to change organization settings; an owner or admin can also add contact fields in **Settings > Custom Fields > Contact Fields**.
- **Or add it to Notes.** Choose **Notes** and the answer is added to the contact's notes on its own line. It never replaces what is already there.

Answers saved to your own contact fields show in the **Custom Fields** card on the contact's page. A question can fill one of your contact fields only when the types fit: a text, email or phone question fills a text, long text, email, phone or link field; a number or currency question fills a number or currency field; a date question fills a date field; a dropdown or radio question fills a dropdown field. Other question types don't list **Your contact fields**. If the contact field a question saves to is later turned off or deleted, its answers go to the contact's notes instead.

### What happens to an answer left on None

With **None**, DocJacket tries to match the answer to a built-in field by the question's label or type (a question labeled "Phone" still fills Phone). An answer that matches nothing is not saved to the contact card. A submission waiting for your review in the **Inbox** shows every answer, but once the answers are saved to the card, DocJacket has no screen where you can read an unmatched answer again. Map every question you want to keep.

## Send the form after an e-signature

To send the onboarding form once an agent signs your agreement (for example a Master Services Agreement):

1. Open the person's contact card and go to the **Files** tab
2. On the agreement file, choose **Send for signature**
3. In the send drawer, under **When everyone has signed, send**, choose your onboarding form
4. Under **Send it to**, choose who receives the form
5. Send the request for signature

They get the form link by email after the last signature. Until then, the file on the contact's **Files** tab shows **Next: (form name) when everyone has signed**.

If **When everyone has signed, send** says "Build a contact onboarding form in Online Forms to send one here", you have no onboarding form to offer yet. Only your organization's own onboarding forms that are published and active appear in the list.

This narrated video shows it end to end on demo data: send the agreement from the contact, the agent signs on a phone, you countersign, and the onboarding form fills in the contact card (8 minutes).

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/ji0oV3Hwgao?rel=0"
    title="Onboard a New Agent in 2 Minutes - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

### What the agent sees

A link sent this way already knows who the agent is. The form does not ask for their name and email again, and their answers are saved to their contact card as soon as they submit, without a review step.

## Send the form with a share link

You can also share an onboarding form from the **Share** step like any other Online Form. Depending on the form's approval setting, a submission from a general share link may wait in your **Inbox** until you review it. Open it and click **Save to (name)'s card**. If no contact has that email yet, saving creates the card. Either way, no deal is created.

Once saved, the submission reads "These answers were saved to the contact card. No deal was created."

If the answers can't be saved to the contact card, the form stays in your **Inbox** and a message tells you what to do. This also applies to a link sent to an agent.

## Related

- [Online Forms](./online-forms.md): all form purposes and the form builder
- [Collecting Contacts on Forms](./collecting-contacts-on-forms.md): capturing a person's email and phone on a deal form
