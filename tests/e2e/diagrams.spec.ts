import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { build } from '../../src/diagrams/build';
import { close, moments } from '../../src/diagrams/close';
import { intake } from '../../src/diagrams/intake';
import { loop } from '../../src/diagrams/loop';
import { rogue } from '../../src/diagrams/rogue';
import { services } from '../../src/diagrams/services';

const STEP = 2600;
/** Every animation of the page follows the same rules. */
for (const current of [loop, services, intake, build, close, rogue]) {
  test.describe(current.id, () => {
    const diagram = (page: Page) => page.locator(`#${current.id}`);
    const caption = (page: Page) => diagram(page).locator('.caption-texts p[data-state=on]');
    const show = (page: Page) =>
      diagram(page).evaluate((element) =>
        element.scrollIntoView({ block: 'center', behavior: 'instant' }),
      );
    const hide = (page: Page) => page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    /** Every step can be read at once: in the list, or in the cards of the incident. */
    const expectSteps = async (page: Page) => {
      if (current === close) {
        for (const { does } of moments)
          await expect(diagram(page).locator('.moments').getByText(does)).toBeVisible();
        return;
      }
      expect((await diagram(page).locator('ol').boundingBox())?.height).toBeGreaterThan(100);
    };
    const running = (page: Page) => expect(diagram(page)).toHaveAttribute('data-running', '');
    const stopped = (page: Page) => expect(diagram(page)).not.toHaveAttribute('data-running');

    test.describe('with a controlled clock', () => {
      test.beforeEach(async ({ page }) => {
        await page.clock.install();
        await page.setViewportSize({ width: 1280, height: 600 });
      });

      test('starts at step 1 when it comes into view, runs every step and loops', async ({
        page,
      }) => {
        await page.goto('/');
        await stopped(page);
        await page.clock.runFor(STEP * 3);
        await show(page);
        await running(page);
        for (const [index, step] of [...current.steps, ...current.steps.slice(0, 1)].entries()) {
          await expect(caption(page)).toContainText(
            `Step ${(index % current.steps.length) + 1} of ${current.steps.length}`,
          );
          await expect(caption(page)).toContainText(step.caption);
          for (const [kind, isLink] of [
            ['node, .field', false],
            ['link', true],
          ] as const) {
            const lit = Object.entries(step.pieces).filter(
              ([id, state]) => state !== 'todo' && /^(to|from)-/.test(id) === isLink,
            );
            await expect(
              diagram(page).locator(
                `:is(.${kind}):is([data-state=on], [data-state=bad], [data-state=off])`,
              ),
            ).toHaveCount(lit.length);
          }
          await page.clock.runFor(STEP);
        }
      });

      test('stops on leaving the screen, and starts over on coming back', async ({ page }) => {
        await page.goto('/');
        await show(page);
        await running(page);
        await page.clock.runFor(STEP * 3);
        await expect(caption(page)).toContainText('Step 4');
        await hide(page);
        await stopped(page);
        await page.clock.runFor(STEP * 5);
        await expect(caption(page)).toContainText('Step 1');
        await show(page);
        await running(page);
        await expect(caption(page)).toContainText('Step 1');
      });

      test('pauses and plays with the keyboard', async ({ page }) => {
        await page.goto('/');
        await show(page);
        await running(page);
        const button = diagram(page).locator('button');
        await button.focus();
        await page.keyboard.press('Enter');
        await stopped(page);
        await expect(button).toHaveAccessibleName('Play animations');
        await page.clock.runFor(STEP * 3);
        await expect(caption(page)).toContainText('Step 1');
        await page.keyboard.press('Space');
        await running(page);
        await expect(button).toHaveAccessibleName('Pause animations');
        await page.clock.runFor(STEP);
        await expect(caption(page)).toContainText('Step 2');
      });

      test('stops while the tab is hidden', async ({ page }) => {
        await page.goto('/');
        await show(page);
        await running(page);
        const setHidden = (hidden: boolean) =>
          page.evaluate((value) => {
            Object.defineProperty(document, 'hidden', { value, configurable: true });
            document.dispatchEvent(new Event('visibilitychange'));
          }, hidden);
        await setHidden(true);
        await stopped(page);
        await page.clock.runFor(STEP * 3);
        await expect(caption(page)).toContainText('Step 1');
        await setHidden(false);
        await running(page);
      });

      test('with reduced motion shows a still frame, and Play still works', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto('/');
        await show(page);
        await page.clock.runFor(STEP * 3);
        await stopped(page);
        await expect(caption(page)).toBeHidden();
        await expectSteps(page);
        const button = diagram(page).getByRole('button', { name: 'Play animations' });
        const before = await diagram(page).boundingBox();
        await button.click();
        expect(await diagram(page).boundingBox(), 'Play moves nothing').toEqual(before);
        await running(page);
        await expect(caption(page)).toBeVisible();
        await page.clock.runFor(STEP);
        await expect(caption(page)).toContainText('Step 2');
      });
    });

    test.describe('without JavaScript', () => {
      test.use({ javaScriptEnabled: false });

      test('shows the drawing and the list of steps, and no button', async ({ page }) => {
        await page.goto('/');
        await expect(diagram(page).locator('.node').first()).toBeVisible();
        await expectSteps(page);
        await expect(diagram(page).locator('button')).toBeHidden();
      });
    });

    for (const [width, height] of [
      [360, 640],
      [768, 900],
      [1280, 800],
      [1920, 1080],
    ] as const) {
      test(`every step is whole and readable at ${width} px`, async ({ page }, testInfo) => {
        await page.setViewportSize({ width, height });
        await page.goto('/');
        await page.evaluate(() => document.fonts.ready);
        const tops = new Set<string>();
        for (const step of current.steps.keys()) {
          await page.evaluate(
            async ([id, at]) => {
              await window.__kruzer?.seek(id, at, 0.9);
              document
                .querySelector(`#${id} .stage`)
                ?.scrollIntoView({ block: 'start', behavior: 'instant' });
            },
            [current.id, step] as const,
          );
          // The active node and its caption are both inside the screen, and nothing covers another.
          const active = await diagram(page)
            .locator(':is(.node, .field):is([data-state=on], [data-state=bad], [data-state=off])')
            .all();
          expect(active.length).toBeGreaterThan(0);
          for (const shown of [...active, caption(page)]) {
            const box = await shown.boundingBox();
            expect(Math.round(box?.y ?? -1)).toBeGreaterThanOrEqual(0);
            expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(height);
          }
          tops.add(
            await diagram(page).evaluate((root) => {
              const top = root.getBoundingClientRect().top;
              return [...root.querySelectorAll('.node, .link, .field, .panel, .chart')]
                .map((piece) => Math.round(piece.getBoundingClientRect().top - top))
                .join();
            }),
          );
          // Only this diagram, and at the two widths of the plan: the whole page has its own test.
          if (width === 360 || width === 1280) {
            const { violations } = await new AxeBuilder({ page })
              .include(`#${current.id}`)
              .analyze();
            expect(violations).toEqual([]);
          }
        }
        expect(tops.size, 'the drawing never moves between steps').toBe(1);

        const problems = await diagram(page).evaluate((root) => {
          const found: string[] = [];
          const rect = (element: Element) => element.getBoundingClientRect();
          const nodes = [...root.querySelectorAll('.node, .field')];
          const title = root.closest('section')?.querySelector('h2');
          const caption = root.querySelector('.caption');
          // On a phone the caption slides over the drawing on purpose.
          const sticky = caption && getComputedStyle(caption).position === 'sticky';
          for (const node of nodes) {
            if (node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight + 1)
              found.push(`cut off: ${node.textContent}`);
            const person = node.querySelector('.person');
            for (const part of person ? node.querySelectorAll('.node-title, .node-detail') : []) {
              const range = document.createRange();
              range.selectNodeContents(part);
              const [a, b] = [range.getBoundingClientRect(), rect(person as Element)];
              if (a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom)
                found.push(`label over text: ${part.textContent}`);
            }
          }
          const boxes = [...nodes, title, sticky ? null : caption].filter((box) => !!box);
          for (const [i, one] of boxes.entries())
            for (const other of boxes.slice(i + 1)) {
              const [a, b] = [rect(one), rect(other)];
              if (a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom)
                found.push(`overlap: ${one.textContent} / ${other.textContent}`);
            }
          return found;
        });
        expect(problems).toEqual([]);

        await page.evaluate((id) => window.__kruzer?.seek(id, 2, 0.3), current.id);
        await testInfo.attach(`${current.id}-${width}`, {
          body: await page.locator('section', { has: diagram(page) }).screenshot(),
          contentType: 'image/png',
        });
      });
    }
  });
}

