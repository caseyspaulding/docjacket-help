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

In a question's settings, **Saves to contact field** controls where that answer goes on the contact's card. Leave it on **None** and the answer stays on the submission only.

The contact fields you can choose:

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

## Send the form after an e-signature

To send the onboarding form once an agent signs your agreement (for example a Master Services Agreement):

1. Open the person's contact card and go to the **Files** tab
2. On the agreement file, choose **Send for signature**
3. In the send drawer, under **When everyone has signed, send**, choose your onboarding form
4. Under **Send it to**, choose who receives the form
5. Send the request for signature

They get the form link by email after the last signature. Until then, the file on the contact's **Files** tab shows **Next: (form name) when everyone has signed**.

If **When everyone has signed, send** says "Build a contact onboarding form in Online Forms to send one here", you have no onboarding form to offer yet. Only your organization's own onboarding forms that are published and active appear in the list.

### What the agent sees

A link sent this way already knows who the agent is. The form does not ask for their name and email again, and their answers are saved to their contact card as soon as they submit, without a review step.

## Send the form with a share link

You can also share an onboarding form from the **Share** step like any other Online Form. Depending on the form's approval setting, a submission from a general share link may wait in your **Inbox** until you review it. Open it and click **Save to (name)'s card**. If no contact has that email yet, saving creates the card. Either way, no deal is created.

Once saved, the submission reads "These answers were saved to the contact card. No deal was created."

## Related

- [Online Forms](./online-forms.md): all form purposes and the form builder
- [Collecting Contacts on Forms](./collecting-contacts-on-forms.md): capturing a person's email and phone on a deal form
