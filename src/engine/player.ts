import { STEP_MS, StepClock } from './clock';

/** Binds a clock to the DOM of one diagram. Everything it needs is in data-states. */
export class Player {
  readonly clock: StepClock;
  readonly #root: HTMLElement;
  readonly #pieces: { element: HTMLElement; states: string[] }[];
  readonly #steps: number;

  constructor(root: HTMLElement) {
    this.#root = root;
    this.#pieces = [...root.querySelectorAll<HTMLElement>('[data-states]')].map((element) => ({
      element,
      states: (element.dataset['states'] ?? '').split(','),
    }));
    this.#steps = Number(root.dataset['steps']);
    this.clock = new StepClock(
      this.#steps,
      (step) => this.#restart(step),
      (running) => root.toggleAttribute('data-running', running),
    );
  }

  /** From the still frame to step 1. */
  reset() {
    this.#render(0);
  }

  /** One exact frame: the GIF export and the screenshots use it. */
  async seek(step: number, progress: number) {
    this.clock.setPlaying(false);
    this.#root.toggleAttribute('data-instant', true);
    this.#render((step + this.#steps - 1) % this.#steps);
    this.#flush();
    this.#root.toggleAttribute('data-instant', false);
    this.#flush();
    this.#render(step);
    const animations = this.#root.getAnimations({ subtree: true });
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = progress * STEP_MS;
    }
    await Promise.allSettled(animations.map(({ ready }) => ready));
    // Two frames: the second one starts when the first is already painted.
    for (let i = 0; i < 2; i++) await new Promise(requestAnimationFrame);
  }

  /** Clears the states first, so an animation that was half way starts again. */
  #restart(step: number) {
    if (step === 0) {
      this.#render(-1);
      this.#flush();
    }
    this.#render(step);
  }

  #render(step: number) {
    for (const { element, states } of this.#pieces) element.dataset['state'] = states[step] ?? '';
  }

  #flush() {
    void this.#root.offsetWidth;
  }
}
