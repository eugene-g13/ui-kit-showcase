import type { ReactNode } from 'react';

interface SubsectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export const Subsection = ({ id, title, children }: SubsectionProps) => {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h3 id={id} className="text-xl font-semibold">
        {title}
      </h3>
      {children}
    </section>
  );
};
