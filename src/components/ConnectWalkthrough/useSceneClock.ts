// Timing engine for the animated connect walkthroughs. Same contract as the marketing site's
// product replicas (docjacket-marketing components/marketing/app-preview/useSceneClock.ts):
//
// - One 50ms clock that runs only while the figure is on screen, the tab is visible and the
//   reader hasn't paused it.
// - Steps through `durations` (one per step) and loops.
// - prefers-reduced-motion: the clock never runs; callers render each step's final state.
// - The first render (server and hydration) is step 0 at t = 0, so the static HTML matches.
import {useCallback, useEffect, useReducer, useRef, useState} from 'react';

const TICK_MS = 50;

interface Clock {
  scene: number;
  prev: number;
  elapsed: number;
}
type Action = {type: 'tick'; durations: number[]} | {type: 'goto'; scene: number};

const reducer = (state: Clock, action: Action): Clock => {
  if (action.type === 'goto')
    return action.scene === state.scene
      ? {...state, elapsed: 0}
      : {scene: action.scene, prev: state.scene, elapsed: 0};
  const elapsed = state.elapsed + TICK_MS;
  if (elapsed < action.durations[state.scene]) return {...state, elapsed};
  return {scene: (state.scene + 1) % action.durations.length, prev: state.scene, elapsed: 0};
};

export const usePrefersReducedMotion = (): boolean => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
};

export function useSceneClock<T extends HTMLElement>(durations: number[], {threshold = 0.35} = {}) {
  const ref = useRef<T>(null);
  const [clock, dispatch] = useReducer(reducer, {scene: 0, prev: -1, elapsed: 0});
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const running = inView && pageVisible && !userPaused && !reducedMotion;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {threshold});
    io.observe(el);
    const onVisibility = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [threshold]);

  const durationsKey = durations.join(',');
  useEffect(() => {
    if (!running) return;
    const ds = durationsKey.split(',').map(Number);
    const id = window.setInterval(() => dispatch({type: 'tick', durations: ds}), TICK_MS);
    return () => window.clearInterval(id);
  }, [running, durationsKey]);

  const goto = useCallback((scene: number) => dispatch({type: 'goto', scene}), []);

  return {ref, ...clock, running, reducedMotion, userPaused, setUserPaused, goto};
}
