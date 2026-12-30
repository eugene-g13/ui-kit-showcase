import { useRouter } from '@tanstack/react-router';
import { useEffect } from 'react';

import { pageHeadingId } from '@/docs/components/PageHeader';

/**
 * Moves focus to the heading of the new page after a navigation. Without it a screen reader says nothing
 * about the change, and Tab goes on from the link in the navigation instead of the page.
 */
export function useFocusPageHeading() {
  const router = useRouter();

  useEffect(() => {
    return router.subscribe('onRendered', ({ fromLocation, pathChanged }) => {
      // The first page after a load has no previous location: there the browser itself decides where focus starts.
      if (!fromLocation || !pathChanged) return;

      // The router has already set the scroll position; focus must not move it.
      document.getElementById(pageHeadingId)?.focus({ preventScroll: true });
    });
  }, [router]);
}
