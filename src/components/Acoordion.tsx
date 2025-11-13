'use client';

import { useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

export interface AccordionItem {
  id: number;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem;
}

export default function Accordion({ items }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className='border-ds-gray-300 flex w-full flex-col gap-4'>
      <div className='w-full overflow-hidden'>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`font-raleway border-ds-gray-300 duration-200˝= flex w-full cursor-pointer items-center justify-center gap-2 py-6 text-base leading-[120%] transition-all select-none sm:gap-4 sm:py-8 sm:text-xl ${isOpen ? 'text-ds-gray-500' : 'text-off-white-dark'}`}
        >
          <span className='text-sm sm:text-base'>
            #{`${items.id <= 9 ? '0' : ''}${items.id}`}
          </span>
          <h4 className='flex-1 text-center'>{items.title}</h4>
          <motion.span
            className='text-off-white-dark flex h-5 w-5 items-center justify-center sm:h-6 sm:w-6'
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            aria-hidden='true'
          >
            <svg
              className='h-full w-full'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
              strokeWidth={2}
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M12 4v16m8-8H4'
              />
            </svg>
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className='flex w-full justify-center overflow-hidden'
            >
              <div className='flex w-full max-w-3xl justify-center px-4 pb-6 sm:px-16 sm:pb-8'>
                <p className='text-off-white-dark text-sm sm:text-base'>
                  {items.content}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
