// Asking Sofia for a change by text, for docs/ai-features/text-the-assistant.mdx.
//
// Her texts are the fixed lines in docjacket-v3 Features/Sms/Assistant/SmsPreparedWorkText.cs. The card uses
// the words of features/help-chat/ask-ai-plan-card.component.ts and email-draft-card.component.ts.
// Deals and people are invented.
import React from 'react';
import {Sk, click, on} from './parts';
import {textStep} from './textFlows';
import type {Flow, Step} from './types';

const APP_URL = 'app.docjacket.com';
const LINK = <span className="cw-text__link">app.docjacket.com/dashboard?sofia=…</span>;

const prepared = (what: string, deal: string) => (
  <>
    I prepared {what} on {deal}.
    <br />
    Review and approve in DocJacket: {LINK}
  </>
);

// ─── The card in DocJacket ────────────────────────────────────────────────────────────────

const READY = 'Ready to do — nothing happens until you approve';

const Line = ({label, children}: {label: string; children: React.ReactNode}) => (
  <span className="cw-plan__line">
    <span className="cw-plan__label">{label}</span> {children}
  </span>
);

/** Things that take turns in one place; the tallest sets the size, so nothing reflows. */
const Turns = ({show, items}: {show: number; items: React.ReactNode[]}) => (
  <span className="cw-turns">
    {items.map((it, i) => (
      <span key={i} className={`cw-fade${on(i === show)}`}>
        {it}
      </span>
    ))}
  </span>
);

const Card = ({
  heading,
  children,
  foot,
  scrolled = false,
}: {
  heading: React.ReactNode;
  children: React.ReactNode;
  foot?: React.ReactNode;
  /** A card taller than the phone: move up to its buttons. */
  scrolled?: boolean;
}) => (
  <div className="cw-sofia">
    <div className={`cw-sofia__in${on(scrolled, 'is-scrolled')}`}>
      <span className="cw-sofia__head">
        <span className="cw-contact__face" />
        Sofia
      </span>
      <div className="cw-plan">
        <span className="cw-plan__head">{heading}</span>
        <div className="cw-plan__row">{children}</div>
        {foot}
      </div>
    </div>
  </div>
);

const Foot = ({t, pressAt, hideAt}: {t: number; pressAt?: number; hideAt?: number}) => (
  <span className={`cw-plan__foot cw-fade${on(hideAt === undefined || t < hideAt)}`}>
    <span
      className={`cw-btn cw-btn--primary cw-btn--phone${on(pressAt !== undefined && t >= pressAt && t < pressAt + 350, 'is-pressed')}`}
      data-cw="approve">
      Approve all (1)
    </span>
    <span className="cw-btn cw-btn--ghost cw-btn--phone">Dismiss all</span>
  </span>
);

const RowButtons = ({edit = true}: {edit?: boolean}) => (
  <span className="cw-plan__btns">
    {edit && (
      <span className="cw-btn cw-btn--ghost cw-btn--phone" data-cw="edit">
        Edit
      </span>
    )}
    <span className="cw-btn cw-btn--ghost cw-btn--phone">Dismiss</span>
  </span>
);

const cardStep = (step: Omit<Step, 'url' | 'window'>): Step => ({...step, url: APP_URL});

// ─── 3. Move a closing date ───────────────────────────────────────────────────────────────

const EGRET = '1418 DEMO Egret Shores Dr';
const OLD = '2027-06-04';
const ASKED = '2027-06-11';
const EDITED = '2027-06-14';

const DateLines = ({to}: {to: string}) => (
  <>
    <span className="cw-plan__title">Change Closing Date</span>
    <Line label="Closing Date">
      {OLD} → {to}
    </Line>
    <Line label="Also">no other date or task on this deal moves</Line>
    <Line label="Undo">puts this date and everything listed above back, for 7 days</Line>
  </>
);

const EDIT_AT = 2300;
const SAVE_AT = 5600;
const APPROVE_AT = 1500;
const UNDO_AT = 1700;

