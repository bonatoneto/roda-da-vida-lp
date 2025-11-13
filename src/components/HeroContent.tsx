'use client';

import { useEffect, useRef, useState } from 'react';

import Button from './Button';

export default function HeroContent() {
  const [isVisible, setIsVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentContent = contentRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (currentContent) {
      observer.observe(currentContent);
    }

    return () => {
      if (currentContent) {
        observer.unobserve(currentContent);
      }
    };
  }, []);

  return (
    <>
      <div ref={contentRef} className='relative mt-14 w-full'>
        <h2
          className={`font-playfairDisplay text-blue-dark max-w-[600px] text-[80px] leading-24 tracking-tight transition-opacity duration-5000 ease-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            transitionDelay: isVisible ? '200ms' : '0ms',
          }}
        >
          Descubra <span className='italic'>agora o que</span> sua vida{' '}
          <span className='italic'>está pedindo</span> de você.{' '}
        </h2>
      </div>
      <div className='flex w-full flex-col items-end'>
        <div className='flex flex-col gap-8'>
          <p
            className={`font-raleway text-ds-gray-950 mt-6 max-w-md text-lg leading-7 transition-opacity duration-5000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isVisible ? '600ms' : '0ms',
            }}
          >
            A Roda da Vida é um convite a olhar para si com honestidade e
            leveza. Em poucos minutos, ela revela — por meio de um gráfico e um
            diagnóstico personalizado — quais áreas estão em harmonia e quais
            pedem mais atenção.
            <br />
            <br />
            Um mapa visual do seu momento, para que você possa se escutar com
            clareza e seguir com mais presença.
          </p>
          <div
            className={`flex w-full transition-opacity duration-5000 ease-out ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transitionDelay: isVisible ? '1000ms' : '0ms',
            }}
          >
            <Button href='#' variant='primary'>
              Fazer meu diagnóstico gratuito
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
