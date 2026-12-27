// The walkthroughs, one per connect guide. Each step's `text` is the step as its help page
// words it (docs/ai-access/*.mdx); keep them in step when a page changes. Deals are invented
// DEMO deals; no real customer data, and no token is ever drawn (keys show as dots).
import React from 'react';
import {textAddTask, textDraftEmail, textMoveDate} from './textChangeFlows';
import {linkPhone, textQuestions} from './textFlows';
import type {Flow, Step} from './types';
import {
  ChatAnswer,
  ChatSide,
  Check,
  DEMO_ATTENTION,
  DjConsent,
  DjSignIn,
  FINAL,
  Sk,
  Terminal,
  Typed,
  click,
  on,
  type TermLine,
} from './parts';

const MCP_URL = 'https://mcp.docjacket.com/mcp';
const SIGN_IN_URL = 'app.docjacket.com/auth/login';
const CONSENT_URL = 'app.docjacket.com/oauth/authorize';

const code = (s: string) => <code>{s}</code>;

// ─── Shared step builders ─────────────────────────────────────────────────────────────────

/** Sign-in, then the consent screen, in one step (for pages that word them as one step). */
const SWITCH_AT = 2400;
const signInThenConsent = (
  text: React.ReactNode,
  app: {name: string; initial: string; tone: string; returnTo?: string},
): Step => ({
  short: 'Sign in and Allow',
  text,
  url: (t) => (t < SWITCH_AT ? SIGN_IN_URL : CONSENT_URL),
  duration: 6800,
  cursor: [...click(300, 'google'), ...click(SWITCH_AT + 2300, 'allow')],
  render: (t) => (
    <>
      <div className={`cw-layer cw-fade${on(t < SWITCH_AT)}`}>
        <DjSignIn t={t} pressAt={1000} />
      </div>
      <div className={`cw-layer cw-fade${on(t >= SWITCH_AT)}`}>
        <DjConsent
          t={t - SWITCH_AT}
          app={app.name}
          initial={app.initial}
          tone={app.tone}
          returnTo={app.returnTo}
          allowAt={3000}
        />
      </div>
    </>
  ),
});

/** Lines already typed before the step starts. */
const done = (lines: TermLine[]): TermLine[] => lines.map((l) => ({...l, at: -1e6}));

const answerLines = (at: number): TermLine[] => [
  {prompt: '', text: '⏺ DocJacket · get_next_required_actions', at, dim: true},
  ...DEMO_ATTENTION.map((d, i) => ({prompt: '', text: `${i + 1}. ${d.deal} ${d.why}`, at: at + 900 + i * 450})),
];

// ─── Claude (docs/ai-access/claude.mdx, Quick start) ───────────────────────────────────────

const CLAUDE = {name: 'Claude', initial: 'C', tone: '#D97757', returnTo: 'claude.ai'};

const ClaudeCustomize = ({t, tabAt, addAt}: {t: number; tabAt: number; addAt?: number}) => (
  <div className="cw-page">
    <div className="cw-page__head">
      <span className="cw-h">Customize</span>
      {addAt !== undefined && (
        <span className={`cw-btn cw-btn--dark${on(t >= addAt && t < addAt + 350, 'is-pressed')}`} data-cw="add">
          + Add
        </span>
      )}
    </div>
    <div className="cw-tabs">
      <span className="cw-tab">
        <Sk w={3} />
      </span>
      <span className={`cw-tab${on(t >= tabAt)}`} data-cw="tab-connectors">
        Connectors
      </span>
      <span className="cw-tab">
        <Sk w={2.5} />
      </span>
    </div>
    <div className={`cw-rows cw-fade${on(t >= tabAt + 150)}`}>
      {[6, 4.5, 5.5].map((w, i) => (
        <div key={i} className="cw-row">
          <span className="cw-row__icon" />
          <span className="cw-row__text">
            <Sk w={w} dark />
            <Sk w={w + 4} />
          </span>
        </div>
      ))}
    </div>
  </div>
);

const ClaudeShell = ({t, customizeOn, children}: {t: number; customizeOn: boolean; children: React.ReactNode}) => (
  <div className="cw-app">
    <ChatSide items={[{w: 3.5}, {w: 4.5}, {w: 4}, {label: 'Customize', cw: 'customize', on: customizeOn}]} />
    <div className="cw-main">{children}</div>
  </div>
);

