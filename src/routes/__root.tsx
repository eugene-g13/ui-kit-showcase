import { createRootRoute } from '@tanstack/react-router';

import { AppLayout } from '@/app/AppLayout';
import { NotFoundPage } from '@/app/NotFoundPage';

export const Route = createRootRoute({
  component: AppLayout,
  notFoundComponent: NotFoundPage,
});
