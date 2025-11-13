'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import Button from './Button';

import { AnimatePresence, motion } from 'framer-motion';

type NavLink = {
  id?: number;
  title: string;
  href: string;
};

interface MobileMenuProps {
  navLinks: NavLink[];
}

export default function MobileMenu({ navLinks }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className='z-100 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden'
        aria-label='Menu'
      >
        <motion.span
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          className='bg-blue-dark h-0.5 w-6 transition-all'
        />
        <motion.span
          animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
          className='bg-blue-dark h-0.5 w-6 transition-all'
        />
        <motion.span
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          className='bg-blue-dark h-0.5 w-6 transition-all'
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className='bg-off-white-pure fixed inset-0 z-90 flex flex-col items-center justify-center gap-8 p-6 lg:hidden'
          >
            <ul className='font-raleway flex flex-col gap-6 text-center text-2xl'>
              {navLinks.map(link => (
                <li key={link.id}>
                  <Link
                    className='transition-all duration-200 hover:font-medium'
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href='#' variant='primary'>
              Agendar
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
