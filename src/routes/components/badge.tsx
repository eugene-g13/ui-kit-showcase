import { createFileRoute } from '@tanstack/react-router';

import { BadgePage } from '@/docs/pages/BadgePage';

export const Route = createFileRoute('/components/badge')({
  component: BadgePage,
});
