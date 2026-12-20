---
sidebar_label: Put a Form on Your Website
sidebar_position: 7.5
description: Add an online intake form to your own website so agents can submit a deal without a DocJacket account. Pick a snippet, then paste it into WordPress, Wix, Squarespace, GoDaddy, or Webflow.
---

<!-- Canonical: https://help.docjacket.com/docs/templates/put-a-form-on-your-website -->
<!-- Source: docs/templates/put-a-form-on-your-website.md -->

# Put a Form on Your Website

An online form can live on your own website, so an agent can submit a contract or a listing straight from your "Submit a deal" page, with no DocJacket account. Each submission arrives in the same place as one from a shared link.

This page covers copying a snippet, pasting it into your site builder, sending people to your own page after they submit, seeing which campaign a submission came from, and fixing the usual problems.

:::note Only Create Transaction forms can be put on a website
A form that starts a new deal (purpose **Create Transaction**) has a standalone public link, so it can be embedded. **Update Transaction** and **Additive** forms are sent from a specific deal instead and have no website snippet. See [Online Forms](./online-forms.md#sharing-forms).
:::

This 69-second video shows the share and embed options, and where a submission lands.

<div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0' }}>
  <iframe
    src="https://www.youtube-nocookie.com/embed/1ExabORCOR8?rel=0"
    title="Online forms, part 2: share, embed and where answers land - video"
    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
    allowFullScreen
    loading="lazy"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0, borderRadius: 8 }}
  />
</div>

## Step 1: Copy a snippet

1. Open the form and go to the builder's **Share** step.
2. If the card says to create a link first, create one. The public URL, the QR code, and the snippets all point at that link.
3. Open the **Embed** tab.
4. Copy the snippet you want with its copy button.

Embedding is per form and starts off. Copying a snippet turns it on for you, so there is no separate switch to find first. Turning it on lets any HTTPS website show that one form, and adds a bot check (a short Cloudflare Turnstile challenge) to the form's submit button. The **On**/**Off** toggle on the Embed tab is still there if you want to turn embedding off again.

If you can't change forms in your organization, copying while embedding is off shows "Embedding is off. Ask someone who can change forms to turn it on, then copy the code." and copies nothing.

## Step 2: Choose a snippet

The Embed tab offers three snippets. Each one is built from the same link the **Link** tab shows.

| Snippet | Use it for | What visitors see |
|---|---|---|
| **Recommended: shows the form on your page and resizes to fit** (inline) | A dedicated "Submit a deal" or "Submit a listing" page | The form sits in the page and grows to its own height, so there is no inner scrollbar |
| **Button that opens the form in a popup** | A menu item, a homepage section, or a page that already has other content | A button labelled **Open form**. Clicking it opens the form over the page, and the popup closes a moment after the form is submitted |
| **Basic iframe (if your site blocks scripts)** | A site builder or plan that strips `<script>` tags | The form in a fixed-height frame (600 pixels tall by default) |

You can edit the **Open form** text on your own site after pasting the popup snippet. Leave the `data-docjacket-form-popup` part of the button untouched.

If you are not sure, take the inline snippet. If it disappears after you save, your site is removing scripts, so switch to the basic iframe.

## Step 3: Paste it into your site

Each section below names the element to add and where the code goes. Menu names change from time to time, so each section links to the site builder's own help page.

### WordPress

<!-- Source: https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/ (opened 2026-11-29) -->

1. Edit the page or post where the form should appear.
2. Click the **+** Block Inserter and search for "HTML".
3. Click the **Custom HTML** block to add it.
4. Click **Edit HTML**, paste the snippet, and click **Update** to save.

:::caution WordPress.com plans
On WordPress.com, the Custom HTML block removes `script` and `iframe` tags unless your site is on a paid plan **and** has its hosting features active. WordPress.com says installing at least one plugin activates them. If you are on a free plan, the form will not show and the code may be removed. After upgrading, paste the snippet again and save. WordPress.com's own steps: [Custom HTML block](https://wordpress.com/support/wordpress-editor/blocks/custom-html-block/).
:::

### Wix

<!-- Source: https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget (opened 2026-11-29) -->

1. In the Wix editor, click **Add Elements**.
2. Click **Embed Code**, then **Popular Embeds**, then **Embed HTML**.
3. Click the new element on your page and click **Enter Code**.
4. Paste the snippet under **Add your code here** and click **Apply**.

Wix shows embedded HTML inside its own frame and says only HTTPS code is displayed. The DocJacket snippets already use HTTPS. Because Wix controls the size of that frame, drag the element tall enough to show the whole form, or switch to the popup button. Wix's own steps: [Embedding a site or a widget](https://support.wix.com/en/article/wix-editor-embedding-a-site-or-a-widget). If you use the newer Wix Harmony or Studio editor, Wix has separate pages: [Harmony](https://support.wix.com/en/article/wix-harmony-editor-embedding-a-link-or-html-code) and [Studio](https://support.wix.com/en/article/studio-editor-adding-an-html-iframe-element).

