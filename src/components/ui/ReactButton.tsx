import React from 'react';
import { buttonVariants, type ButtonVariantProps } from '@utils/variants';
import { cn } from '@utils/cn';

interface ReactButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariantProps {
  href?: string;
}

export function ReactButton({
  variant = 'primary',
  size = 'default',
  className,
  href,
  children,
  ...props
}: ReactButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
