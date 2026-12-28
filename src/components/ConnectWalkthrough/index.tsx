// Animated walkthroughs (connecting an AI app, texting Sofia), built the same way as the
// marketing homepage's product replicas: every step is a pure function of t, one clock drives
// it, it plays only on screen, and under prefers-reduced-motion each step shows its final state.
// The frame is decorative (aria-hidden); the step buttons and the caption under it carry the
// real text, worded as the help page words each step.
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {useSceneClock} from './useSceneClock';
import {FLOWS, type FlowKey} from './flows';
import {FINAL} from './parts';
import type {Flow} from './types';
import './styles.css';

interface Props {
  flow: FlowKey;
}

type Point = {x: number; y: number};

export default function ConnectWalkthrough({flow}: Props): React.JSX.Element {
  const {steps, caption, note, layout = 'wide'}: Flow = FLOWS[flow];
  const durations = steps.map((s) => s.duration);
  const clock = useSceneClock<HTMLElement>(durations);
  const {ref, running, reducedMotion, userPaused, setUserPaused, goto} = clock;

  const step = steps[clock.scene];
  const activeT = reducedMotion ? FINAL : clock.elapsed;
  const timeFor = (i: number) => (i === clock.scene ? activeT : i === clock.prev ? FINAL : 0);
  const progress = reducedMotion ? 1 : Math.min(1, clock.elapsed / step.duration);
  const url = typeof step.url === 'function' ? step.url(activeT) : step.url;
  const kind = (typeof step.window === 'function' ? step.window(activeT) : step.window) ?? 'browser';

  // Pointer: measured from the elements each step marks with data-cw, so it lands on the real
  // layout at any size. Positions are re-read when the step changes and when the frame resizes.
  const stageRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<Record<string, Point>>({});
  const measure = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const scene = stage.querySelector<HTMLElement>(`[data-scene="${clock.scene}"]`);
    if (!scene) return;
    const s = stage.getBoundingClientRect();
    const next: Record<string, Point> = {};
    scene.querySelectorAll<HTMLElement>('[data-cw]').forEach((el) => {
      const r = el.getBoundingClientRect();
      next[el.dataset.cw!] = {x: r.left - s.left + Math.min(r.width / 2, 28), y: r.top - s.top + r.height * 0.6};
    });
    setTargets(next);
  }, [clock.scene]);

  useEffect(() => {
    measure();
    const late = window.setTimeout(measure, 450);
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    return () => {
      window.clearTimeout(late);
      ro.disconnect();
    };
  }, [measure]);

  // Before a step's first cue the pointer stays where the last step left it, so it travels
  // to each target on screen instead of jumping there.
  const keys = step.cursor ?? [];
  const current = [...keys].reverse().find((k) => k.at <= activeT);
  const lastPoint = useRef<Point | undefined>(undefined);
  const target = current ? targets[current.to] : undefined;
  if (target) lastPoint.current = target;
  const point = target ?? lastPoint.current ?? (keys[0] ? targets[keys[0].to] : undefined);
  const pressing = !!current?.click && activeT - current.at < 260;
  const showCursor = !reducedMotion && keys.length > 0 && !!point;

  return (
    <figure
      ref={ref}
      className={`cw cw--${layout}${running ? '' : ' is-paused'}${reducedMotion ? ' is-reduced' : ''}`}>
      <div className="cw-frame" aria-hidden="true">
        <div className={`cw-chrome cw-chrome--${kind}`}>
          <span className="cw-dots">
            <i />
            <i />
            <i />
          </span>
          {kind === 'browser' ? (
            <span className="cw-url">
              <svg viewBox="0 0 16 16" className="cw-url__lock">
                <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <rect x="3.5" y="7" width="9" height="7" rx="1.5" fill="currentColor" />
              </svg>
              {url}
            </span>
          ) : kind === 'phone' ? (
            <span className="cw-contact">
              <span className="cw-contact__face" />
              {url}
            </span>
          ) : (
            <span className="cw-wintitle">{url}</span>
          )}
        </div>
        <div className="cw-stage" ref={stageRef}>
          {steps.map((s, i) => (
            <div
              key={i}
              data-scene={i}
              className={`cw-scene${i === clock.scene ? ' is-active' : ''}`}>
              {s.render(timeFor(i))}
            </div>
          ))}
          <div
            className={`cw-cursor${showCursor ? ' is-on' : ''}${pressing ? ' is-down' : ''}`}
            style={point ? {transform: `translate(${point.x}px, ${point.y}px)`} : undefined}>
            <span className="cw-cursor__ring" />
            <svg viewBox="0 0 20 24" className="cw-cursor__arrow">
              <path
                d="M2 1.5v18.2l4.6-4.3 3 6.9 3.1-1.4-3-6.8 6.4-.3z"
                fill="#141a21"
                stroke="#fff"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <figcaption className="cw-sr">{caption}</figcaption>

      <div className="cw-below">
        <div className="cw-controls">
          <ol className="cw-steps">
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={`cw-step${i === clock.scene ? ' is-active' : ''}`}
                  aria-pressed={i === clock.scene}
                  onClick={() => goto(i)}>
                  <span className="cw-step__n">{i + 1}</span>
                  <span className="cw-step__label">{s.short}</span>
                  <span
                    className="cw-step__progress"
                    aria-hidden="true"
                    style={{transform: `scaleX(${i === clock.scene ? progress : 0})`}}
                  />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="cw-pause" onClick={() => setUserPaused((p) => !p)}>
            {userPaused ? 'Play' : 'Pause'}
          </button>
        </div>
        <p className="cw-caption">
          <strong>Step {clock.scene + 1}.</strong> {step.text}
        </p>
        <p className="cw-note">{note}</p>
      </div>
    </figure>
  );
}
