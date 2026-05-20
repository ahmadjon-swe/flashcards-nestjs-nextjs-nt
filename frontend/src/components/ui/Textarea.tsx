import { TextareaHTMLAttributes, forwardRef } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, id, className = '', ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={`
            w-full px-4 py-3 bg-paper border-2 text-ink text-sm
            placeholder:text-ink-muted/60 resize-none
            transition-colors duration-150 focus:outline-none
            ${error ? 'border-accent' : 'border-ink focus:border-accent'}
            ${className}
          `.trim()}
          {...props}
        />
        {error && (
          <p className="text-xs text-accent font-medium">{error}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
