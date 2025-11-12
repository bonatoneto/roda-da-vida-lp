'use client';

import { useRef, useState } from 'react';

import { cn } from '@/lib/cn';

export default function HorizontalScrollCarousel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const targetRef = useRef<HTMLUListElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (event: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(event.clientX);
    setScrollLeft(targetRef.current?.scrollLeft ?? 0);
  };

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!isDragging || !targetRef.current) return;

    const distance = event.clientX - startX;
    targetRef.current.scrollLeft = scrollLeft - distance;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  return (
    <ul
      className={cn(
        `${className} ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`
      )}
      ref={targetRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </ul>
  );
}
