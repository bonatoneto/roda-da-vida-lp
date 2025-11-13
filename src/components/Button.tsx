import Link from 'next/link';
import React from 'react';

import { cn } from '@/lib/cn';

import { tv } from 'tailwind-variants';

type ButtonProps = {
  children: React.ReactNode;
  variant: 'primary' | 'secondary' | 'disabled';
  isDisabled?: boolean;
  className?: string;
  href: string;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button({
  children,
  variant,
  href,
  className,
  ...props
}: ButtonProps) {
  const button = tv({
    base: 'font-raleway text-base sm:text-lg text-center font-medium py-4 xl:px-10 p-4 rounded-full w-full lg:max-w-90 cursor-pointer transition-all duration-200',
    variants: {
      color: {
        primary: 'bg-green-medium text-ds-gray-100 hover:bg-green-pure',
        secondary:
          'bg-transparent border border-green-medium text-green-medium',
        disabled: 'bg-ds-gray-400 text-ds-gray-600 cursor-default',
      },
    },
  });

  const buttonClass = cn(
    button({
      color: variant,
    }),
    className
  );

  return (
    <Link href={href} className={buttonClass} {...props}>
      {children}
    </Link>
  );
}
