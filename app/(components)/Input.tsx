import React from 'react';
import { cn } from '@/lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', ...props }, ref) => (
    <input
      ref={ref}
      className={cn('px-4 py-2 rounded border border-gray-300', className)}
      {...props}
    />
  ),
);

Input.displayName = 'Input';

export default Input;