### Squarespace

<!-- Source: https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks (opened 2026-11-29) -->

1. Edit the page, hover over the section, and click **+** (Add block).
2. Choose **Code**.
3. Click the pencil icon on the block.
4. In the **Mode** menu, choose **HTML**, so the code runs instead of showing as text.
5. Paste the snippet and save.

Squarespace says adding JavaScript or an iframe to a code block needs the Core, Plus, or Advanced plan. Check your own plan on Squarespace's page before you start: [Code blocks](https://support.squarespace.com/hc/en-us/articles/206543167-Code-blocks). While you are logged in, a code block may not display in the editor. Use **Preview**, or open the live page, to check it.

### GoDaddy Websites + Marketing

<!-- Source: https://www.godaddy.com/help/add-html-or-custom-code-to-my-site-27252 (opened 2026-11-29) -->

1. From your GoDaddy product page, expand **Websites + Marketing** and click **Manage** next to your site.
2. Go to the page and place where the form should appear, and add a section.
3. Search for the **HTML** section and click **Add**.
4. Paste the snippet into the **Custom Code** field.
5. Leave **Forced Height** blank for automatic height, or enter a pixel value if the form is cut off.
6. Use **Preview** to check it, then publish your site.

GoDaddy's own steps: [Add HTML or custom code to my site](https://www.godaddy.com/help/add-html-or-custom-code-to-my-site-27252).

### Webflow

<!-- Source: https://university.webflow.com/videos/custom-code-embed (opened 2026-11-29). The lesson page https://university.webflow.com/lesson/custom-code-embed redirects to a help.webflow.com article that returned 403 when fetched. -->

1. In the Designer, open the Add panel and drag a **Code Embed** element from the advanced section into a container or div on your page.
2. Paste the snippet into the Code Embed element, then save and close.
3. Use Preview mode to check it. If the form does not show, turn on **Enable custom code**, or publish to staging.

Webflow's own page: [Code Embed element](https://university.webflow.com/videos/custom-code-embed).

### Another site builder

Any builder that lets you add a block of raw HTML will take the same snippet. Look for an element called Custom HTML, Embed, or Code.

## Send people to your own page after they submit

By default, someone who submits the form sees the form's completion message. To send them to a page on your own website instead, such as a thank-you page:

1. Open the form's **Setup** step.
2. In **After submitting, send people to**, enter the full address, for example `https://yourwebsite.com/thank-you`. It must start with `https://`.
3. Click **Save & Continue**.

This works with every way of sharing the form: the form link, the inline snippet, the popup button, and the basic iframe. With the inline snippet and the popup button, the whole page moves to your address. With the basic iframe, your page loads inside the frame. Leave the field blank to show the completion message again.

## See which campaign a submission came from

When the form is on your website through the inline snippet or the popup button, DocJacket records where the visitor came from: the `utm_` campaign tags and `ref` value in your page's address, and the address of the page itself. For example, if someone reaches `https://yourwebsite.com/submit?utm_source=newsletter&ref=jo` from your newsletter and submits the form, the submission shows **From the website:** with **Source:** newsletter, **Referral:** jo, and **Page:** with the address.

You see this line on the submission in your **Inbox** and on the deal's **Forms** tab. It is information only. It never fills in or changes anything on the deal. The basic iframe and the plain form link don't record it.

## No-code alternative: a link or a QR code

If you only want a button or a menu item that opens the form, you do not need a snippet. On the **Link** tab, click **Copy link**, then point a button or menu item on your site at that URL. The form opens on its own page with no DocJacket account needed. Link it from your "Submit a deal" menu item, or print the **QR code** tab's PNG for flyers.

## Troubleshooting

**The form does not show.** Check these in order:

1. Embedding is **Off**. Copying a snippet turns it on, but someone may have switched it off since. Open the form's **Share** step, go to the **Embed** tab, and turn it **On**.
2. The form is switched off. A form that is turned off does not accept submissions.
3. Your site builder is removing the snippet. Try the basic iframe, and check the plan notes in your builder's section above.
4. The page is not on HTTPS. The form can only be shown on HTTPS sites.

**The form is cut off or has an extra scrollbar.** Use the inline snippet, which resizes to fit. With the basic iframe, raise the `min-height` value in the snippet (it starts at 600 pixels). On Wix and GoDaddy, make the element or section taller.

**People aren't sent to your page after submitting.** Check the address in **After submitting, send people to** on the form's **Setup** step. It must start with `https://`.

**"Bot check failed. Please try again."** The bot check on an embedded form did not pass. Refresh the page and submit again.

**Where submissions and alerts go.** Submissions from your website arrive in the same place as ones from a shared link. See [Applying Form Submissions](./applying-form-submissions.md). The email alert goes to the person who created the form, or who created the link. If none of them is an active member of your organization, it goes to your organization's owners and admins.
