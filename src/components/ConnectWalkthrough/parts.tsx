// Shared pieces for the walkthrough steps. Everything a step will show is laid out from t = 0;
// cues only flip classes that change opacity, transform or colour, so nothing reflows.
//
// Screens that belong to another company (Claude, ChatGPT, a terminal) are drawn as plain
// sketches: only the labels the help page names are written out, and everything else is a grey
// bar. DocJacket's own screens use the words the app shows today (docjacket-v3).
import React from 'react';
import type {CursorKey} from './types';

export const FINAL = Number.POSITIVE_INFINITY;

export const on = (flag: boolean, cls = 'is-on'): string => (flag ? ` ${cls}` : '');

/** Move the pointer to `to` at `at`, and press it 700ms later. */
export const click = (at: number, to: string): CursorKey[] => [
  {at, to},
  {at: at + 700, to, click: true},
];

/** Text that types in place; the untyped rest is laid out invisibly so nothing reflows. */
export const Typed = ({text, t, start, ms = 45}: {text: string; t: number; start: number; ms?: number}) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((t - start) / ms)));
  return (
    <>
      {text.slice(0, n)}
      <span className="cw-ghost">{text.slice(n)}</span>
    </>
  );
};

/** When text typed from `start` at `ms` per character is finished. */
export const typedEnd = (text: string, start: number, ms = 45): number => start + text.length * ms;

/** A grey bar standing in for text we don't spell out. */
export const Sk = ({w, dark = false}: {w: number | string; dark?: boolean}) => (
  <span className={`cw-sk${dark ? ' cw-sk--dark' : ''}`} style={{width: typeof w === 'number' ? `${w}em` : w}} />
);

export const Check = ({on: ticked}: {on: boolean}) => (
  <span className={`cw-box${ticked ? ' is-on' : ''}`}>
    <svg viewBox="0 0 16 16">
      <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  </span>
);

// ─── Chat apps (Claude, ChatGPT): a neutral sketch ─────────────────────────────────────────

export const ChatSide = ({items}: {items: {label?: string; cw?: string; on?: boolean; w?: number}[]}) => (
  <div className="cw-side">
    <Sk w={4} dark />
    <div className="cw-side__list">
      {items.map((it, i) =>
        it.label ? (
          <span key={i} className={`cw-side__item${on(!!it.on)}`} data-cw={it.cw}>
            {it.label}
          </span>
        ) : (
          <span key={i} className="cw-side__item">
            <Sk w={it.w ?? 4.5} />
          </span>
        ),
      )}
    </div>
  </div>
);

/** A chat with one question typed and sent, and DocJacket's answer. */
export const ChatAnswer = ({
  t,
  question,
  typeAt,
  sentAt,
  answerAt,
  chip,
  popover,
}: {
  t: number;
  question: string;
  typeAt: number;
  sentAt: number;
  answerAt: number;
  chip?: React.ReactNode;
  popover?: React.ReactNode;
}) => (
  <div className="cw-chat">
    <div className="cw-chat__log">
      <div className={`cw-bubble cw-pop${on(t >= sentAt)}`}>{question}</div>
      <div className={`cw-tool cw-pop${on(t >= sentAt + 500)}`}>
        <span className={`cw-spin${on(t < answerAt)}`} />
        DocJacket <span className="cw-tool__name">get_next_required_actions</span>
      </div>
      <div className="cw-answer">
        {DEMO_ATTENTION.map((d, i) => (
          <div key={d.deal} className={`cw-answer__row cw-slide${on(t >= answerAt + i * 450)}`}>
            <span className="cw-answer__n">{i + 1}</span>
            <span>
              <b>{d.deal}</b> {d.why}
            </span>
          </div>
        ))}
      </div>
    </div>
    <div className="cw-composer">
      {popover}
      {chip}
      <span className={`cw-composer__text${on(t >= sentAt, 'is-sent')}`}>
        <Typed text={question} t={t} start={typeAt} ms={32} />
      </span>
      <span className={`cw-send${on(t >= sentAt - 300 && t < sentAt + 200, 'is-pressed')}`} data-cw="send">
        <svg viewBox="0 0 16 16">
          <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
    </div>
  </div>
);

// Invented DEMO deals; the reasons echo the "Try it" example on the Claude help page.
export const DEMO_ATTENTION = [
  {deal: '1418 DEMO Egret Shores Dr:', why: 'inspection deadline passed 2 days ago.'},
  {deal: '612 DEMO Bluebonnet Trail:', why: "listing agent hasn't been emailed in 5 days."},
  {deal: '2208 DEMO Cypress Bend Ct:', why: 'closing Friday, loan commitment not in.'},
];

// ─── DocJacket screens ────────────────────────────────────────────────────────────────────

const Wordmark = () => <span className="cw-wordmark">DocJacket</span>;

