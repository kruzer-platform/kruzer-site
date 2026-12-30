import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { STEP_MS, StepClock } from '../../src/engine/clock';

let steps: number[];
let running: boolean[];
let clock: StepClock;

beforeEach(() => {
  vi.useFakeTimers();
  steps = [];
  running = [];
  clock = new StepClock(
    3,
    (step) => steps.push(step),
    (value) => running.push(value),
  );
});
afterEach(() => vi.useRealTimers());

describe('StepClock', () => {
  it('waits until it is in view and playing', () => {
    clock.setPlaying(true);
    vi.advanceTimersByTime(STEP_MS * 2);
    expect(steps).toEqual([]);
    clock.setInView(true);
    vi.advanceTimersByTime(STEP_MS - 1);
    expect(steps).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(steps).toEqual([1]);
  });

  it('loops', () => {
    clock.setPlaying(true);
    clock.setInView(true);
    vi.advanceTimersByTime(STEP_MS * 4);
    expect(steps).toEqual([1, 2, 0, 1]);
  });

  it('resumes a paused step where it was', () => {
    clock.setPlaying(true);
    clock.setInView(true);
    vi.advanceTimersByTime(2000);
    clock.setPlaying(false);
    vi.advanceTimersByTime(60_000);
    expect(steps).toEqual([]);
    clock.setPlaying(true);
    vi.advanceTimersByTime(STEP_MS - 2000);
    expect(steps).toEqual([1]);
    expect(running).toEqual([true, false, true]);
  });

  it('goes back to the first step on leaving, with the whole step ahead', () => {
    clock.setPlaying(true);
    clock.setInView(true);
    vi.advanceTimersByTime(STEP_MS + 1000);
    clock.setInView(false);
    expect(steps).toEqual([1, 0]);
    vi.advanceTimersByTime(60_000);
    expect(steps).toEqual([1, 0]);
    clock.setInView(true);
    vi.advanceTimersByTime(STEP_MS - 1);
    expect(steps).toEqual([1, 0]);
    vi.advanceTimersByTime(1);
    expect(steps).toEqual([1, 0, 1]);
  });

  it('stops while the tab is hidden', () => {
    clock.setPlaying(true);
    clock.setInView(true);
    clock.setTabVisible(false);
    vi.advanceTimersByTime(60_000);
    expect(steps).toEqual([]);
    clock.setTabVisible(true);
    vi.advanceTimersByTime(STEP_MS);
    expect(steps).toEqual([1]);
  });
});