const claude: Flow = {
  caption:
    'An animated walkthrough of connecting Claude on the web to DocJacket: open Customize and the Connectors tab, add a custom connector with the DocJacket address, sign in to DocJacket, click Allow, and ask Claude what needs your attention today.',
  note: "A simplified drawing. Claude's own screens may look a little different; grey bars stand for text we don't spell out.",
  steps: [
    {
      short: 'Open Connectors',
      text: (
        <>
          In Claude, click <b>Customize</b> in the left sidebar, then open the <b>Connectors</b> tab.
        </>
      ),
      url: 'claude.ai',
      duration: 4800,
      cursor: [...click(400, 'customize'), ...click(2200, 'tab-connectors')],
      render: (t) => (
        <ClaudeShell t={t} customizeOn={t >= 1100}>
          <div className={`cw-layer cw-fade${on(t < 1200)}`}>
            <div className="cw-empty">
              <Sk w={10} dark />
              <div className="cw-composer cw-composer--idle">
                <Sk w={8} />
              </div>
            </div>
          </div>
          <div className={`cw-layer cw-fade${on(t >= 1200)}`}>
            <ClaudeCustomize t={t} tabAt={2900} />
          </div>
        </ClaudeShell>
      ),
    },
    {
      short: 'Add custom connector',
      text: (
        <>
          Click <b>Add</b> at the top right, then <b>Add custom connector</b>.
        </>
      ),
      url: 'claude.ai',
      duration: 4200,
      cursor: [...click(300, 'add'), ...click(1700, 'add-custom')],
      render: (t) => (
        <ClaudeShell t={t} customizeOn>
          <ClaudeCustomize t={t} tabAt={-1} addAt={1000} />
          <div className={`cw-menu cw-pop${on(t >= 1050)}`}>
            <span className="cw-menu__item">
              <Sk w={5} />
            </span>
            <span className={`cw-menu__item${on(t >= 2000 && t < 2700, 'is-hover')}`} data-cw="add-custom">
              Add custom connector
            </span>
          </div>
        </ClaudeShell>
      ),
    },
    {
      short: 'Name and address',
      text: (
        <>
          Type a name, such as DocJacket, paste {code(MCP_URL)}, and add the connector.
        </>
      ),
      url: 'claude.ai',
      duration: 5400,
      cursor: [...click(0, 'f-name'), ...click(1500, 'f-url'), ...click(3400, 'dialog-add')],
      render: (t) => (
        <ClaudeShell t={t} customizeOn>
          <ClaudeCustomize t={t} tabAt={-1} addAt={-1} />
          <div className="cw-overlay is-on" />
          <div className="cw-dialog">
            <span className="cw-dialog__title">Add custom connector</span>
            <span className="cw-field">
              <span className="cw-field__label">Name</span>
              <span className={`cw-input${on(t >= 700 && t < 2200, 'is-focus')}`} data-cw="f-name">
                <Typed text="DocJacket" t={t} start={900} ms={55} />
              </span>
            </span>
            <span className="cw-field">
              <span className="cw-field__label">URL</span>
              <span className={`cw-input${on(t >= 2200 && t < 4100, 'is-focus')}`} data-cw="f-url">
                <Typed text={MCP_URL} t={t} start={2300} ms={35} />
              </span>
            </span>
            <span className="cw-dialog__actions">
              <span className="cw-btn">
                <Sk w={2.5} />
              </span>
              <span className={`cw-btn cw-btn--dark${on(t >= 4100 && t < 4450, 'is-pressed')}`} data-cw="dialog-add">
                Add
              </span>
            </span>
          </div>
        </ClaudeShell>
      ),
    },
    {
      short: 'Sign in',
      text: 'Sign in to DocJacket if asked.',
      url: SIGN_IN_URL,
      duration: 3200,
      cursor: click(400, 'google'),
      render: (t) => <DjSignIn t={t} pressAt={1100} />,
    },
    {
      short: 'Click Allow',
      text: (
        <>
          On the DocJacket screen, choose the access you want and click <b>Allow</b>: read only, update your data,
          or act on your behalf.
        </>
      ),
      url: CONSENT_URL,
      duration: 5200,
      cursor: click(2600, 'allow'),
      render: (t) => <DjConsent t={t} app="Claude" initial="C" tone={CLAUDE.tone} returnTo={CLAUDE.returnTo} allowAt={3300} />,
    },
    {
      short: 'Start a new chat',
      text: "Start a new chat. DocJacket's tools are loaded for the access you chose.",
      url: 'claude.ai/new',
      duration: 7200,
      cursor: click(1900, 'send'),
      render: (t) => (
        <ClaudeShell t={t} customizeOn={false}>
          <ChatAnswer
            t={t}
            question="What needs my attention today across DocJacket?"
            typeAt={300}
            sentAt={2600}
            answerAt={3800}
          />
        </ClaudeShell>
      ),
    },
  ],
};

// ─── ChatGPT (docs/ai-access/codex.mdx, Quick start (ChatGPT)) ─────────────────────────────

const ChatGptShell = ({children}: {children: React.ReactNode}) => (
  <div className="cw-app">
    <ChatSide items={[{w: 3.5}, {w: 4.5}, {w: 4}, {w: 3}]} />
    <div className="cw-main">{children}</div>
  </div>
);

const PluginsPage = ({t, addAt}: {t: number; addAt: number}) => (
  <div className="cw-page">
    <div className="cw-page__head">
      <span className="cw-h">Plugins</span>
      <span className={`cw-btn cw-btn--dark${on(t >= addAt && t < addAt + 350, 'is-pressed')}`} data-cw="add">
        + Add
      </span>
    </div>
    <div className="cw-cards">
      {[5, 4, 6, 4.5, 5.5, 3.5].map((w, i) => (
        <span key={i} className="cw-cardlet">
          <span className="cw-row__icon" />
          <Sk w={w} dark />
          <Sk w={w + 2} />
        </span>
      ))}
    </div>
  </div>
);

