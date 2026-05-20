import { ButtonHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'success';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-paper border-2 border-ink hover:bg-ink-light shadow-brutal hover:shadow-brutal-lg active:translate-x-px active:translate-y-px',
  secondary:
    'bg-paper text-ink border-2 border-ink hover:bg-paper-warm shadow-brutal hover:shadow-brutal-lg active:translate-x-px active:translate-y-px',
  danger:
    'bg-accent text-paper border-2 border-accent hover:bg-accent-dark shadow-brutal hover:shadow-brutal-lg active:translate-x-px active:translate-y-px',
  success:
    'bg-sage text-paper border-2 border-sage hover:bg-sage-light shadow-brutal active:translate-x-px active:translate-y-px',
  ghost:
    'bg-transparent text-ink-muted border-2 border-transparent hover:border-ink hover:text-ink',
};

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      children,
      className = '',
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2 font-medium
        transition-all duration-150 cursor-pointer select-none
        disabled:opacity-50 disabled:cursor-not-allowed
        disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0
        ${variants[variant]} ${sizes[size]} ${className}
      `.trim()}
      {...props}
    >
      {isLoading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  ),
);

Button.displayName = 'Button';
