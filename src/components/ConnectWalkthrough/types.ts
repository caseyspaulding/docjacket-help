import type {ReactNode} from 'react';

/** Where the pointer is at `at` ms into a step: the element marked data-cw="<to>" in that step. */
export interface CursorKey {
  at: number;
  to: string;
  /** Press at this moment (the pointer should already be there; see click() in parts.tsx). */
  click?: boolean;
}

export interface Step {
  /** Short label on the step button under the frame. */
  short: string;
  /** The step as the help page words it, shown under the frame while the step plays. */
  text: ReactNode;
  /** Address shown in the window's bar; a function when it changes during the step. */
  url: string | ((t: number) => string);
  /** Terminal and editor steps draw their own window bar title instead of an address. */
  window?: 'browser' | 'terminal' | 'editor';
  duration: number;
  cursor?: CursorKey[];
  /** Pure function of t (ms into the step; Infinity = final state). */
  render: (t: number) => ReactNode;
}

export interface Flow {
  /** Accessible description of the whole walkthrough. */
  caption: string;
  /** Small print under the frame, e.g. that third-party screens are simplified. */
  note: ReactNode;
  steps: Step[];
}
