export const STEP_MS = 2600;

/**
 * The clock of one diagram: starts at step 0 every time the diagram comes into view, and
 * runs only while it is in view, playing, and in a visible tab. No DOM here.
 */
export class StepClock {
  #step = 0;
  #remaining = STEP_MS;
  #startedAt = 0;
  #timer: ReturnType<typeof setTimeout> | undefined;
  #inView = false;
  #playing = false;
  #tabVisible = true;
  readonly #steps: number;
  readonly #onStep: (step: number) => void;
  readonly #onRunning: (running: boolean) => void;

  constructor(
    steps: number,
    onStep: (step: number) => void,
    onRunning: (running: boolean) => void,
  ) {
    this.#steps = steps;
    this.#onStep = onStep;
    this.#onRunning = onRunning;
  }

  setInView(inView: boolean) {
    if (inView === this.#inView) return;
    this.#inView = inView;
    if (!inView) {
      this.#update();
      this.#step = 0;
      this.#remaining = STEP_MS;
      this.#onStep(0);
      return;
    }
    this.#update();
  }

  setPlaying(playing: boolean) {
    this.#playing = playing;
    this.#update();
  }

  setTabVisible(visible: boolean) {
    this.#tabVisible = visible;
    this.#update();
  }

  #update() {
    const run = this.#inView && this.#playing && this.#tabVisible;
    if (run === (this.#timer !== undefined)) return;
    if (run) {
      this.#schedule();
    } else {
      clearTimeout(this.#timer);
      this.#timer = undefined;
      this.#remaining = Math.max(0, this.#remaining - (Date.now() - this.#startedAt));
    }
    this.#onRunning(run);
  }

  #schedule() {
    this.#startedAt = Date.now();
    this.#timer = setTimeout(() => {
      this.#step = (this.#step + 1) % this.#steps;
      this.#remaining = STEP_MS;
      this.#onStep(this.#step);
      this.#schedule();
    }, this.#remaining);
  }
}
