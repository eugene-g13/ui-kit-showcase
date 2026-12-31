import type { ReactNode } from 'react';

interface SubsectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export const Subsection = ({ id, title, children }: SubsectionProps) => {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="text-2xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
};
