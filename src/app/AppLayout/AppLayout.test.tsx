import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';

import { expectNoAxeViolations } from '@/test/expectNoAxeViolations';
import { renderRoute } from '@/test/renderRoute';

const paths = ['/', '/tokens', '/components/badge', '/components/button', '/components/spinner', '/missing'];

describe('AppLayout', () => {
  it('marks the current page in the navigation', async () => {
    const screen = await renderRoute('/tokens');
    const navigation = screen.getByRole('navigation', { name: 'Primary' });

    await expect
      .element(navigation.getByRole('link', { name: 'Design tokens' }))
      .toHaveAttribute('aria-current', 'page');
    await expect
      .element(navigation.getByRole('link', { name: 'Overview' }))
      .not.toHaveAttribute('aria-current');
  });

  it('opens a page from the navigation, moves focus to its heading and updates the tab title', async () => {
    const screen = await renderRoute('/');
    await expect.element(screen.getByRole('heading', { level: 1, name: 'UI Kit Showcase' })).toBeVisible();
    expect(document.title).toBe('UI Kit Showcase');

    await screen.getByRole('navigation').getByRole('link', { name: 'Design tokens' }).click();

    await expect.element(screen.getByRole('heading', { level: 1, name: 'Design tokens' })).toHaveFocus();
    expect(document.title).toBe('Design tokens | UI Kit Showcase');
  });

  it('leaves focus alone on the first page', async () => {
    const screen = await renderRoute('/tokens');

    await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();
    await expect.element(screen.getByRole('heading', { level: 1 })).not.toHaveFocus();
  });

  it('starts with a skip link that leads to the page heading', async () => {
    const screen = await renderRoute('/');
    await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();

    await userEvent.keyboard('{Tab}');
    const skipLink = screen.getByRole('link', { name: 'Skip to content' });
    await expect.element(skipLink).toHaveFocus();
    await expect.element(skipLink).toBeInViewport();

    await userEvent.keyboard('{Enter}');
    await expect.element(screen.getByRole('heading', { level: 1 })).toHaveFocus();
  });

  it('shows the not-found page inside the layout for an unknown address', async () => {
    const screen = await renderRoute('/missing');

    await expect.element(screen.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect.element(screen.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    expect(document.title).toBe('Page not found | UI Kit Showcase');

    await screen.getByRole('link', { name: 'Go to the overview' }).click();
    await expect.element(screen.getByRole('heading', { level: 1, name: 'UI Kit Showcase' })).toHaveFocus();
  });

  it.each([
    { width: 360, height: 640 },
    { width: 1440, height: 900 },
  ])('fits a screen $width px wide without horizontal scrolling', async ({ width, height }) => {
    await page.viewport(width, height);

    for (const path of paths) {
      const screen = await renderRoute(path);
      await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();
      expect(document.documentElement.scrollWidth, path).toBe(width);
      await screen.unmount();
    }
  });

  it.each(paths)('has no detectable accessibility violations at %s', async (path) => {
    const screen = await renderRoute(path);
    await expect.element(screen.getByRole('heading', { level: 1 })).toBeVisible();

    await expectNoAxeViolations(screen.container);
  });
});
