import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// The facts these questions turn on must be on the source page and on the plain-markdown copy
// a helper reads, or the answer goes wrong or stops short.

const PAGES = {
  anchorDates: {
    source: 'docs/calendar/anchor-dates.md',
    copy: 'static/docs/calendar/anchor-dates.md',
  },
  reports: {
    source: 'docs/reports/transaction-reports.mdx',
    copy: 'static/docs/reports/transaction-reports.md',
  },
  faq: {
    source: 'docs/getting-started/docjacket-faq.md',
    copy: 'static/docs/getting-started/docjacket-faq.md',
  },
  emailAutomation: {
    source: 'docs/tasks/email-automation.mdx',
    copy: 'static/docs/tasks/email-automation.md',
  },
};

async function sourceAndCopy(page) {
  return [
    ['source', await readFile(page.source, 'utf8')],
    ['copy', await readFile(page.copy, 'utf8')],
  ];
}

describe('HelpAnswerGapsCopyTests', () => {
  it('a: Use your own wording says DocJacket key dates are read-only and how to rename a copy', async () => {
    for (const [where, text] of await sourceAndCopy(PAGES.anchorDates)) {
      assert.match(text, /DocJacket's own key dates are read-only\./, where);
      assert.match(text, /\*\*Copy to My Key Dates\*\*/, where);
      assert.match(text, /add the copy to your Playbook in place of DocJacket's\./, where);
      assert.match(text, /A Playbook that still holds DocJacket's keeps its name\./, where);
    }
  });

  it('b: the report article says what the Key Dates section prints and that a key date note does not print', async () => {
    for (const [where, text] of await sourceAndCopy(PAGES.reports)) {
      assert.match(text, /The \*\*Key Dates\*\* section prints each key date's name, date and status\./, where);
      assert.match(text, /A note written on a key date does not print\./, where);
    }
  });

  it('c: the FAQ says DocJacket is its own product and not a Keller Williams product', async () => {
    for (const [where, text] of await sourceAndCopy(PAGES.faq)) {
      assert.match(text, /DocJacket is its own product\./, where);
      assert.match(text, /It is not a Keller Williams product and is not part of KW Command\./, where);
      assert.match(
        text,
        /\[download a deal's documents as a bundle for it\]\(\.\.\/documents\/send-to-compliance\.mdx\)/,
        where,
      );
    }
  });

  it('d: the task email article says how a task waits for its email and how to attach documents by category', async () => {
    for (const [where, text] of await sourceAndCopy(PAGES.emailAutomation)) {
      assert.match(text, /### Can a task stay open until its email is sent\?/, where);
      assert.match(text, /A task you have not checked off stays open while its email waits to be sent\./, where);
      assert.match(text, /\*\*Mark this task complete when the email sends\*\* under \*\*Scheduled emails\*\*/, where);
      assert.match(text, /\*\*Complete task after sending\*\* when you send from the task/, where);
      assert.match(text, /pick the categories under \*\*Attach documents\*\* on the task's email in the Playbook\./, where);
      assert.match(text, /DocJacket attaches the deal's documents in those categories\./, where);
      assert.match(text, /tick them under \*\*Auto-Attach Documents\*\* on the email template\./, where);
    }
  });
});