/** ChatGPT's custom MCP server form. `tf`: time for the top fields; `tb`: time for the bottom. */
const ChatGptForm = ({tf, tb}: {tf: number; tb: number}) => (
  <>
    <div className="cw-overlay is-on" />
    <div className="cw-dialog cw-dialog--tall">
      <span className="cw-field">
        <span className="cw-field__label">Name</span>
        <span className={`cw-input${on(tf >= 700 && tf < 2200, 'is-focus')}`} data-cw="f-name">
          <Typed text="DocJacket" t={tf} start={900} ms={55} />
        </span>
      </span>
      <span className="cw-field">
        <span className="cw-field__label">Connection</span>
        <span className="cw-seg">
          <span className="cw-seg__opt is-on">Server URL</span>
          <span className="cw-seg__opt">
            <Sk w={3} />
          </span>
        </span>
        <span className={`cw-input${on(tf >= 2200 && tf < 3600, 'is-focus')}`} data-cw="f-url">
          <Typed text={MCP_URL} t={tf} start={2300} ms={35} />
        </span>
      </span>
      <span className="cw-field">
        <span className="cw-field__label">Authentication</span>
        <span className={`cw-input cw-select${on(tf >= 4300 && tf < 5200, 'is-hover')}`} data-cw="f-auth">
          OAuth
        </span>
      </span>
      <span className={`cw-notice${on(tb >= 300 && tb < 1400, 'is-read')}`}>
        <Sk w="92%" />
        <Sk w="80%" />
        <Sk w="60%" />
      </span>
      <span className="cw-checkline" data-cw="risk">
        <Check on={tb >= 1400} />I understand and want to continue
      </span>
      <span className="cw-dialog__actions">
        <span className="cw-btn">
          <Sk w={2.5} />
        </span>
        <span
          className={`cw-btn cw-btn--dark${on(tb < 1400, 'is-disabled')}${on(tb >= 2700 && tb < 3050, 'is-pressed')}`}
          data-cw="create">
          Create as a plugin
        </span>
      </span>
    </div>
  </>
);

const chatgpt: Flow = {
  caption:
    'An animated walkthrough of connecting ChatGPT on the web to DocJacket: open Plugins, add a custom MCP server named DocJacket with the DocJacket address and OAuth, accept the notice and create the plugin, sign in to DocJacket and click Allow, then pick DocJacket with @ in a new chat and ask a question.',
  note: "A simplified drawing. ChatGPT's own screens may look a little different; grey bars stand for text we don't spell out. Full connections need ChatGPT Business, Enterprise or Edu; Pro connects read-only.",
  steps: [
    {
      short: 'Open Plugins',
      text: (
        <>
          In ChatGPT on the web, open <b>Plugins</b> (chatgpt.com/plugins). Click <b>Add</b>, then{' '}
          <b>Add custom MCP server</b>.
        </>
      ),
      url: 'chatgpt.com/plugins',
      duration: 4200,
      cursor: [...click(400, 'add'), ...click(1800, 'add-mcp')],
      render: (t) => (
        <ChatGptShell>
          <PluginsPage t={t} addAt={1100} />
          <div className={`cw-menu cw-pop${on(t >= 1150)}`}>
            <span className="cw-menu__item">
              <Sk w={5} />
            </span>
            <span className={`cw-menu__item${on(t >= 2100 && t < 2800, 'is-hover')}`} data-cw="add-mcp">
              Add custom MCP server
            </span>
          </div>
        </ChatGptShell>
      ),
    },
    {
      short: 'Name, URL, OAuth',
      text: (
        <>
          Name it <b>DocJacket</b>. Under <b>Connection</b>, keep <b>Server URL</b> and paste {code(MCP_URL)}. Leave{' '}
          <b>Authentication</b> set to <b>OAuth</b>.
        </>
      ),
      url: 'chatgpt.com/plugins',
      duration: 5600,
      cursor: [...click(0, 'f-name'), ...click(1500, 'f-url'), {at: 4000, to: 'f-auth'}],
      render: (t) => (
        <ChatGptShell>
          <PluginsPage t={t} addAt={-1} />
          <ChatGptForm tf={t} tb={0} />
        </ChatGptShell>
      ),
    },
    {
      short: 'Create as a plugin',
      text: (
        <>
          Read OpenAI's risk notice, tick <b>I understand and want to continue</b>, and click <b>Create as a plugin</b>.
        </>
      ),
      url: 'chatgpt.com/plugins',
      duration: 4200,
      cursor: [...click(700, 'risk'), ...click(2000, 'create')],
      render: (t) => (
        <ChatGptShell>
          <PluginsPage t={t} addAt={-1} />
          <ChatGptForm tf={FINAL} tb={t} />
        </ChatGptShell>
      ),
    },
    signInThenConsent(
      <>
        ChatGPT opens DocJacket. Sign in, choose the access you want, and click <b>Allow</b>.
      </>,
      {name: 'ChatGPT', initial: 'C', tone: '#000000', returnTo: 'chatgpt.com'},
    ),
    {
      short: 'Pick DocJacket with @',
      text: (
        <>
          Start a new chat, type <b>@</b>, pick <b>DocJacket</b>, and ask your question.
        </>
      ),
      url: 'chatgpt.com',
      duration: 8400,
      cursor: [...click(600, 'pick'), ...click(3700, 'send')],
      render: (t) => (
        <ChatGptShell>
          <ChatAnswer
            t={t}
            question="Use DocJacket to summarize what needs my attention today."
            typeAt={1700}
            sentAt={4400}
            answerAt={5500}
            chip={
              <span className="cw-swap">
                <span className={`cw-at cw-fade${on(t >= 300 && t < 1300)}`}>@</span>
                <span className={`cw-chip cw-pop${on(t >= 1300)}`}>DocJacket</span>
              </span>
            }
            popover={
              <span className={`cw-popover cw-pop${on(t >= 400 && t < 1350)}`}>
                <span className={`cw-menu__item${on(t >= 900, 'is-hover')}`} data-cw="pick">
                  DocJacket
                </span>
                <span className="cw-menu__item">
                  <Sk w={4} />
                </span>
                <span className="cw-menu__item">
                  <Sk w={5} />
                </span>
              </span>
            }
          />
        </ChatGptShell>
      ),
    },
  ],
};

