import { Link } from '@tanstack/react-router';

import { PageHeader } from '@/docs/components/PageHeader';

export const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-start gap-6">
      <PageHeader title="Page not found">There is no page at this address.</PageHeader>
      <Link to="/" className="py-1 font-medium text-accent-fg underline underline-offset-4">
        Go to the overview
      </Link>
    </div>
  );
};
