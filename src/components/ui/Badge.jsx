import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default:
    'border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)]',
  slate:
    'border border-[#34495e] bg-[#2c3e50] text-[#ecf0f1] dark:border-[#bdc3c7] dark:bg-[#34495e] dark:text-[#ecf0f1]',
  muted:
    'border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text-muted)]',
  statusDone:
    'border border-[#047857] bg-[#ecfdf5] text-[#065f46] dark:border-[#34d399] dark:bg-[#062e24] dark:text-[#a7f3d0]',
  statusActive:
    'border border-[#34495e] bg-[#e1e7e9] text-[#2c3e50] dark:border-[#bdc3c7] dark:bg-[#34495e] dark:text-[#ecf0f1]',
};

export const Badge = ({ variant = 'default', className = '', children }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-sm px-2.5 py-0.5 font-mono text-xs font-medium tracking-tight',
      BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
      className
    )}
  >
    {children}
  </span>
);