// ─── Codex CLI (docs/ai-access/codex.mdx, Quick start (Codex)) ─────────────────────────────

const CODEX_ASK = 'Use DocJacket to summarize what needs my attention today.';
const codexAsk: TermLine[] = [
  {prompt: '$', text: 'codex', at: 300},
  {prompt: '›', text: CODEX_ASK, at: 1200, ms: 30},
];

const codex: Flow = {
  caption:
    'An animated walkthrough of connecting Codex to DocJacket: install the DocJacket plugin with two commands, ask Codex something that uses DocJacket, sign in and click Allow in the browser, and get the answer back in Codex.',
  note: 'A simplified drawing of a terminal. No token is pasted: Codex keeps the sign-in in your keychain.',
  steps: [
    {
      short: 'Install the plugin',
      text: (
        <>
          Install the DocJacket plugin for Codex: run {code('codex plugin marketplace add docjacket-inc/codex-plugin')},
          then {code('codex plugin install docjacket')}.
        </>
      ),
      url: 'Terminal',
      window: 'terminal',
      duration: 5600,
      render: (t) => (
        <Terminal
          t={t}
          lines={[
            {prompt: '$', text: 'codex plugin marketplace add docjacket-inc/codex-plugin', at: 400, ms: 35},
            {prompt: '$', text: 'codex plugin install docjacket', at: 3000, ms: 35},
          ]}
        />
      ),
    },
    {
      short: 'Ask about your deals',
      text: (
        <>
          Ask Codex something that uses DocJacket, such as "{CODEX_ASK}"
        </>
      ),
      url: 'Terminal',
      window: 'terminal',
      duration: 4000,
      render: (t) => <Terminal t={t} lines={codexAsk} />,
    },
    signInThenConsent(
      <>
        On the first DocJacket tool call, your browser opens the DocJacket sign-in and consent screen. Choose the access
        you want and click <b>Allow</b>.
      </>,
      {name: 'Codex', initial: 'C', tone: '#000000'},
    ),
    {
      short: 'Get your answer',
      text: "Codex keeps the sign-in in your computer's keychain. You don't paste a token.",
      url: 'Terminal',
      window: 'terminal',
      duration: 5200,
      render: (t) => <Terminal t={t} lines={[...done(codexAsk), ...answerLines(400)]} />,
    },
  ],
};

// ─── Claude Code (docs/ai-access/claude.mdx, Claude Code: install the plugin) ──────────────

const SLASH_COMMANDS = [
  'morning-briefing',
  'whats-next',
  'daily-triage',
  'email-triage',
  'doc-check',
  'weekly-report',
];

