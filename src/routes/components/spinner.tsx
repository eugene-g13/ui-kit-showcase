import { createFileRoute } from '@tanstack/react-router';

import { SpinnerPage } from '@/docs/pages/SpinnerPage';

export const Route = createFileRoute('/components/spinner')({
  component: SpinnerPage,
});