export const textMoveDate: Flow = {
  layout: 'phone',
  caption:
    'An animated example of moving a closing date by text. You text the new date, Sofia texts back a link, and replying YES approves nothing. In DocJacket the card shows the old and new date; you edit it, approve it, and can undo it for 7 days.',
  note: 'A simplified drawing with an example deal.',
  steps: [
    textStep(
      'Text the change',
      'Name the deal and the new date. Sofia prepares the change and texts you a link. The deal has not changed yet.',
      `Move the closing date on ${EGRET} to June 11`,
      prepared('a key date change', EGRET),
    ),
    textStep(
      "YES doesn't approve",
      'Replying YES approves nothing. Sofia texts the link again.',
      'YES',
      <>Nothing is approved by text. Approve it in DocJacket: {LINK}</>,
      4200,
    ),
    cardStep({
      short: 'Check or edit it',
      text: (
        <>
          Open the link to see the card. To change the date first, choose <b>Edit</b>, then <b>Save</b>.
        </>
      ),
      duration: 8600,
      cursor: [...click(EDIT_AT - 700, 'edit'), ...click(SAVE_AT - 700, 'save')],
      render: (t) => {
        const editing = t >= EDIT_AT + 250 && t < SAVE_AT + 250;
        return (
          <Card heading={READY} foot={<Foot t={t} />}>
            <DateLines to={t >= SAVE_AT + 250 ? EDITED : ASKED} />
            <Turns
              show={editing ? 1 : 0}
              items={[
                <RowButtons key="b" />,
                <span key="e" className="cw-plan__edit">
                  <span className="cw-plan__label">New date</span>
                  <span className="cw-input cw-input--phone is-focus">
                    <Turns show={t >= 4000 ? 1 : 0} items={['06/11/2027', '06/14/2027']} />
                  </span>
                  <span className="cw-plan__btns">
                    <span
                      className={`cw-btn cw-btn--primary cw-btn--phone${on(t >= SAVE_AT && t < SAVE_AT + 350, 'is-pressed')}`}
                      data-cw="save">
                      Save
                    </span>
                    <span className="cw-btn cw-btn--ghost cw-btn--phone">Cancel</span>
                  </span>
                </span>,
              ]}
            />
          </Card>
        );
      },
    }),
    cardStep({
      short: 'Approve it',
      text: (
        <>
          Choose <b>Approve all</b>. Now the closing date moves.
        </>
      ),
      duration: 5200,
      cursor: click(APPROVE_AT - 700, 'approve'),
      render: (t) => {
        const done = t >= APPROVE_AT + 500;
        return (
          <Card
            heading={<Turns show={done ? 1 : 0} items={[READY, 'Done']} />}
            foot={<Foot t={t} pressAt={APPROVE_AT} hideAt={APPROVE_AT + 500} />}>
            <DateLines to={EDITED} />
            <Turns show={done ? 1 : 0} items={[<RowButtons key="b" />, <DoneRow key="d" undo />]} />
          </Card>
        );
      },
    }),
    cardStep({
      short: 'Undo if you need to',
      text: (
        <>
          <b>Undo</b> stays on the card for 7 days. It puts the closing date back.
        </>
      ),
      duration: 5200,
      cursor: click(UNDO_AT - 700, 'undo'),
      render: (t) => {
        const undone = t >= UNDO_AT + 500;
        return (
          <Card heading={<Turns show={undone ? 1 : 0} items={['Done', 'Finished']} />}>
            <DateLines to={EDITED} />
            <Turns
              show={undone ? 1 : 0}
              items={[
                <DoneRow key="d" undo pressed={t >= UNDO_AT && t < UNDO_AT + 350} />,
                <span key="u" className="cw-plan__state">
                  Undone
                </span>,
              ]}
            />
          </Card>
        );
      },
    }),
  ],
};

function DoneRow({undo = false, pressed = false}: {undo?: boolean; pressed?: boolean}) {
  return (
    <span className="cw-plan__done">
      <span className="cw-plan__state cw-plan__state--ok">
        <svg viewBox="0 0 16 16">
          <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        </svg>
        Done
      </span>
      <span className="cw-plan__btns">
        <span className="cw-btn cw-btn--ghost cw-btn--phone">Show me</span>
        {undo && (
          <span className={`cw-btn cw-btn--ghost cw-btn--phone${on(pressed, 'is-pressed')}`} data-cw="undo">
            Undo
          </span>
        )}
      </span>
    </span>
  );
}