const claudeCode: Flow = {
  caption:
    'An animated walkthrough of adding the DocJacket plugin to Claude Code: run the two /plugin commands, sign in to DocJacket and click Allow in the browser, then type /docjacket: and pick a command.',
  note: 'A simplified drawing of Claude Code in a terminal.',
  steps: [
    {
      short: 'Install the plugin',
      text: (
        <>
          In Claude Code (the CLI), run {code('/plugin marketplace add docjacket-inc/claude-plugin')}, then{' '}
          {code('/plugin install docjacket@docjacket')}.
        </>
      ),
      url: 'Claude Code',
      window: 'terminal',
      duration: 5400,
      render: (t) => (
        <Terminal
          t={t}
          lines={[
            {prompt: '>', text: '/plugin marketplace add docjacket-inc/claude-plugin', at: 400, ms: 35},
            {prompt: '>', text: '/plugin install docjacket@docjacket', at: 2900, ms: 35},
          ]}
        />
      ),
    },
    signInThenConsent(
      'On the first tool call, your browser opens the DocJacket sign-in and consent screen.',
      {name: 'Claude Code', initial: 'C', tone: CLAUDE.tone},
    ),
    {
      short: 'Type /docjacket:',
      text: (
        <>
          Then type {code('/docjacket:')} to see the commands. Most people start with{' '}
          {code('/docjacket:morning-briefing')} or {code('/docjacket:whats-next')}.
        </>
      ),
      url: 'Claude Code',
      window: 'terminal',
      duration: 6000,
      render: (t) => (
        <Terminal t={t} lines={[{prompt: '>', text: '/docjacket:', at: 400, ms: 70}]}>
          <div className={`cw-term__menu cw-fade${on(t >= 1300)}`}>
            {SLASH_COMMANDS.map((c, i) => (
              <div key={c} className={`cw-term__opt${on(i === 0 && t >= 2300, 'is-sel')}`}>
                /docjacket:{c}
              </div>
            ))}
          </div>
        </Terminal>
      ),
    },
  ],
};

// ─── Gemini CLI (docs/ai-access/gemini.mdx, For developers: Gemini CLI) ────────────────────

const DjApp = ({children}: {children: React.ReactNode}) => (
  <div className="cw-app">
    <div className="cw-djside">
      <span className="cw-djside__logo">DocJacket</span>
      {[4, 5, 3.5, 4.5].map((w, i) => (
        <span key={i} className="cw-djside__item">
          <Sk w={w} />
        </span>
      ))}
      <span className="cw-djside__item is-on">Settings</span>
    </div>
    <div className="cw-main cw-main--dj">{children}</div>
  </div>
);

const ApiAccessPage = ({t, newAt}: {t: number; newAt: number}) => (
  <div className="cw-page">
    <div className="cw-page__head">
      <span className="cw-h">API &amp; AI Access</span>
    </div>
    <div className="cw-tabs">
      <span className="cw-tab">Connect an AI assistant</span>
      <span className="cw-tab is-on">API keys</span>
    </div>
    <div className="cw-page__head cw-page__head--sub">
      <span className="cw-h2">API keys</span>
      <span className={`cw-btn cw-btn--primary${on(t >= newAt && t < newAt + 350, 'is-pressed')}`} data-cw="new-key">
        + New API key
      </span>
    </div>
    <div className="cw-emptybox">
      No API keys yet. Click <b>New API key</b> to create one.
    </div>
  </div>
);

const KEY_SCOPES = [
  {name: 'Read', body: 'Look up transactions, key dates, tasks, and contacts.', on: true},
  {name: 'Draft', body: 'Update tasks, key dates, checklists and notes. Never sends anything to anyone.', on: false},
  {name: 'Actions', body: 'Side-effect writes — send email, invite recipients, upload & extract documents.', on: false},
];

const MASKED = 'mcp_at_' + '•'.repeat(26);

const SETTINGS_JSON = [
  '{',
  '  "mcpServers": {',
  '    "docjacket": {',
  '      "httpUrl": "https://mcp.docjacket.com/mcp",',
  '      "headers": {',
  '        "Authorization": "Bearer §"',
  '      }',
  '    }',
  '  }',
  '}',
];

const GEMINI_ASK = 'Use DocJacket to show me what needs my attention today.';

