import { useState } from 'react';

import { Button } from '@/ui/Button';

export const ButtonLoadingExample = () => {
  const [saving, setSaving] = useState(false);

  const save = () => {
    setSaving(true);
    // Stands in for a request to a server.
    setTimeout(() => {
      setSaving(false);
    }, 2000);
  };

  return (
    <Button loading={saving} onClick={save}>
      Save changes
    </Button>
  );
};
