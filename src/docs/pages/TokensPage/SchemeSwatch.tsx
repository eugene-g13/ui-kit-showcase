import { cn } from '@/lib/cn';

interface SchemeSwatchProps {
  token: string;
  primitive: string;
  scheme: 'light' | 'dark';
}

export const SchemeSwatch = ({ token, primitive, scheme }: SchemeSwatchProps) => {
  return (
    <span className="flex items-center gap-2">
      <span
        aria-hidden="true"
        className={cn(
          'size-6 shrink-0 rounded-md border border-border',
          scheme === 'light' ? 'scheme-light' : 'scheme-dark',
        )}
        style={{ backgroundColor: `var(${token})` }}
      />
      <code className="font-mono text-xs whitespace-nowrap text-fg-muted">{primitive.slice(2)}</code>
    </span>
  );
};
