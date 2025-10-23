/**
 * Componente Button - Componente "burro" (UI)
 * Adere ao Contrato 2.1 (SoC) - Apenas props, sem hooks de dados
 */

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = forwardRef<HTMLButtonElement, IButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          {
            'bg-primary text-white hover:bg-primary-600 shadow-lg hover:shadow-xl': variant === 'default',
            'bg-destructive text-white hover:bg-destructive-600 shadow-lg hover:shadow-xl': variant === 'destructive',
            'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white': variant === 'outline',
            'bg-secondary text-secondary-foreground hover:bg-secondary-200 border border-border': variant === 'secondary',
            'text-primary hover:bg-primary-50 hover:text-primary-600': variant === 'ghost',
            'text-primary underline-offset-4 hover:underline hover:text-primary-600': variant === 'link',
          },
          {
            'h-10 px-4 py-2': size === 'default',
            'h-9 rounded-md px-3': size === 'sm',
            'h-11 rounded-md px-8': size === 'lg',
            'h-10 w-10': size === 'icon',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { Button };
