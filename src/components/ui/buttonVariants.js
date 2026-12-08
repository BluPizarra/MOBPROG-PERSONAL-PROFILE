import { cn } from '../../lib/utils';

const VARIANT_CLASSES = {
  primary:
    'border border-[#2c3e50] bg-[#2c3e50] text-[#ecf0f1] hover:bg-[#34495e] hover:border-[#34495e] active:bg-[#1d2935] dark:border-[#ecf0f1] dark:bg-[#ecf0f1] dark:text-[#2c3e50] dark:hover:bg-[#bdc3c7] dark:hover:border-[#bdc3c7]',
  secondary:
    'border border-[#34495e] bg-[#34495e] text-[#ecf0f1] hover:bg-[#2c3e50] active:bg-[#1d2935] dark:border-[#bdc3c7] dark:bg-[#34495e] dark:text-[#ecf0f1] dark:hover:bg-[#465c71]',
  outline:
    'border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--heading)] hover:bg-[var(--surface-alt)] active:bg-[var(--border)]',
  ghost:
    'border border-transparent bg-transparent text-[var(--text)] hover:bg-[var(--surface-alt)] active:bg-[var(--border)]',
};

const SIZE_CLASSES = {
  sm: 'min-h-11 px-3.5 py-2 text-xs',
  md: 'min-h-11 px-4 py-2.5 text-sm',
  lg: 'min-h-12 px-5 py-3 text-base',
};

export const buttonVariants = ({
  variant = 'primary',
  size = 'md',
  className = '',
} = {}) =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold tracking-tight transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:pointer-events-none disabled:opacity-50',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className
  );
