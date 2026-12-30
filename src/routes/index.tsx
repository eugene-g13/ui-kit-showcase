import { createFileRoute } from '@tanstack/react-router';

import { OverviewPage } from '@/docs/pages/OverviewPage';

export const Route = createFileRoute('/')({
  component: OverviewPage,
});
