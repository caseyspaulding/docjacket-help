// Walkthroughs for docs/ai-features/text-the-assistant.mdx, drawn as a phone.
//
// Sofia's answers follow the shape of real replies seen in a live test on 2026-12-27; deals and
// numbers are invented. The linking card uses the words the app shows today (docjacket-v3
// features/settings/sms/sms-assistant-link.component.ts). The STOP and START replies are the
// phone service's own standard texts: DocJacket's STOP reply does not reach the phone.
import React from 'react';
import {Sk, Typed, click, on, typedEnd} from './parts';
import type {Flow, Step} from './types';

const CONTACT = 'Sofia';
const SETTINGS_URL = 'app.docjacket.com/settings/sms';
const MOBILE = '(555) 010-0142';
const CODE = '482913';

// ─── Texting ──────────────────────────────────────────────────────────────────────────────

const TYPE_AT = 500;
const TYPE_MS = 40;
const sentAt = (ask: string) => typedEnd(ask, TYPE_AT, TYPE_MS) + 1000;
const replyAt = (ask: string) => sentAt(ask) + 1700;

/** One text typed and sent, and the reply. */
const Thread = ({t, ask, reply}: {t: number; ask: string; reply: React.ReactNode}) => {
  const sent = sentAt(ask);
  const replied = replyAt(ask);
  return (
    <div className="cw-phone">
      <div className="cw-phone__log">
        <span className={`cw-text cw-text--me cw-pop${on(t >= sent)}`}>{ask}</span>
        <span className="cw-phone__in">
          <span className={`cw-text cw-text--them cw-pop${on(t >= replied)}`}>{reply}</span>
          <span className={`cw-typing cw-fade${on(t >= sent + 500 && t < replied)}`}>
            <i />
            <i />
            <i />
          </span>
        </span>
      </div>
      <div className="cw-phone__composer">
        <span className={`cw-phone__draft${on(t >= sent, 'is-sent')}`}>
          <Typed text={ask} t={t} start={TYPE_AT} ms={TYPE_MS} />
        </span>
        <span className={`cw-send cw-send--text${on(t >= sent - 200 && t < sent + 200, 'is-pressed')}`} data-cw="send">
          <svg viewBox="0 0 16 16">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </span>
      </div>
    </div>
  );
};

export const textStep = (short: string, text: React.ReactNode, ask: string, reply: React.ReactNode, read = 5200): Step => ({
  short,
  text,
  url: CONTACT,
  window: 'phone',
  duration: replyAt(ask) + read,
  cursor: click(sentAt(ask) - 900, 'send'),
  render: (t) => <Thread t={t} ask={ask} reply={reply} />,
});

export const textQuestions: Flow = {
  layout: 'phone',
  caption:
    'An animated example of texting Sofia three questions: which files close this week, how many deals you have, and the key dates on one deal. She answers each one by text.',
  note: 'Example deals. The wording of an answer can vary.',
  steps: [
    textStep(
      'What closes this week',
      'Ask which files close this week. Sofia texts the total and the soonest ones. The full list is in the app.',
      'Which files close this week?',
      '5 deals close from Mon 6/1 through Mon 6/8. Soonest: 2208 DEMO Cypress Bend Ct Tue 6/2, 1418 DEMO Egret Shores Dr Wed 6/3, 612 DEMO Bluebonnet Trail Fri 6/5. 2 more not shown - the full list is in the DocJacket app.',
    ),
    textStep(
      'How many deals you have',
      'Ask how many deals you have. Sofia counts them all, then the open ones.',
      'How many deals do I have?',
      "You have 24 deals in all, and 18 of them are open. Of the open ones, 11 are deals you're personally on.",
    ),
    textStep(
      'Dates on one deal',
      'Name a deal and ask for its key dates. Sofia lists the soonest first.',
      'What are the key dates for 612 DEMO Bluebonnet Trail?',
      'This deal has 4 key dates. Soonest: Inspection Deadline Fri 5/15, Financing Deadline Wed 5/27, Final Walkthrough Thu 6/4. 1 more not shown - the full list is in the DocJacket app.',
    ),
  ],
};

// ─── Linking a phone ──────────────────────────────────────────────────────────────────────

/** The Text the assistant card in Settings, SMS. */
const LinkCard = ({children}: {children: React.ReactNode}) => (
  <div className="cw-smspage">
    <span className="cw-h">SMS</span>
    <div className="cw-smscard">
      <span className="cw-smscard__title">Text the assistant</span>
      <span className="cw-smscard__body">Link your mobile number, then text plain-language questions.</span>
      <span className="cw-smscard__number">
        Text the assistant at <Sk w={5} dark />
      </span>
      <div className="cw-smscard__stack">{children}</div>
    </div>
  </div>
);

