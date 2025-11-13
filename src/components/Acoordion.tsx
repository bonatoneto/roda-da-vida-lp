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
          className={`font-raleway border-ds-gray-300 duration-200˝= flex w-full cursor-pointer items-center justify-center gap-4 py-8 text-xl leading-[120%] transition-all select-none ${isOpen ? 'text-ds-gray-500' : 'text-off-white-dark'}`}
        >
          <span>#{`${items.id <= 9 ? '0' : ''}${items.id}`}</span>
          <h4 className='flex-1 text-center'>{items.title}</h4>
          <motion.span
            className='text-off-white-dark flex h-6 w-6 items-center justify-center'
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
              <div className='flex w-full max-w-3xl justify-center px-16 pb-8'>
                <p className='text-off-white-dark'>{items.content}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
