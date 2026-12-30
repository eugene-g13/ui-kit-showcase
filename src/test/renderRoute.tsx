import { createMemoryHistory, RouterProvider } from '@tanstack/react-router';
import { render } from 'vitest-browser-react';

import { createAppRouter } from '@/app/createAppRouter';

/** Renders the whole app at the given address. */
export async function renderRoute(path: string) {
  const router = createAppRouter({ history: createMemoryHistory({ initialEntries: [path] }) });
  const screen = await render(<RouterProvider router={router} />);

  return { ...screen, router };
}