const NumberForm = ({t, typeAt, pressAt}: {t: number; typeAt: number; pressAt: number}) => (
  <>
    <span className={`cw-input cw-input--phone${on(t >= typeAt - 200 && t < pressAt, 'is-focus')}`} data-cw="number">
      <Typed text={MOBILE} t={t} start={typeAt} ms={70} />
    </span>
    <span
      className={`cw-btn cw-btn--primary cw-btn--phone${on(t >= pressAt && t < pressAt + 350, 'is-pressed')}`}
      data-cw="send-code">
      Send code
    </span>
  </>
);

const CodeForm = ({t, typeAt, pressAt}: {t: number; typeAt: number; pressAt: number}) => (
  <>
    <span className="cw-smscard__body">Enter the 6-digit code we texted to {MOBILE}</span>
    <span className={`cw-input cw-input--phone${on(t >= typeAt - 200 && t < pressAt, 'is-focus')}`} data-cw="code">
      <Typed text={CODE} t={t} start={typeAt} ms={130} />
    </span>
    <span
      className={`cw-btn cw-btn--primary cw-btn--phone${on(t >= pressAt && t < pressAt + 350, 'is-pressed')}`}
      data-cw="confirm">
      Confirm
    </span>
  </>
);

const Linked = () => (
  <>
    <span className="cw-linked">
      <svg viewBox="0 0 16 16">
        <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      <span>
        Your mobile <b>{MOBILE}</b> is linked — text the number above anytime.
      </span>
    </span>
    <span className="cw-btn cw-btn--phone">Unlink</span>
  </>
);

/** Screens stacked in one place, one shown at a time, so the card never changes size. */
const Stack = ({show, items}: {show: number; items: React.ReactNode[]}) => (
  <>
    {items.map((it, i) => (
      <div key={i} className={`cw-smscard__layer cw-fade${on(i === show)}`}>
        {it}
      </div>
    ))}
  </>
);

const sendCodeStep: Step = {
  short: 'Add your number',
  text: (
    <>
      Go to <b>Settings → SMS</b>. In the <b>Text the assistant</b> card, enter your mobile number and choose{' '}
      <b>Send code</b>.
    </>
  ),
  url: SETTINGS_URL,
  duration: 5200,
  cursor: [...click(200, 'number'), ...click(2500, 'send-code')],
  render: (t) => (
    <LinkCard>
      <Stack show={0} items={[<NumberForm key="n" t={t} typeAt={1100} pressAt={3200} />]} />
    </LinkCard>
  ),
};

const CONFIRM_AT = 6000;
const enterCodeStep: Step = {
  short: 'Enter the code',
  text: 'Enter the 6-digit code we text you. Your phone is linked, and you can start texting.',
  url: (t) => (t < 2800 ? CONTACT : SETTINGS_URL),
  window: (t) => (t < 2800 ? 'phone' : 'browser'),
  duration: 9600,
  cursor: [...click(3000, 'code'), ...click(CONFIRM_AT - 700, 'confirm')],
  render: (t) => (
    <>
      <div className={`cw-layer cw-fade${on(t < 2800)}`}>
        <div className="cw-phone">
          <div className="cw-phone__log">
            <span className={`cw-text cw-text--them cw-pop${on(t >= 400)}`}>
              Your DocJacket verification code is {CODE}. It expires in 10 minutes. Reply STOP to opt out.
            </span>
          </div>
        </div>
      </div>
      <div className={`cw-layer cw-fade${on(t >= 2800)}`}>
        <LinkCard>
          <Stack
            show={t < CONFIRM_AT + 400 ? 0 : 1}
            items={[<CodeForm key="c" t={t} typeAt={4000} pressAt={CONFIRM_AT} />, <Linked key="l" />]}
          />
        </LinkCard>
      </div>
    </>
  ),
};

export const linkPhone: Flow = {
  layout: 'phone',
  caption:
    'An animated walkthrough of linking a phone in Settings, SMS with a 6-digit code, then texting STOP to opt out, texting START to allow texts again, and linking the phone again in Settings, SMS.',
  note: 'A simplified drawing with an example number and code.',
  steps: [
    sendCodeStep,
    enterCodeStep,
    textStep(
      'Stop texts',
      <>
        Reply <b>STOP</b> any time. Texts stop and your phone is unlinked.
      </>,
      'STOP',
      'You have successfully been unsubscribed. You will not receive any more messages from this number. Reply START to resubscribe.',
      4200,
    ),
    textStep(
      'Allow texts again',
      <>
        To come back, text <b>START</b>. This allows texts again, but your phone is still not linked.
      </>,
      'START',
      'You have successfully been re-subscribed to messages from this number. Reply HELP for help. Reply STOP to unsubscribe. Msg&Data Rates May Apply.',
      4200,
    ),
    {
      ...sendCodeStep,
      short: 'Link it again',
      text: (
        <>
          Go back to <b>Settings → SMS</b>, send a new code and enter it. Sofia answers again once your phone is linked.
        </>
      ),
    },
  ],
};
