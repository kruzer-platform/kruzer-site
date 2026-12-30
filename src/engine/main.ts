import { Player } from './player';

declare global {
  interface Window {
    /** Export hook: shows one exact frame of a diagram. Steps count from 0. */
    __kruzer?: { seek(id: string, step: number, progress: number): Promise<void> };
  }
}

const players = new Map<string, Player>();
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-play]');

// One Pause/Play for the whole page. With reduced motion nothing starts on its own.
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function setPlaying(next: boolean) {
  playing = next;
  // From the first Play on, someone with reduced motion sees the animation, not the still frame.
  if (playing && !document.documentElement.hasAttribute('data-live')) {
    document.documentElement.toggleAttribute('data-live', true);
    for (const player of players.values()) player.reset();
  }
  for (const button of buttons) {
    button.textContent = playing ? 'Pause' : 'Play';
    button.setAttribute('aria-label', playing ? 'Pause animations' : 'Play animations');
  }
  for (const player of players.values()) player.clock.setPlaying(playing);
}

// The middle band of the screen, and not a share of the diagram: on a phone a diagram can
// be taller than the screen.
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries)
      players.get(target.id)?.clock.setInView(isIntersecting);
  },
  { rootMargin: '-30% 0px -30% 0px' },
);

for (const root of document.querySelectorAll<HTMLElement>('[data-diagram]')) {
  players.set(root.id, new Player(root));
  observer.observe(root);
}

for (const button of buttons) button.addEventListener('click', () => setPlaying(!playing));

document.addEventListener('visibilitychange', () => {
  for (const player of players.values()) player.clock.setTabVisible(!document.hidden);
});

setPlaying(playing);

window.__kruzer = {
  async seek(id, step, progress) {
    observer.disconnect();
    await players.get(id)?.seek(step, progress);
  },
};