// ─── 4. Draft the buyer an email ──────────────────────────────────────────────────────────

const BLUEBONNET = '612 DEMO Bluebonnet Trail';

export const textDraftEmail: Flow = {
  layout: 'phone',
  caption:
    'An animated example of drafting an email by text. You ask for the key dates on a deal, then ask Sofia to email them to the buyer. She texts back a link. The email waits on a card in DocJacket with the recipient, subject and full message, and nothing is sent until you approve it.',
  note: 'A simplified drawing with an example deal and buyer. The wording of an answer or email can vary.',
  steps: [
    textStep(
      'Ask for the dates',
      'Ask for the key dates on the deal.',
      `What are the key dates for ${BLUEBONNET}?`,
      'This deal has 4 key dates. Soonest: Inspection Deadline Fri 5/15, Financing Deadline Wed 5/27, Final Walkthrough Thu 6/4. 1 more not shown - the full list is in the DocJacket app.',
      4200,
    ),
    textStep(
      'Ask for the email',
      'Ask Sofia to email those dates to the buyer. She drafts it and texts you a link. Nothing has been sent.',
      'Email the buyer those dates, but let me review it first',
      prepared('an update to the client', BLUEBONNET),
    ),
    cardStep({
      short: 'Review the draft',
      text: (
        <>
          Open the link and read the whole email. It waits there until you choose <b>Approve all</b> or <b>Dismiss</b>. An
          approved email can't be undone.
        </>
      ),
      duration: 8000,
      render: (t) => (
        <Card heading={READY} foot={<Foot t={t} />} scrolled={t >= 4200}>
          <span className="cw-mail">
            <span className="cw-plan__title">Email Jamie Demo</span>
            <Line label="To">Jamie Demo &lt;jamie@example.com&gt; (buyer)</Line>
            <Line label="From">Your connected mailbox</Line>
            <Line label="Subject">Key dates for {BLUEBONNET}</Line>
            <span className={`cw-mail__body cw-fade${on(t >= 700)}`}>
              Hi Jamie,
              <br />
              Here are the key dates:
              <br />
              Inspection Deadline: Fri 5/15
              <br />
              Financing Deadline: Wed 5/27
              <br />
              Final Walkthrough: Thu 6/4
              <br />
              Closing Date: Fri 6/5
            </span>
          </span>
          <span className="cw-plan__state">Sends email — can't be undone</span>
          <RowButtons />
        </Card>
      ),
    }),
  ],
};

// ─── 5. Add a task ────────────────────────────────────────────────────────────────────────

const CYPRESS = '2208 DEMO Cypress Bend Ct';

export const textAddTask: Flow = {
  layout: 'phone',
  caption:
    'An animated example of adding a task by text. You text the task, the deal and the due date, Sofia texts back a link, and the task is added when you approve the card in DocJacket.',
  note: 'A simplified drawing with an example deal.',
  steps: [
    textStep(
      'Text the task',
      'Say what the task is, which deal it is on and when it is due. Sofia prepares it and texts you a link.',
      `Add a task to call the lender on ${CYPRESS}, due June 1`,
      prepared('new tasks', CYPRESS),
    ),
    cardStep({
      short: 'Approve it',
      text: (
        <>
          Open the link, check the due date and who it is assigned to, and choose <b>Approve all</b>. The task is added to the
          deal.
        </>
      ),
      duration: 7600,
      cursor: click(2600, 'approve'),
      render: (t) => {
        const done = t >= 3800;
        return (
          <Card
            heading={<Turns show={done ? 1 : 0} items={[READY, 'Done']} />}
            foot={<Foot t={t} pressAt={3300} hideAt={3800} />}>
            <span className="cw-plan__title">Add a task</span>
            <Line label="Task">Call the lender — due Jun 1</Line>
            <Line label="Assigned to">
              <Sk w={6} dark /> (by default)
            </Line>
            <Turns show={done ? 1 : 0} items={[<RowButtons key="b" />, <DoneRow key="d" />]} />
          </Card>
        );
      },
    }),
  ],
};