const geminiCli: Flow = {
  caption:
    'An animated walkthrough of connecting the Gemini CLI to DocJacket: create an API key named Gemini with Read access in Settings, API and AI Access, copy it once, add a DocJacket server entry to the Gemini CLI settings file with the key, then restart the Gemini CLI and ask a question.',
  note: 'A simplified drawing. The key is shown as dots here; in DocJacket you see the whole key once, so copy it then.',
  steps: [
    {
      short: 'Create a token',
      text: (
        <>
          <b>Create a token.</b> An Owner or Admin opens <b>Settings</b>, then <b>API &amp; AI Access</b>. Create a new
          token, label it {code('Gemini')}, and pick the access it needs. Start with {code('read')}.
        </>
      ),
      url: 'app.docjacket.com/settings/api-access',
      duration: 6200,
      cursor: [...click(300, 'new-key'), ...click(1500, 'f-key'), {at: 3000, to: 'scope-read'}, ...click(4300, 'create')],
      render: (t) => (
        <DjApp>
          <ApiAccessPage t={t} newAt={1000} />
          <div className={`cw-overlay cw-fade${on(t >= 1050)}`} />
          <div className={`cw-dialog cw-dialog--dj cw-pop${on(t >= 1050)}`}>
            <span className="cw-dialog__title">New API key</span>
            <span className="cw-keynote">
              <code>mcp_at_</code> Workspace key — acts inside this workspace via the public API and MCP.
            </span>
            <span className="cw-field">
              <span className="cw-field__label">Key name</span>
              <span className={`cw-input${on(t >= 2200 && t < 2900, 'is-focus')}`} data-cw="f-key">
                <Typed text="Gemini" t={t} start={2300} ms={70} />
              </span>
            </span>
            <span className="cw-field__label">Scopes</span>
            <span className="cw-scopes">
              {KEY_SCOPES.map((s) => (
                <span key={s.name} className="cw-scopes__row" data-cw={s.name === 'Read' ? 'scope-read' : undefined}>
                  <Check on={s.on} />
                  <span>
                    <b>{s.name}</b>
                    <span className="cw-scopes__body">{s.body}</span>
                  </span>
                </span>
              ))}
            </span>
            <span className="cw-dialog__actions">
              <span className="cw-btn cw-btn--ghost">Cancel</span>
              <span className={`cw-btn cw-btn--primary${on(t >= 5000 && t < 5350, 'is-pressed')}`} data-cw="create">
                Create key
              </span>
            </span>
          </div>
        </DjApp>
      ),
    },
    {
      short: 'Copy it once',
      text: (
        <>
          <b>Copy the token right away.</b> It is shown only once.
        </>
      ),
      url: 'app.docjacket.com/settings/api-access',
      duration: 4600,
      cursor: [...click(700, 'copy'), ...click(2400, 'close')],
      render: (t) => (
        <DjApp>
          <ApiAccessPage t={t} newAt={-1} />
          <div className="cw-overlay is-on" />
          <div className="cw-dialog cw-dialog--dj">
            <span className="cw-dialog__title">Your new API key</span>
            <span className="cw-warn">
              <b>This is the only time you'll see this key.</b> Copy it now. DocJacket stores only a one-way hash — we
              can't show it again.
            </span>
            <span className="cw-field__label">Gemini</span>
            <span className="cw-keyrow">
              <code className="cw-key">{MASKED}</code>
              <span className={`cw-btn${on(t >= 1400 && t < 1750, 'is-pressed')}`} data-cw="copy">
                <span className="cw-swap">
                  <span className={`cw-fade${on(t < 1400)}`}>Copy</span>
                  <span className={`cw-fade${on(t >= 1400)}`}>Copied</span>
                </span>
              </span>
            </span>
            <span className="cw-dialog__actions">
              <span className={`cw-btn cw-btn--primary${on(t >= 3100 && t < 3450, 'is-pressed')}`} data-cw="close">
                I've saved it — close
              </span>
            </span>
          </div>
        </DjApp>
      ),
    },
    {
      short: 'Add it to settings',
      text: (
        <>
          <b>Add DocJacket to the Gemini CLI.</b> In the Gemini CLI's settings file, add a DocJacket server entry, then
          replace {code('YOUR_TOKEN_HERE')} with your token.
        </>
      ),
      url: 'settings.json',
      window: 'editor',
      duration: 6000,
      render: (t) => (
        <div className="cw-editor">
          {SETTINGS_JSON.map((line, i) => {
            const [before, after] = line.split('§');
            return (
              <div key={i} className={`cw-editor__line cw-fade${on(t >= 300 + i * 160)}`}>
                <span className="cw-editor__n">{i + 1}</span>
                <span className="cw-editor__code">
                  {before}
                  {after !== undefined && (
                    <>
                      {t < 3900 ? (
                        <span className={`cw-token${on(t >= 2800, 'is-sel')}`}>YOUR_TOKEN_HERE</span>
                      ) : (
                        <span className="cw-token">{MASKED}</span>
                      )}
                      {after}
                    </>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      short: 'Restart and ask',
      text: (
        <>
          <b>Restart the Gemini CLI</b> and ask: "{GEMINI_ASK}"
        </>
      ),
      url: 'Terminal',
      window: 'terminal',
      duration: 6400,
      render: (t) => (
        <Terminal
          t={t}
          lines={[
            {prompt: '$', text: 'gemini', at: 300},
            {prompt: '>', text: GEMINI_ASK, at: 1100, ms: 30},
            ...answerLines(3200),
          ]}
        />
      ),
    },
  ],
};

// ─── Gemini app (docs/ai-access/gemini.mdx, Quick start (Gemini app)) ──────────────────────
// Labels from Google's help page "Connect custom apps to Gemini" (support.google.com/gemini/answer/17209137).

const GEMINI_TONE = '#1A73E8';

const GeminiShell = ({settingsOn, children}: {settingsOn: boolean; children: React.ReactNode}) => (
  <div className="cw-app">
    <ChatSide items={[{w: 3.5}, {w: 4.5}, {w: 4}, {label: 'Settings', cw: 'settings', on: settingsOn}]} />
    <div className="cw-main">{children}</div>
  </div>
);

const GeminiSettingsMenu = ({t, at}: {t: number; at: number}) => (
  <div className={`cw-menu cw-menu--side cw-pop${on(t >= at)}`}>
    <span className="cw-menu__item">
      <Sk w={4} />
    </span>
    <span className={`cw-menu__item${on(t >= at + 900, 'is-hover')}`} data-cw="connected-apps">
      Connected Apps
    </span>
    <span className="cw-menu__item">
      <Sk w={5} />
    </span>
  </div>
);

const GeminiConnectedApps = ({t, addAt}: {t: number; addAt: number}) => (
  <div className="cw-page">
    <div className="cw-page__head">
      <span className="cw-h">Connected Apps</span>
    </div>
    <div className="cw-rows">
      {[5, 4].map((w, i) => (
        <div key={i} className="cw-row">
          <span className="cw-row__icon" />
          <span className="cw-row__text">
            <Sk w={w} dark />
            <Sk w={w + 3} />
          </span>
        </div>
      ))}
    </div>
    <div className="cw-page__head cw-page__head--sub">
      <span className="cw-h">Custom apps</span>
    </div>
    <div>
      <span className={`cw-btn${on(t >= addAt && t < addAt + 350, 'is-pressed')}`} data-cw="add-custom">
        + Add a custom app
      </span>
    </div>
  </div>
);

const geminiApp: Flow = {
  caption:
    'An animated walkthrough of connecting the Gemini app to DocJacket: on gemini.google.com open Settings, then Connected Apps, add a custom app with the DocJacket address and click Next, sign in to DocJacket and click Allow, then type @, pick DocJacket and ask a question.',
  note: "A simplified drawing. Gemini's own screens may look a little different; grey bars stand for text we don't spell out. Gemini asks you to confirm before it makes any change.",
  steps: [
    {
      short: 'Open Connected Apps',
      text: (
        <>
          On a computer, go to gemini.google.com. At the bottom, click <b>Settings</b>, then <b>Connected Apps</b>.
        </>
      ),
      url: 'gemini.google.com',
      duration: 4600,
      cursor: [...click(400, 'settings'), ...click(2100, 'connected-apps')],
      render: (t) => (
        <GeminiShell settingsOn={t >= 1100 && t < 3100}>
          <div className={`cw-layer cw-fade${on(t < 3100)}`}>
            <div className="cw-empty">
              <Sk w={10} dark />
              <div className="cw-composer cw-composer--idle">
                <Sk w={8} />
              </div>
            </div>
          </div>
          <GeminiSettingsMenu t={t < 3100 ? t : -1} at={1150} />
          <div className={`cw-layer cw-fade${on(t >= 3100)}`}>
            <GeminiConnectedApps t={t} addAt={-1} />
          </div>
        </GeminiShell>
      ),
    },
    {
      short: 'Add a custom app',
      text: (
        <>
          Under <b>Custom apps</b>, click <b>Add a custom app</b>. Paste {code(MCP_URL)} and click <b>Next</b>.
        </>
      ),
      url: 'gemini.google.com',
      duration: 5600,
      cursor: [...click(300, 'add-custom'), ...click(1500, 'f-url'), ...click(4000, 'next')],
      render: (t) => (
        <GeminiShell settingsOn={false}>
          <GeminiConnectedApps t={t} addAt={1000} />
          <div className={`cw-overlay cw-fade${on(t >= 1100)}`} />
          <div className={`cw-dialog cw-pop${on(t >= 1100)}`}>
            <span className="cw-dialog__title">
              <Sk w={6} dark />
            </span>
            <span className="cw-field">
              <span className="cw-field__label">
                <Sk w={5} />
              </span>
              <span className={`cw-input${on(t >= 2000 && t < 4300, 'is-focus')}`} data-cw="f-url">
                <Typed text={MCP_URL} t={t} start={2100} ms={35} />
              </span>
            </span>
            <span className="cw-dialog__actions">
              <span className="cw-btn">
                <Sk w={2.5} />
              </span>
              <span className={`cw-btn cw-btn--dark${on(t >= 4700 && t < 5050, 'is-pressed')}`} data-cw="next">
                Next
              </span>
            </span>
          </div>
        </GeminiShell>
      ),
    },
    signInThenConsent(
      <>
        Gemini opens DocJacket. Sign in, check the access listed, and click <b>Allow</b>.
      </>,
      {name: 'Gemini', initial: 'G', tone: GEMINI_TONE},
    ),
    {
      short: 'Pick DocJacket with @',
      text: (
        <>
          In a new chat, type <b>@</b>, pick <b>DocJacket</b>, and ask your question.
        </>
      ),
      url: 'gemini.google.com',
      duration: 8400,
      cursor: [...click(600, 'pick'), ...click(3700, 'send')],
      render: (t) => (
        <GeminiShell settingsOn={false}>
          <ChatAnswer
            t={t}
            question="Use DocJacket to summarize what needs my attention today."
            typeAt={1700}
            sentAt={4400}
            answerAt={5500}
            chip={
              <span className="cw-swap">
                <span className={`cw-at cw-fade${on(t >= 300 && t < 1300)}`}>@</span>
                <span className={`cw-chip cw-pop${on(t >= 1300)}`}>DocJacket</span>
              </span>
            }
            popover={
              <span className={`cw-popover cw-pop${on(t >= 400 && t < 1350)}`}>
                <span className={`cw-menu__item${on(t >= 900, 'is-hover')}`} data-cw="pick">
                  DocJacket
                </span>
                <span className="cw-menu__item">
                  <Sk w={4} />
                </span>
                <span className="cw-menu__item">
                  <Sk w={5} />
                </span>
              </span>
            }
          />
        </GeminiShell>
      ),
    },
  ],
};

// ─── Grok (docs/ai-access/grok.mdx, Quick start (Grok on the web)) ─────────────────────────
// Labels from xAI's help page "Connectors" (docs.grok.com/grok/connectors).

const GrokShell = ({children}: {children: React.ReactNode}) => (
  <div className="cw-app">
    <ChatSide items={[{w: 3.5}, {w: 4.5}, {w: 4}, {w: 3}]} />
    <div className="cw-main">{children}</div>
  </div>
);

const GrokConnectors = ({t, newAt}: {t: number; newAt: number}) => (
  <div className="cw-page">
    <div className="cw-page__head">
      <span className="cw-h">Connectors</span>
      <span className={`cw-btn cw-btn--dark${on(t >= newAt && t < newAt + 350, 'is-pressed')}`} data-cw="new">
        + New Connector
      </span>
    </div>
    <div className="cw-cards">
      {[5, 4, 6, 4.5, 5.5, 3.5].map((w, i) => (
        <span key={i} className="cw-cardlet">
          <span className="cw-row__icon" />
          <Sk w={w} dark />
          <Sk w={w + 2} />
        </span>
      ))}
    </div>
  </div>
);

const grok: Flow = {
  caption:
    'An animated walkthrough of connecting Grok on the web to DocJacket: open grok.com/connectors, click New Connector and Custom, enter the DocJacket address, sign in to DocJacket and click Allow, then ask Grok a question that uses DocJacket.',
  note: "A simplified drawing. Grok's own screens may look a little different; grey bars stand for text we don't spell out.",
  steps: [
    {
      short: 'New Connector, Custom',
      text: (
        <>
          Go to <b>grok.com/connectors</b>. Click <b>New Connector</b>, then <b>Custom</b>.
        </>
      ),
      url: 'grok.com/connectors',
      duration: 4200,
      cursor: [...click(400, 'new'), ...click(1800, 'custom')],
      render: (t) => (
        <GrokShell>
          <GrokConnectors t={t} newAt={1100} />
          <div className={`cw-menu cw-pop${on(t >= 1150)}`}>
            <span className="cw-menu__item">
              <Sk w={5} />
            </span>
            <span className={`cw-menu__item${on(t >= 2100 && t < 2800, 'is-hover')}`} data-cw="custom">
              Custom
            </span>
          </div>
        </GrokShell>
      ),
    },
    {
      short: 'Enter the address',
      text: <>Enter {code(MCP_URL)} as the MCP server URL and continue.</>,
      url: 'grok.com/connectors',
      duration: 5000,
      cursor: [...click(0, 'f-url'), ...click(3400, 'continue')],
      render: (t) => (
        <GrokShell>
          <GrokConnectors t={t} newAt={-1} />
          <div className="cw-overlay is-on" />
          <div className="cw-dialog">
            <span className="cw-dialog__title">
              <Sk w={6} dark />
            </span>
            <span className="cw-field">
              <span className="cw-field__label">
                <Sk w={5} />
              </span>
              <span className={`cw-input${on(t >= 600 && t < 3700, 'is-focus')}`} data-cw="f-url">
                <Typed text={MCP_URL} t={t} start={700} ms={35} />
              </span>
            </span>
            <span className="cw-dialog__actions">
              <span className="cw-btn">
                <Sk w={2.5} />
              </span>
              <span className={`cw-btn cw-btn--dark${on(t >= 4100 && t < 4450, 'is-pressed')}`} data-cw="continue">
                <Sk w={3} />
              </span>
            </span>
          </div>
        </GrokShell>
      ),
    },
    signInThenConsent(
      <>
        Grok opens DocJacket to finish the sign-in. Sign in, check the access listed, and click <b>Allow</b>.
      </>,
      {name: 'Grok', initial: 'G', tone: '#000000'},
    ),
    {
      short: 'Ask Grok',
      text: 'Start a new chat and ask about your deals. Grok uses DocJacket when your question is about it.',
      url: 'grok.com',
      duration: 7200,
      cursor: click(1900, 'send'),
      render: (t) => (
        <GrokShell>
          <ChatAnswer
            t={t}
            question="Use DocJacket to summarize what needs my attention today."
            typeAt={300}
            sentAt={2600}
            answerAt={3800}
          />
        </GrokShell>
      ),
    },
  ],
};

export const FLOWS = {claude, chatgpt, codex, 'claude-code': claudeCode, 'gemini-cli': geminiCli, gemini: geminiApp, grok, 'text-questions': textQuestions, 'link-phone': linkPhone, 'text-move-date': textMoveDate, 'text-draft-email': textDraftEmail, 'text-add-task': textAddTask} satisfies Record<
  string,
  Flow
>;
export type FlowKey = keyof typeof FLOWS;