/** The largest difference of any color channel, from 0 to 255. */
function maxDifference(page: Page, one: Buffer, other: Buffer) {
  return page.evaluate(
    async (images) => {
      const [a, b] = await Promise.all(
        images.map(async (base64) => {
          const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
          const bitmap = await createImageBitmap(new Blob([bytes]));
          const context = new OffscreenCanvas(bitmap.width, bitmap.height).getContext('2d');
          context?.drawImage(bitmap, 0, 0);
          return context?.getImageData(0, 0, bitmap.width, bitmap.height).data;
        }),
      );
      if (!a || !b || a.length !== b.length) return 255;
      return a.reduce((max, value, at) => Math.max(max, Math.abs(value - (b[at] ?? 0))), 0);
    },
    [one.toString('base64'), other.toString('base64')],
  );
}

test('two diagrams on screen keep their own clocks', async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 1280, height: 2400 });
  await page.goto('/');
  const at = (id: string) => page.locator(`#${id} .caption-texts p[data-state=on]`);
  // The second diagram is right under the band where animations run, and then enters it.
  await page.evaluate((id) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top ?? 0;
    scrollBy({ top: top - 1700, behavior: 'instant' });
  }, intake.id);
  await expect(page.locator(`#${services.id}`)).toHaveAttribute('data-running', '');
  await expect(page.locator(`#${intake.id}`)).not.toHaveAttribute('data-running');
  await page.clock.runFor(STEP);
  await page.evaluate(() => scrollBy({ top: 100, behavior: 'instant' }));
  await expect(page.locator(`#${intake.id}`)).toHaveAttribute('data-running', '');
  await expect(at(services.id)).toContainText('Step 2');
  await expect(at(intake.id)).toContainText('Step 1');
  await page.clock.runFor(STEP);
  await expect(at(services.id)).toContainText('Step 3');
  await expect(at(intake.id)).toContainText('Step 2');
});

test('without motion, a diagram rests in its complete state', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  for (const text of [
    'Tests passed',
    'Merged',
    'New version live',
    'Working',
    'Low risk, allowed to start alone',
  ])
    await expect(page.getByText(text, { exact: true })).toBeVisible();
  await expect(page.locator('.caption-texts p[data-state=on]').first()).toBeHidden();
});

test('the same step and progress always give the same frame', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page
    .locator(`#${loop.id}`)
    .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.evaluate(() => document.fonts.ready);
  const frame = async (step: number, progress: number) => {
    await page.evaluate(([id, at, part]) => window.__kruzer?.seek(id, at, part), [
      loop.id,
      step,
      progress,
    ] as const);
    return page.locator(`#${loop.id}`).screenshot();
  };
  const first = await frame(2, 0.25);
  const later = await frame(2, 0.3);
  const again = await frame(2, 0.25);
  expect(await maxDifference(page, first, later)).toBeGreaterThan(50);
  // The browser rounds a few pixels of the round corners differently, by one level of 255.
  expect(await maxDifference(page, first, again)).toBeLessThanOrEqual(1);
});