/** The DocJacket sign-in page (docjacket-v3 features/auth/login). */
export const DjSignIn = ({t, pressAt}: {t: number; pressAt: number}) => (
  <div className="cw-dj">
    <div className="cw-dj__card cw-dj__card--narrow">
      <Wordmark />
      <div className="cw-dj__title">Sign in</div>
      <span className={`cw-dj__auth${on(t >= pressAt && t < pressAt + 400, 'is-pressed')}`} data-cw="google">
        Sign in with Google
      </span>
      <span className="cw-dj__or">or</span>
      <span className="cw-dj__auth">Sign in with Microsoft</span>
      <span className="cw-dj__or">or</span>
      <span className="cw-dj__email">you@example.com</span>
      <span className="cw-dj__auth cw-dj__auth--muted">Email me a sign-in link</span>
    </div>
  </div>
);

const SCOPES = [
  {title: 'Read your data', body: 'Transactions, tasks, key dates, and contacts.'},
  {title: 'Update your data', body: 'Tasks, key dates, Playbooks, and status. Internal changes only — no emails are sent.'},
  {
    title: 'Act on your behalf',
    body: 'Send emails to your clients and agents, and make changes. Emails are shown to you for a yes before they go out, or wait for approval in DocJacket if your organization reviews them.',
  },
];

const TOOLSETS = [
  'Disclosure packages',
  'Offers',
  'Forms: build and share online forms',
  'Playbook builder: draft and save Playbooks',
];

/**
 * DocJacket's consent screen (docjacket-v3 Features/Mcp/OAuth/McpOAuthEndpoints.cs, BuildConsentHtml).
 * It lists the access the app asked for; the optional extras start unticked.
 */
export const DjConsent = ({
  t,
  app,
  initial,
  tone,
  returnTo,
  allowAt,
}: {
  t: number;
  app: string;
  initial: string;
  tone: string;
  returnTo?: string;
  allowAt: number;
}) => (
  <div className="cw-dj">
    <div className="cw-dj__card cw-consent">
      <div className="cw-consent__head">
        <span className="cw-consent__logo" style={{background: tone}}>
          {initial}
        </span>
        <span>
          <span className="cw-consent__h1">
            Connect {app} to <Wordmark />
          </span>
          <span className="cw-consent__lede">Review the access this app is requesting.</span>
        </span>
      </div>
      {returnTo && (
        <span className="cw-consent__return">
          After you allow, you'll go back to <b>{returnTo}</b>.
        </span>
      )}
      <span className="cw-consent__identity">
        Signed in as <b>jordan@example.com</b> · <span className="cw-link">Switch account</span>
      </span>
      <span className="cw-consent__label">What it can do</span>
      {SCOPES.map((s, i) => (
        <span key={s.title} className={`cw-scope cw-slide${on(t >= 400 + i * 450)}`}>
          <span className="cw-scope__icon">
            <svg viewBox="0 0 24 24">
              <polyline points="20 6 9 17 4 12" fill="none" stroke="currentColor" strokeWidth="3" />
            </svg>
          </span>
          <span>
            <span className="cw-scope__title">{s.title}</span>
            <span className="cw-scope__body">{s.body}</span>
          </span>
        </span>
      ))}
      <span className="cw-consent__label">Also allow (optional)</span>
      <div className="cw-toolsets">
        {TOOLSETS.map((l) => (
          <span key={l} className="cw-toolset">
            <Check on={false} />
            {l}
          </span>
        ))}
      </div>
      <div className="cw-consent__actions">
        <span className="cw-dj__btn cw-dj__btn--ghost">Cancel</span>
        <span
          className={`cw-dj__btn cw-dj__btn--primary${on(t >= allowAt && t < allowAt + 400, 'is-pressed')}`}
          data-cw="allow">
          Allow
        </span>
      </div>
    </div>
  </div>
);

// ─── Terminal ─────────────────────────────────────────────────────────────────────────────

export interface TermLine {
  /** Prompt shown before typed input ('$', '>', or '' for output). */
  prompt?: string;
  text: string;
  /** When typing starts; output lines appear whole at this time. */
  at: number;
  ms?: number;
  dim?: boolean;
}

export const Terminal = ({t, lines, children}: {t: number; lines: TermLine[]; children?: React.ReactNode}) => (
  <div className="cw-term">
    {lines.map((l, i) => {
      const typed = l.prompt !== undefined && l.prompt !== '';
      return (
        <div key={i} className={`cw-term__line${l.dim ? ' is-dim' : ''} cw-fade${on(t >= l.at - (typed ? 300 : 0))}`}>
          {typed && <span className="cw-term__prompt">{l.prompt}</span>}
          {typed ? <Typed text={l.text} t={t} start={l.at} ms={l.ms ?? 38} /> : l.text}
        </div>
      );
    })}
    {children}
  </div>
);
