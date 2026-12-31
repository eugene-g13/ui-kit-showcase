import { createFileRoute } from '@tanstack/react-router';

import { ButtonPage } from '@/docs/pages/ButtonPage';

export const Route = createFileRoute('/components/button')({
  component: ButtonPage,
});
