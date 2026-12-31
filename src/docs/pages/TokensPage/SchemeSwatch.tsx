import { schemeSwatchStyles } from './SchemeSwatch.styles';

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
        className={schemeSwatchStyles({ scheme })}
        style={{ backgroundColor: `var(${token})` }}
      />
      <code className="font-mono text-xs whitespace-nowrap text-fg-muted">{primitive.slice(2)}</code>
    </span>
  );
};
