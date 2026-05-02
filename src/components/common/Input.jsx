import clsx from 'clsx';
import { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className, ...rest }, ref) => {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-ink-600 dark:text-ink-300">
          {label}
        </span>
      )}
      <input
        ref={ref}
        className={clsx('input', error && 'border-rose-400 focus:ring-rose-400/20', className)}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
});

export default Input;
